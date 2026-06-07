# Tuition Management System App

A modern, high-performance cross-platform mobile application built using **React Native** and **Expo** to manage tuition center operations, including students, schedules, fees, and attendance.

---

## 📱 How to Run and Test on Your Mobile Device (Easily & Fastly)

No need to compile an APK to test your code changes! Follow these steps to run the app instantly on your phone with live-reload.

### Step 1: Install Expo Go
Download the **Expo Go** application on your physical mobile device:
*   [Google Play Store (Android)](https://play.google.com/store/apps/details?id=host.exp.exponent)
*   [Apple App Store (iOS)](https://apps.apple.com/app/expo-go/id984023376)

### Step 2: Start the Development Server
In your project directory, run:
```bash
npm start
```
This will start the Expo CLI and display a large **QR Code** in your terminal.

### Step 3: Scan and Run
*   **Android:** Open the **Expo Go** app on your phone, tap **"Scan QR Code"**, and point your camera at the terminal.
*   **iOS:** Open the native **Camera** app on your iPhone, scan the QR code, and tap the link to open it in Expo Go.
*   *Note: Ensure your mobile phone and your computer are connected to the same Wi-Fi network.*

---

## 📦 How to Build Your Standalone APK

When you are ready to compile a real `.apk` file that you can install directly on any Android phone (or share with students/parents), follow these steps:

### Step 1: Install EAS CLI
Install the Expo Application Services (EAS) CLI globally:
```bash
npm install -g eas-cli
```

### Step 2: Log In to Expo
Log in or create a free Expo account:
```bash
eas login
```

### Step 3: Configure Project
Initialize the build configuration (only needed once):
```bash
eas build:configure
```
*Select `Android` when prompted.*

### Step 4: Build the APK (Cloud Build)
Run the build command:
```bash
eas build -p android --profile preview
```
*   **Why this is great:** Expo will bundle and compile your APK in the cloud. You **do not** need to install Android Studio, Java, or Gradle on your computer.
*   Once finished (usually takes 5–10 minutes), the CLI will output a **download URL** and a **QR Code**. Scan it to install the APK directly onto your phone!
