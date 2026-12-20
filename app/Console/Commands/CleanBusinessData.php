<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;

/**
 * Empties business data (sales, purchases, products, customers...) and keeps
 * what the app needs to run: users, roles, stores, settings, charges and the Guest contact.
 */
class CleanBusinessData extends Command
{
    protected $signature = 'data:clean {--execute : Really delete. Without it, only a preview is shown}';
    protected $description = 'Delete business data, keeping users, roles, stores, settings, charges and the Guest contact';

    private const GUEST_ID = 1; // The app expects the walk-in customer to have this id

    private const CLEAR = [
        'reload_and_bill_metas', 'sale_items', 'transactions', 'sales', 'sale_templates',
        'quotation_items', 'quotations',
        'purchase_items', 'purchase_transactions', 'purchases',
        'cash_logs', 'cheques', 'expenses', 'loyalty_point_transactions',
        'salary_adjustments', 'salary_records', 'employee_balance_logs', 'employees',
        'inventory_transaction_items', 'inventory_transactions', 'inventory_item_stores', 'inventory_items',
        'quantity_adjustments', 'product_stocks', 'product_batches', 'collection_product', 'products', 'collections',
        'attachments', 'activity_log', 'authentication_log',
    ];

    private const KEEP = [
        'users', 'roles', 'permissions', 'model_has_roles', 'model_has_permissions', 'role_has_permissions',
        'stores', 'settings', 'charges', 'migrations', 'sessions', 'password_reset_tokens', 'personal_access_tokens',
        'cache', 'cache_locks', 'jobs', 'job_batches', 'failed_jobs',
    ];

    public function handle(): int
    {
        $database = DB::getDatabaseName();
        $tables = array_map(
            fn ($row) => array_values((array) $row)[0],
            DB::select("SHOW FULL TABLES WHERE Table_type = 'BASE TABLE'")
        );
        $clear = array_values(array_intersect(self::CLEAR, $tables));
        $unknown = array_diff($tables, self::CLEAR, self::KEEP, ['contacts']);

        if (! DB::table('contacts')->where('id', self::GUEST_ID)->exists()) {
            $this->error('The Guest contact (id ' . self::GUEST_ID . ') is missing. Nothing was changed.');
            return self::FAILURE;
        }

        $this->info('Database: ' . $database . ' on ' . DB::connection()->getConfig('host'));

        $rows = [];
        foreach ($clear as $table) {
            $rows[] = [$table, DB::table($table)->count(), 'DELETE ALL'];
        }
        $rows[] = ['contacts', DB::table('contacts')->where('id', '!=', self::GUEST_ID)->count(), 'DELETE (Guest is kept)'];
        foreach (array_intersect(['users', 'stores', 'settings', 'charges', 'roles', 'permissions'], $tables) as $table) {
            $rows[] = [$table, DB::table($table)->count(), 'keep'];
        }
        foreach ($unknown as $table) {
            $rows[] = [$table, DB::table($table)->count(), 'keep (not recognised)'];
        }
        $this->table(['Table', 'Rows', 'Action'], $rows);
        $this->line('Invoice numbers will start again from 1.');

        if (! $this->option('execute')) {
            $this->warn('Preview only, nothing was changed. Add --execute to delete.');
            return self::SUCCESS;
        }

        // Deliberately has no override, so this can never run unattended
        if ($this->ask('This cannot be undone without the backup. Type the database name to continue') !== $database) {
            $this->warn('Name did not match. Nothing was changed.');
            return self::FAILURE;
        }

        $this->info('Backup saved: ' . $this->backup($tables));

        Schema::withoutForeignKeyConstraints(function () use ($clear) {
            // DELETE rather than TRUNCATE, so any failure rolls everything back
            DB::transaction(function () use ($clear) {
                foreach ($clear as $table) {
                    DB::table($table)->delete();
                }
                DB::table('contacts')->where('id', '!=', self::GUEST_ID)->delete();
                DB::table('contacts')->where('id', self::GUEST_ID)->update([
                    'balance' => 0,
                    'loyalty_points' => null,
                    'loyalty_points_balance' => 0,
                ]);
                DB::table('stores')->update(['current_sale_number' => 0]);
            });
        });

        // Changing a table commits implicitly, so number resets come after the transaction
        foreach ([...$clear, 'contacts'] as $table) {
            if (Schema::hasColumn($table, 'id')) {
                DB::statement("ALTER TABLE `{$table}` AUTO_INCREMENT = 1");
            }
        }

        $this->info('Done. Users, roles, stores, settings, charges and the Guest contact were kept.');

        return self::SUCCESS;
    }

    /** Writes a restorable SQL dump. Any failure throws, which stops the clean-up before it starts. */
    private function backup(array $tables): string
    {
        $path = Storage::disk('local')->path('backups/before-clean-' . date('Y-m-d_H-i-s') . '.sql');
        File::ensureDirectoryExists(dirname($path));

        $write = function (string $sql) use ($path) {
            if (file_put_contents($path, $sql, FILE_APPEND) !== strlen($sql)) {
                throw new \RuntimeException("Could not write the backup to {$path}. Nothing was deleted.");
            }
        };

        $write("SET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS=0;\n\n");
        chmod($path, 0600); // contains customer details and password hashes

        $pdo = DB::connection()->getPdo();
        foreach ($tables as $table) {
            $create = ((array) DB::selectOne("SHOW CREATE TABLE `{$table}`"))['Create Table'];
            $write("DROP TABLE IF EXISTS `{$table}`;\n{$create};\n");
            $batch = '';
            foreach (DB::table($table)->get() as $row) {
                $row = (array) $row;
                $values = array_map(fn ($value) => $value === null ? 'NULL' : $pdo->quote((string) $value), $row);
                $batch .= "INSERT INTO `{$table}` (`" . implode('`,`', array_keys($row)) . '`) VALUES (' . implode(',', $values) . ");\n";
            }
            $write($batch . "\n");
        }
        $write("SET FOREIGN_KEY_CHECKS=1;\n");

        return $path;
    }
}
