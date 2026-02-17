#!/bin/bash
# Configuration script for Local PayPal Development
# Run this to set up your environment variables for the MCP server.

echo "Enter your PayPal Client ID (Sandbox):"
read CLIENT_ID
echo "Enter your PayPal Client Secret (Sandbox):"
read -s CLIENT_SECRET
echo ""

# Create or update .env file
echo "VITE_PAYPAL_CLIENT_ID=$CLIENT_ID" > .env
# Note: Client Secret should generally NOT be in frontend .env, 
# but for MCP local usage we might need to export it to the shell.

echo "Environment file .env created."
echo "CRITICAL: To enable the MCP Server, you must restart your IDE or MCP Host with these variables exported:"
echo ""
echo "export PAYPAL_CLIENT_ID=$CLIENT_ID"
echo "export PAYPAL_CLIENT_SECRET=$CLIENT_SECRET"
echo "export PAYPAL_MODE=SANDBOX"
