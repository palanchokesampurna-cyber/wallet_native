# Mobile App Setup Guide

## Environment Variables Setup

The mobile app requires environment variables to work properly. Follow these steps:

### 1. Create `.env` file

Copy the example file and fill in your actual values:

```bash
# In the mobile directory
cp .env.example .env
```

### 2. Get Your Clerk Publishable Key

1. Go to [Clerk Dashboard](https://dashboard.clerk.com/)
2. Select your application
3. Go to **API Keys** section
4. Copy the **Publishable Key** (starts with `pk_test_` or `pk_live_`)
5. Paste it in your `.env` file:

```bash
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_actual_key_here
```

### 3. Configure API URL

For **local development**, you need to use your computer's IP address (not `localhost`):

#### Find Your IP Address:

**Windows:**
```bash
ipconfig
```
Look for `IPv4 Address` under your active network adapter (usually starts with `192.168.x.x`)

**Mac/Linux:**
```bash
ifconfig | grep "inet "
```

Update your `.env` file:
```bash
EXPO_PUBLIC_API_URL=http://YOUR_IP_ADDRESS:5001/api
# Example: EXPO_PUBLIC_API_URL=http://192.168.1.100:5001/api
```

### 4. Final `.env` Example

```bash
# API Configuration
EXPO_PUBLIC_API_URL=http://192.168.1.159:5001/api

# Clerk Authentication
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_abc123xyz...

# Environment
NODE_ENV=development
```

## Running the App

### Install Dependencies
```bash
yarn install
# or
npm install
```

### Start Development Server
```bash
yarn expo start
# or
npm start
```

### Run on Device/Emulator

- **Android**: Press `a` in the terminal or scan QR code with Expo Go app
- **iOS**: Press `i` in the terminal or scan QR code with Camera app
- **Web**: Press `w` in the terminal

## Important Notes

⚠️ **Never commit `.env` file to git** - it contains sensitive keys
✅ **Always use `.env.example`** as a template for team members
📱 **Use IP address, not localhost** when testing on physical devices
🔑 **Environment variables must start with `EXPO_PUBLIC_`** to be accessible in the app

## Troubleshooting

### "Missing Clerk Publishable Key" Warning
- Make sure you created `.env` file (not just `.env.example`)
- Verify the key starts with `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`
- Restart the Expo dev server after adding the key

### Cannot Connect to Backend
- Verify your IP address is correct (run `ipconfig` again)
- Make sure backend server is running on port 5001
- Check that your phone/emulator is on the same WiFi network
- Try disabling firewall temporarily to test

### App Won't Load
- Clear Metro bundler cache: `yarn expo start -c`
- Delete `node_modules` and reinstall: `rm -rf node_modules && yarn install`
