# 🏗️ How to Build an APK (Android)

To bundle your app into an installable APK file, we use **EAS Build** (Expo Application Services).

## Prerequisites
1. **EAS CLI**: You need the Expo build tool installed globally.
   ```bash
   npm install -g eas-cli
   ```
2. **Expo Account**: You need an account at [expo.dev](https://expo.dev).

## Step-by-Step Guide

### 1. Login to Expo
Run this in your terminal and log in with your credentials:
```bash
eas login
```

### 2. Configure project (One time only)
Link this project to your Expo account:
```bash
eas build:configure
```
- Select `Android` when asked.
- It will create/update `eas.json` (I have already created a basic one for you).

### 3. Build the APK
To generate a standard `.apk` file that you can install on any Android phone (without the Play Store):

```bash
eas build -p android --profile preview
```

### 4. Wait & Download
- The build happens in the cloud and takes about **10-15 minutes**.
- Once done, the terminal will show a link to download your `application-unsigned.apk` (or signed if configured).
- Download it, transfer it to your phone, and install!

---

## Troubleshooting
- **Gradle Errors**: If the build fails, it's often due to dependency versions. Check the logs on the dashboard link provided.
- **Queue**: Free tier accounts might have a wait time during peak hours.

Happy Building! 🚀
