import { createTheme, alpha } from '@mui/material/styles';

// App-wide MUI theme. Palette stays on MUI defaults so existing colours are unchanged;
// this mainly modernises component shapes (buttons especially) away from the stock Material look.
const theme = createTheme({
    shape: { borderRadius: 8 },
    typography: {
        button: {
            textTransform: 'none',
            fontWeight: 600,
            letterSpacing: 0,
        },
    },
    components: {
        MuiButtonBase: {
            defaultProps: { disableRipple: true },
        },
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: ({ theme }) => ({
                    borderRadius: 10,
                    padding: '8px 16px',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                    transition: 'background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease, transform 80ms ease',
                    '&:active': { transform: 'scale(0.98)' },
                    '&.Mui-focusVisible': {
                        boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.25)}`,
                    },
                    '&.Mui-disabled': { transform: 'none' },
                }),
                sizeSmall: { padding: '5px 12px', fontSize: '0.8125rem', borderRadius: 8 },
                sizeLarge: { padding: '11px 22px', fontSize: '1rem', borderRadius: 12 },
                contained: {
                    boxShadow: 'none',
                    '&:hover': { boxShadow: 'none' },
                },
                outlined: ({ theme }) => ({
                    backgroundColor: theme.palette.background.paper,
                    borderColor: alpha(theme.palette.text.primary, 0.15),
                    '&:hover': { borderColor: alpha(theme.palette.text.primary, 0.3) },
                }),
                text: {
                    '&:hover': { backgroundColor: 'rgba(15, 23, 42, 0.05)' },
                },
            },
            variants: [
                // Keep outlined buttons tinted by their colour (e.g. color="error") on hover/border
                ...['primary', 'secondary', 'error', 'warning', 'info', 'success'].map((color) => ({
                    props: { variant: 'outlined', color },
                    style: ({ theme }) => ({
                        borderColor: alpha(theme.palette[color].main, 0.35),
                        '&:hover': {
                            borderColor: theme.palette[color].main,
                            backgroundColor: alpha(theme.palette[color].main, 0.04),
                        },
                    }),
                })),
            ],
        },
        MuiButtonGroup: {
            defaultProps: { disableElevation: true },
            styleOverrides: { root: { borderRadius: 10 } },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    transition: 'background-color 150ms ease',
                },
            },
        },
        MuiFab: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    boxShadow: '0 6px 16px rgba(15, 23, 42, 0.15)',
                },
            },
        },
        MuiToggleButton: {
            styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } },
        },
    },
});

export default theme;
