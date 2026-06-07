# Troubleshooting "Something Went Wrong" in Expo Go

## Common Causes and Solutions

### 1. Check Terminal for Error Messages
When you see "Something went wrong" in Expo Go, **check your terminal** where you ran `npx expo start`. The actual error message will be there.

Common errors to look for:
- Module resolution errors
- Syntax errors
- Import/export errors
- Missing dependencies

### 2. Most Likely Issues

#### A. Node.js Version (MOST COMMON)
You're using Node v22, but Expo SDK 51 is designed for Node v18-v20.

**Solution:**
```bash
# Install Node v20
nvm install 20
nvm use 20

# Clean reinstall
rm -rf node_modules package-lock.json
npm install

# Restart Expo
npx expo start --clear
```

#### B. Metro Bundler Cache
```bash
# Clear all caches
npx expo start --clear
rm -rf .expo node_modules package-lock.json
npm install
npx expo start
```

#### C. React Navigation Version Mismatch
The package.json uses older React Navigation v6 packages which might have compatibility issues.

### 3. Check Expo Go Logs

**On Android:**
- Shake device or press Cmd+M (emulator)
- Tap "Debug Remote JS"
- Open Chrome DevTools (http://localhost:19000/debugger-ui)
- Check Console tab for errors

**On iOS:**
- Shake device or press Cmd+D (simulator)
- Tap "Debug"
- Check Chrome DevTools Console

### 4. Common Runtime Errors

#### "undefined is not an object (evaluating 'X.Y')"
- Check that all imports are correct
- Verify store/context initialization
- Check navigation params

#### "Element type is invalid"
- Missing or incorrect component exports
- Check import paths
- Verify component names

#### "Cannot read property 'navigate' of undefined"
- Navigation prop not passed correctly
- Screen not wrapped in navigator

### 5. Debug Steps

1. **Check terminal output** when Expo Go shows error
2. **Look for red error screen** on device (shake for details)
3. **Check Metro bundler** for bundle errors
4. **Verify all screens load** by testing navigation
5. **Check file system permissions** for expo-file-system

### 6. Quick Test

Create a simple test to isolate the issue:

**Replace App.js temporarily with:**
```javascript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Test App Works!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
```

If this works, the issue is in your app code. If it doesn't, it's an environment/setup issue.

### 7. View Terminal Logs

The error message you need is in the terminal. Look for:
- Stack traces
- Module names
- File paths
- Line numbers

### 8. Still Not Working?

1. **Copy the EXACT error message** from your terminal
2. **Check Expo Go version** matches SDK 51 (should auto-update)
3. **Try web version** first: `npx expo start --web`
4. **Use Android/iOS simulator** for better debugging

### Commands to Get Better Error Info

```bash
# Start with detailed logging
npx expo start --clear

# If using tunnel
npx expo start --tunnel

# Check for issues
npx expo-doctor

# View bundle output
curl http://localhost:8081/index.bundle?platform=android
```

## Next Steps

**Please share the terminal output** when you scan the QR code and the error appears. That will show the exact error that's causing "Something went wrong".
