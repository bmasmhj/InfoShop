import React, { useState } from 'react';
import { Box, InputAdornment, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { useCurrencyFormatter } from '@/lib/currencyFormatter';
import { useCurrencyStore } from '@/stores/currencyStore';

/** Round to the configured currency precision (never below 2 decimals). */
export const useRoundMoney = () => {
    const places = useCurrencyStore((state) => state.settings.decimal_places);
    const decimals = Math.max(2, parseInt(places) || 0);
    return (value) => Number((Number(value) || 0).toFixed(decimals));
};

/**
 * Discount typed as money or as a percentage. The cart context always receives the money value.
 * On a refund (negative cart) the discount is negative, so it reduces the amount given back.
 */
export const useCheckoutDiscount = (cartTotal, setDiscount) => {
    const roundMoney = useRoundMoney();
    const [input, setInput] = useState('');
    const [type, setType] = useState('amount'); // 'amount' | 'percentage'

    const total = Math.abs(cartTotal);
    const typed = parseFloat(input) || 0;

    let error = '';
    if (typed < 0) error = 'Discount cannot be less than 0';
    else if (type === 'percentage' && typed > 100) error = 'Discount cannot be more than 100%';
    else if (type === 'amount' && typed > roundMoney(total)) error = 'Discount cannot be more than the items total';

    const apply = (value, newType = type) => {
        setInput(value);
        const entered = Math.max(0, parseFloat(value) || 0);
        const amount = newType === 'percentage'
            ? (total * Math.min(entered, 100)) / 100
            : Math.min(entered, total);
        setDiscount(roundMoney(cartTotal < 0 ? -amount : amount));
    };

    const changeType = (newType) => {
        if (!newType) return; // clicking the active option
        setType(newType);
        apply('', newType); // avoid turning "Rs. 50" into "50%" by accident
    };

    const reset = () => {
        setInput('');
        setType('amount');
        setDiscount(0);
    };

    const label = type === 'percentage' ? `Discount (${Math.min(typed, 100)}%)` : 'Discount';

    return { input, type, error, label, apply, changeType, reset };
};

export function DiscountField({ discountForm }) {
    const currencySymbol = useCurrencyStore((state) => state.settings.currency_symbol);
    const { input, type, error, apply, changeType } = discountForm;

    return (
        <>
            <Typography component="label" htmlFor="txtDiscount" sx={{ display: 'block', fontWeight: 600, mb: 1 }}>
                Discount (optional)
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 3, alignItems: 'flex-start' }}>
                <ToggleButtonGroup
                    exclusive
                    color="primary"
                    value={type}
                    onChange={(event, newType) => changeType(newType)}
                    aria-label="Discount type"
                    sx={{ height: 56, flexShrink: 0 }}
                >
                    <ToggleButton value="amount" sx={{ px: 2 }}>Amount</ToggleButton>
                    <ToggleButton value="percentage" sx={{ px: 2 }}>Percent %</ToggleButton>
                </ToggleButtonGroup>
                <TextField
                    fullWidth
                    id="txtDiscount"
                    type="number"
                    placeholder="0"
                    value={input}
                    onChange={(event) => apply(event.target.value)}
                    onFocus={(event) => event.target.select()}
                    error={!!error}
                    helperText={error}
                    slotProps={{
                        htmlInput: { min: 0, step: 'any' },
                        input: type === 'percentage'
                            ? { endAdornment: <InputAdornment position="end">%</InputAdornment> }
                            : { startAdornment: <InputAdornment position="start">{currencySymbol}</InputAdornment> },
                    }}
                />
            </Box>
        </>
    );
}

export function TotalSummary({ cartTotal, discount, discountLabel, charges, total }) {
    const formatCurrency = useCurrencyFormatter();
    const isRefund = cartTotal < 0;
    const sign = isRefund ? -1 : 1; // refunds are negative internally, shown as positive

    const row = (label, value) => (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', color: 'text.secondary', fontSize: 14, py: 0.25 }}>
            <span>{label}</span>
            <span>{value}</span>
        </Box>
    );

    return (
        <Box sx={{ p: 2, mb: 3, borderRadius: 2, backgroundColor: 'rgba(15, 23, 42, 0.04)' }}>
            {row('Items total', formatCurrency(sign * cartTotal))}
            {discount !== 0 && row(discountLabel, `- ${formatCurrency(Math.abs(discount))}`)}
            {charges !== 0 && row('Charges & taxes', formatCurrency(sign * charges))}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mt: 1 }}>
                <Typography sx={{ fontWeight: 600 }}>{isRefund ? 'Total to refund' : 'Total to pay'}</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '1.75rem', lineHeight: 1.2 }}>
                    {formatCurrency(sign * total)}
                </Typography>
            </Box>
        </Box>
    );
}

/** Coloured one-line status, e.g. "Change to give back  Rs. 50.00". tone: 'success' | 'error' */
export function ResultLine({ label, value, tone }) {
    return (
        <Box
            role="status"
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: 1.5,
                px: 2,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 600,
                color: `${tone}.dark`,
                backgroundColor: tone === 'success' ? 'rgba(46, 125, 50, 0.08)' : 'rgba(211, 47, 47, 0.08)',
            }}
        >
            <span>{label}</span>
            {value && <span style={{ fontSize: '1.25rem' }}>{value}</span>}
        </Box>
    );
}
