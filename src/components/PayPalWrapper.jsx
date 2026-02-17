import { PayPalScriptProvider } from "@paypal/react-paypal-js";

// Retrieve Client ID from environment or use a placeholder
const initialOptions = {
    "client-id": "test", // Replace with import.meta.env.VITE_PAYPAL_CLIENT_ID
    currency: "USD",
    intent: "capture",
    // "data-client-token": "abc12345", // Optional: for advanced fraud protection
};

export default function PayPalWrapper({ children }) {
    return (
        <PayPalScriptProvider options={initialOptions}>
            {children}
        </PayPalScriptProvider>
    );
}
