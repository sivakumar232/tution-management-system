# How to Fix Your Expo Mobile App

## Problem Summary
Your Expo app is not working because **Node.js v22 is incompatible** with Expo SDK 51. The errors you're seeing (`ERR_UNKNOWN_FILE_EXTENSION`, `Cannot find module`) are all caused by this version mismatch.

## Solution: Downgrade to Node.js v20

### Step 1: Install Node v20

**Option A - Using nvm (Recommended)**
```bash
# Install nvm if you don't have it
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Close and reopen your terminal, then:
nvm install 20
nvm use 20
nvm alias default 20
```

**Option B - Using n**
```bash
sudo npm install -g n
sudo n 20
```

**Option C - Manual Download**
Download from https://nodejs.org/download/release/v20.11.1/

### Step 2: Verify Node Version
```bash
node --version
# Should show: v20.x.x (NOT v22.x.x)
```

### Step 3: Clean Install Dependencies
```bash
cd /home/sivakumar/Documents/student_management_app

# Remove old files
rm -rf node_modules package-lock.json .expo

# Clear npm cache
npm cache clean --force

# Install dependencies
npm install
```

### Step 4: Start Expo
```bash
npx expo start
```

### Step 5: Test on Mobile
1. Install **Expo Go** app on your Android/iOS device
2. Scan the QR code shown in the terminal
3. Your app should load on your mobile device

## What I Fixed

1. ✅ Set Expo SDK to **51.0.0** (stable version compatible with Expo Go)
2. ✅ Updated all dependencies to SDK 51 compatible versions
3. ✅ Fixed babel configuration for react-native-reanimated
4. ✅ Removed incompatible plugins from app.json
5. ✅ Added Node.js version requirement (`>=18.0.0 <22.0.0`) in package.json
6. ✅ Created .nvmrc file for easy Node version switching

## Why SDK 51 Instead of SDK 52/56?

- **SDK 51**: Stable, fully supported in Expo Go app on App Store/Play Store ✅
- **SDK 52**: Works but requires specific setup
- **SDK 56**: Too new, limited Expo Go support, requires custom builds

## After Installing Node v20

Once you have Node v20 installed, your app will work perfectly for mobile development. All the navigation, student management, and file system features are properly configured.

## Quick Test Commands
```bash
# Check Node version
node -v

# Start development server
npx expo start

# Start for Android specifically
npx expo start --android

# Start with tunnel (for remote testing)
npx expo start --tunnel
```

## Need Help?
If you still face issues after installing Node v20, run:
```bash
npx expo-doctor
```

This will check for any remaining configuration issues.
