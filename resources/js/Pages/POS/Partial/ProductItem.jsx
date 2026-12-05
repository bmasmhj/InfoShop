import React, { useContext } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Typography, Box } from "@mui/material";
import { usePage } from "@inertiajs/react";

import { useSales as useCart } from "@/Context/SalesContext";
import { SharedContext } from "@/Context/SharedContext";
import productplaceholder from "@/Pages/Product/product-placeholder.webp";
import { useCurrencyFormatter } from "@/lib/currencyFormatter";

export default function ProductItem({ product }) {
    const return_sale = usePage().props.return_sale;
    const formatCurrency = useCurrencyFormatter();

    const { name, price, image_url, quantity } = product;
    const { addToCart, cartState } = useCart();
    const { setCartItemModalOpen, setSelectedCartItem } = useContext(SharedContext);

    return (
        <Card
            onClick={() => {

                if (return_sale) {
                    product.quantity = -1
                }
                else product.quantity = 1;

                if (product.discount_percentage && Number(product.discount_percentage) !== 0) {
                    const discount = (product.price * product.discount_percentage) / 100;
                    product.discount = discount;
                }
                addToCart(product, product.quantity);

                if (product.product_type === "reload") {
                    const lastAddedIndex = cartState.length > 0 ? cartState.length : 0;
                    product.cart_index = lastAddedIndex;
                }

                setSelectedCartItem(product);
                setCartItemModalOpen(true);
            }}
            elevation={0}
            sx={{
                height: '100%',
                containerType: 'inline-size',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'rgba(15, 23, 42, 0.08)',
                backgroundColor: '#fff',
                overflow: 'hidden',
                transition: 'transform 120ms ease, box-shadow 120ms ease, border-color 120ms ease',
                '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
                    borderColor: 'primary.light',
                },
                '&:active': { transform: 'scale(0.98)' },
            }}
        >
            <Box sx={{ p: 1, pb: 0 }}>
                <CardMedia
                    image={image_url ? image_url : productplaceholder}
                    title={name}
                    sx={{
                        aspectRatio: '4 / 3',
                        borderRadius: 2,
                        backgroundColor: '#f1f5f9',
                        backgroundSize: image_url ? 'cover' : '45%',
                    }}
                />
            </Box>
            <CardContent
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.5,
                    px: 1,
                    pt: 1,
                    pb: '10px !important',
                }}
            >
                <Typography
                    component="div"
                    title={name}
                    sx={{
                        fontSize: 'clamp(12px, 11cqi, 14px)',
                        fontWeight: 500,
                        lineHeight: 1.3,
                        color: 'text.primary',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        wordBreak: 'break-word',
                    }}
                >
                    {name}
                </Typography>
                {price > 0 && (
                    <Typography
                        component="div"
                        sx={{
                            mt: 'auto',
                            fontSize: 'clamp(11px, 12cqi, 15px)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            fontWeight: 700,
                            color: 'primary.main',
                            fontVariantNumeric: 'tabular-nums',
                        }}
                    >
                        {formatCurrency(price, false)}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
}
