import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import {
    IconButton,
    TextField,
    Grid,
    Box,
    Typography,
    FormControlLabel,
    Checkbox,
    ToggleButton,
    ToggleButtonGroup,
} from "@mui/material";
import PrintReceiptModal from "@/Components/PrintReceiptModal";
import { DiscountField, ResultLine, TotalSummary, useCheckoutDiscount, useRoundMoney } from "@/Components/CheckoutParts";

import PaymentsIcon from '@mui/icons-material/Payments';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import ScheduleIcon from '@mui/icons-material/Schedule';
import CallSplitIcon from '@mui/icons-material/CallSplit';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCreditCard } from "@fortawesome/free-solid-svg-icons";
import InputAdornment from "@mui/material/InputAdornment";
import { router } from "@inertiajs/react";
import axios from "axios";
import Swal from "sweetalert2";
import { usePage } from "@inertiajs/react";
import { X } from "lucide-react";
import React, { useState, useEffect } from 'react';
import { useCurrencyFormatter, toNumeric } from "@/lib/currencyFormatter";
import { useCurrencyStore } from "@/stores/currencyStore";

export default function PaymentsCheckoutDialog({
    useCart,
    open,
    setOpen,
    selectedContact,
    formData,
    is_sale = false,
}) {
    const formatCurrency = useCurrencyFormatter();
    const currencySymbol = useCurrencyStore((state) => state.settings.currency_symbol);
    const { cartState, cartTotal, emptyCart, totalProfit, charges, totalChargeAmount, discount, setDiscount: setContextDiscount, calculateChargesWithDiscount } = useCart();
    const return_sale = usePage().props.return_sale;
    const return_sale_id = usePage().props.sale_id;
    const edit_sale = usePage().props.edit_sale;
    const edit_sale_id = usePage().props.sale_id;

    const [loading, setLoading] = useState(false);

    const [showPrintModal, setShowPrintModal] = useState(false);
    const [receiptData, setReceiptData] = useState(null);
    const autoOpenPrintSetting = usePage().props.settings?.auto_open_print_dialog ?? '1';
    const [openPrintDialog, setOpenPrintDialog] = useState(autoOpenPrintSetting === '1');

    const [method, setMethod] = useState('Cash') // 'Cash' | 'FonePay' | 'Card' | 'Cheque' | 'Credit' | 'Split'
    const [cashInput, setCashInput] = useState(null) // null: untouched, so it follows the total
    const [splitInputs, setSplitInputs] = useState({}) // { Cash: '100', Card: '252' }
    const [recalculatedCharges, setRecalculatedCharges] = useState(totalChargeAmount)
    const discountForm = useCheckoutDiscount(cartTotal, setContextDiscount);
    const roundMoney = useRoundMoney();

    const isRefund = cartTotal < 0;
    const sign = isRefund ? -1 : 1; // refunds are stored as negative amounts

    const reactiveFinalTotal = roundMoney((cartTotal - discount) + recalculatedCharges);
    const amountDue = roundMoney(sign * reactiveFinalTotal); // always shown as a positive number

    // Cash handed over is only asked for on a sale; refunds and purchases use the exact amount
    const asksForCash = is_sale && !isRefund && method === 'Cash';
    const cashReceived = cashInput === null ? amountDue : roundMoney(cashInput);
    const change = roundMoney(cashReceived - amountDue);

    const splitTotal = roundMoney(Object.values(splitInputs).reduce((sum, value) => sum + (parseFloat(value) || 0), 0));
    const splitRemaining = roundMoney(amountDue - splitTotal);
    const splitHasNegative = Object.values(splitInputs).some((value) => parseFloat(value) < 0);

    useEffect(() => {
        setRecalculatedCharges(calculateChargesWithDiscount(discount));
    }, [charges, cartTotal, discount]);

    const resetForm = () => {
        setMethod('Cash');
        setCashInput(null);
        setSplitInputs({});
        discountForm.reset();
    };

    const handleClose = () => {
        resetForm();
        setOpen(false);
    };

    useEffect(() => {
        if (open) {
            resetForm();
        }
    }, [open])

    // Payments in the format the server stores: [{ payment_method, amount }]
    const buildPayments = () => {
        if (method === 'Split') {
            return Object.entries(splitInputs)
                .map(([payment_method, value]) => ({ payment_method, amount: roundMoney(sign * (parseFloat(value) || 0)) }))
                .filter((payment) => payment.amount !== 0);
        }
        return amountDue === 0 ? [] : [{ payment_method: method, amount: reactiveFinalTotal }];
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!canSubmit) return;
        setLoading(true);

        const submittedFormData = new FormData(event.currentTarget);
        let formJson = Object.fromEntries(submittedFormData.entries());

        // Sanitize numeric fields
        formJson.discount = discount; // always the money value, also when entered as a percentage
        formJson.net_total = reactiveFinalTotal;

        formJson.cartItems = cartState.map(item => ({
            ...item,
            price: toNumeric(item.price),
            quantity: toNumeric(item.quantity),
            discount: toNumeric(item.discount || 0)
        }));
        formJson.charges = charges.map(c => ({
            ...c,
            rate_value: toNumeric(c.rate_value)
        }));
        formJson.contact_id = selectedContact.id;
        if (is_sale && method === 'Cash') {
            // Full cash payment: keep the cash handed over, so the receipt can show the change
            formJson.payment_method = 'Cash';
            formJson.amount_received = asksForCash ? cashReceived : reactiveFinalTotal;
            formJson.change_amount = asksForCash ? change : 0;
        } else {
            formJson.payments = buildPayments();
        }
        formJson = { ...formJson, ...formData } //Form data from the POS / Purchase form
        formJson.profit_amount = totalProfit - discount

        formJson.return_sale = return_sale;
        formJson.return_sale_id = return_sale_id;
        formJson.edit_sale_id = edit_sale_id;
        formJson.edit_sale = edit_sale;

        let url = '/pos/checkout';
        if (!is_sale) { url = "/purchase/store" }
        axios
            .post(url, formJson)
            .then((resp) => {
                Swal.fire({
                    title: "Success!",
                    text: resp.data.message,
                    icon: "success",
                    showConfirmButton: false,
                    timer: 2000,
                    timerProgressBar: true,
                });
                emptyCart(); //Clear the cart from the Context API
                resetForm();
                if (!is_sale) {
                    router.visit("/purchases");
                } else {
                    if (openPrintDialog && resp.data.receipt) {
                        setReceiptData(resp.data.receipt);
                        setShowPrintModal(true);
                    } else {
                        router.visit('/receipt/' + resp.data.sale_id)
                    }
                    axios.get('/sale-notification/' + resp.data.sale_id)
                        .then((resp) => {
                            console.log("Notification sent successfully:", resp.data.success);
                        })
                        .catch((error) => {
                            console.error("Failed to send notification:", error.response.data.error);
                        });
                }
                setOpen(false)
            })
            .catch((error) => {
                const data = error.response?.data;
                Swal.fire({
                    title: "Failed!",
                    text: data?.error || data?.message || 'Could not save. Please check your connection and try again.',
                    icon: "error",
                    showConfirmButton: true,
                });
                console.log(error);
            }).finally(() => {
                setLoading(false); // Reset submitting state
            });
    };

    const noAccount = !selectedContact?.id || Number(selectedContact.id) === 1; // Guest has no account
    const methods = [
        { value: 'Cash', label: 'Cash', sentence: 'in cash', icon: <PaymentsIcon /> },
        { value: 'FonePay', label: 'FonePay', sentence: 'by FonePay', icon: <QrCode2Icon /> },
        { value: 'Card', label: 'Card', sentence: 'by card', icon: <FontAwesomeIcon icon={faCreditCard} size="lg" /> },
        { value: 'Cheque', label: 'Cheque', sentence: 'by cheque', icon: <ReceiptLongIcon /> },
        { value: 'Credit', label: isRefund ? 'To account' : 'Pay later', icon: <ScheduleIcon />, disabled: noAccount },
    ];
    const selectedMethod = methods.find((m) => m.value === method);

    let result;
    if (method === 'Split') {
        if (splitRemaining > 0) {
            result = { label: isRefund ? 'Left to refund' : 'Left to pay', value: formatCurrency(splitRemaining), tone: 'error' };
        } else if (splitRemaining < 0) {
            result = { label: 'Too much entered, reduce by', value: formatCurrency(-splitRemaining), tone: 'error' };
        } else {
            result = { label: 'Full amount covered', tone: 'success' };
        }
    } else if (asksForCash) {
        result = change < 0
            ? { label: 'Customer still owes', value: formatCurrency(-change), tone: 'error' }
            : { label: 'Change to give back', value: formatCurrency(change), tone: 'success' };
    } else if (method === 'Credit') {
        result = {
            label: isRefund
                ? "Will be added to the customer's account"
                : is_sale ? 'Customer will owe you' : 'You will owe the supplier',
            value: formatCurrency(amountDue),
            tone: 'success',
        };
    } else {
        result = {
            label: `${isRefund ? 'Refund' : is_sale ? 'Customer pays' : 'You pay'} ${selectedMethod.sentence}`,
            value: formatCurrency(amountDue),
            tone: 'success',
        };
    }

    const canSubmit = !loading && !discountForm.error && (
        method === 'Split' ? splitRemaining === 0 && !splitHasNegative
            : asksForCash ? change >= 0
                : true
    );

    const submitLabel = !is_sale ? 'Complete Purchase' : isRefund ? 'Complete Refund' : 'Complete Sale';

    return (
        <>
            <Dialog
                fullWidth={true}
                fullScreen={window.innerWidth < 768}
                maxWidth={"sm"}
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                slotProps={{
                    paper: {
                        component: "form",
                        onSubmit: handleSubmit,
                    }
                }}
            >
                <DialogTitle id="alert-dialog-title">{isRefund ? 'Refund' : 'Payment'}</DialogTitle>
                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={(theme) => ({
                        position: "absolute",
                        right: 8,
                        top: 8,
                        color: theme.palette.grey[600],
                    })}
                >
                    <X size={26} />
                </IconButton>
                <DialogContent>
                    <TotalSummary
                        cartTotal={cartTotal}
                        discount={discount}
                        discountLabel={discountForm.label}
                        charges={recalculatedCharges}
                        total={reactiveFinalTotal}
                    />

                    <DiscountField discountForm={discountForm} />

                    <Typography id="payment-method-label" sx={{ fontWeight: 600, mb: 1 }}>
                        {isRefund ? 'How are you refunding?' : is_sale ? 'How is the customer paying?' : 'How are you paying?'}
                    </Typography>
                    <ToggleButtonGroup
                        exclusive
                        fullWidth
                        color="primary"
                        value={method}
                        onChange={(event, value) => value && setMethod(value)}
                        aria-labelledby="payment-method-label"
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: 'repeat(3, 1fr)', sm: 'repeat(6, 1fr)' },
                            gap: 1,
                            '& .MuiToggleButton-root': {
                                m: 0,
                                border: '1px solid rgba(15, 23, 42, 0.15)',
                                borderRadius: '10px',
                                '&.Mui-selected': { borderColor: 'primary.main' },
                            },
                        }}
                    >
                        {[...methods, { value: 'Split', label: 'Split', icon: <CallSplitIcon /> }].map((m) => (
                            <ToggleButton
                                key={m.value}
                                value={m.value}
                                disabled={m.disabled}
                                sx={{ flexDirection: 'column', gap: 0.5, py: 1.25, px: 0.5, lineHeight: 1.2 }}
                            >
                                <Box sx={{ height: 24, display: 'flex', alignItems: 'center' }}>{m.icon}</Box>
                                {m.label}
                            </ToggleButton>
                        ))}
                    </ToggleButtonGroup>
                    {noAccount && (
                        <Typography sx={{ fontSize: 13, color: 'text.secondary', mt: 0.75 }}>
                            {isRefund
                                ? 'To refund to an account, choose a customer other than Guest first.'
                                : 'To let someone pay later, choose a customer other than Guest first.'}
                        </Typography>
                    )}

                    {asksForCash && (
                        <Box sx={{ mt: 2.5 }}>
                            <Typography component="label" htmlFor="txtCashReceived" sx={{ display: 'block', fontWeight: 600, mb: 1 }}>
                                Cash received from customer
                            </Typography>
                            <TextField
                                id="txtCashReceived"
                                autoFocus
                                fullWidth
                                type="number"
                                placeholder="0"
                                value={cashInput === null ? String(amountDue) : cashInput}
                                onChange={(event) => setCashInput(event.target.value)}
                                onFocus={(event) => event.target.select()}
                                sx={{ input: { fontSize: '1.5rem', fontWeight: 600 } }}
                                slotProps={{
                                    htmlInput: { min: 0, step: 'any' },
                                    input: {
                                        startAdornment: <InputAdornment position="start">{currencySymbol}</InputAdornment>,
                                    },
                                }}
                            />
                        </Box>
                    )}

                    {method === 'Split' && (
                        <Box sx={{ mt: 2.5 }}>
                            <Typography sx={{ fontWeight: 600, mb: 1 }}>Enter the amount for each</Typography>
                            {methods.filter((m) => !m.disabled).map((m) => (
                                <Box key={m.value} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                    <Typography component="label" htmlFor={`txtSplit${m.value}`} sx={{ width: 90, flexShrink: 0 }}>
                                        {m.label}
                                    </Typography>
                                    <TextField
                                        id={`txtSplit${m.value}`}
                                        fullWidth
                                        size="small"
                                        type="number"
                                        placeholder="0"
                                        value={splitInputs[m.value] ?? ''}
                                        onChange={(event) => setSplitInputs({ ...splitInputs, [m.value]: event.target.value })}
                                        onFocus={(event) => event.target.select()}
                                        error={parseFloat(splitInputs[m.value]) < 0}
                                        slotProps={{
                                            htmlInput: { min: 0, step: 'any' },
                                            input: {
                                                startAdornment: <InputAdornment position="start">{currencySymbol}</InputAdornment>,
                                            },
                                        }}
                                    />
                                    <Button
                                        size="small"
                                        sx={{ flexShrink: 0 }}
                                        disabled={splitRemaining <= 0}
                                        onClick={() => setSplitInputs({
                                            ...splitInputs,
                                            [m.value]: String(roundMoney((parseFloat(splitInputs[m.value]) || 0) + splitRemaining)),
                                        })}
                                    >
                                        Add rest
                                    </Button>
                                </Box>
                            ))}
                        </Box>
                    )}

                    <ResultLine {...result} />

                    {is_sale && (
                    <Grid container size={12} sx={{ mt: 1 }}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={openPrintDialog}
                                    onChange={(e) => setOpenPrintDialog(e.target.checked)}
                                    name="open_print_dialog"
                                />
                            }
                            label="Print receipt after payment"
                        />
                    </Grid>
                    )}

                    <TextField
                        fullWidth
                        variant="outlined"
                        label="Note (optional)"
                        name="note"
                        multiline
                        sx={{ mt: "1rem" }}
                        size="large"
                    />
                </DialogContent>
                <DialogActions>
                    <Button
                        variant="contained"
                        fullWidth
                        sx={{ paddingY: "14px", fontSize: "1.15rem" }}
                        type="submit"
                        disabled={!canSubmit}
                    >
                        {loading ? 'Saving...' : submitLabel}
                    </Button>
                </DialogActions>
            </Dialog>
            <PrintReceiptModal
                open={showPrintModal}
                onClose={() => {
                    setShowPrintModal(false);
                    setReceiptData(null);
                }}
                receiptData={receiptData}
            />
        </>
    );
}
