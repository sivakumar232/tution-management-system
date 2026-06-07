# Expo Setup Instructions

## Critical Requirement: Node.js Version

**Your current Node.js version (v22) is NOT compatible with Expo SDK 51.**

### Required Node.js Version
- **Node.js v18 LTS** or **Node.js v20 LTS**

### How to Fix

#### Option 1: Install Node Version Manager (nvm)
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal, then install Node 20
nvm install 20
nvm use 20
```

#### Option 2: Use n (Node version manager)
```bash
# Install n globally
sudo npm install -g n

# Install Node 20
sudo n 20
```

#### Option 3: Download Node 20 directly
Visit https://nodejs.org/ and download Node.js v20 LTS

### After Installing Node 20

1. Verify Node version:
```bash
node --version  # Should show v20.x.x
```

2. Clean and reinstall:
```bash
cd /home/sivakumar/Documents/student_management_app
rm -rf node_modules package-lock.json
npm install
```

3. Start Expo:
```bash
npx expo start
```

4. Scan QR code with Expo Go app on your mobile device

## Current Issue
The error "ERR_UNKNOWN_FILE_EXTENSION" and module loading issues are caused by Node.js v22's stricter ESM handling, which Expo SDK 51 doesn't support yet.
