export default {
  "expo": {
    // --- App Identity ---
    "name": "Speedometer", // The name of your app as it appears on the home screen.
    "slug": "my_speedometer", // A unique identifier for your app in your Expo account.
    "version": "1.0.0", // The version of your app.

    // --- App Appearance ---
    "orientation": "portrait", // "portrait", "landscape", or "default".
    "icon": "./assets/icon.png", // Path to your app icon (1024x1024 recommended).
    "userInterfaceStyle": "light", // "light", "dark", or "automatic".
    
    // --- Splash Screen ---
    "splash": {
      "image": "./assets/splash-icon.png", // Path to your splash screen image.
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },

    // --- General Settings ---
    "assetBundlePatterns": [
      "**/*" // Ensures all assets in the assets folder are bundled with your app.
    ],
    
    // --- iOS Specific Settings ---
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.yourcompany.myawesomeapp" // A unique ID for your app on the App Store. MUST be changed.
    },
    
    // --- Android Specific Settings ---
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png", // Icon for modern Android (108x108 of just the logo).
        "backgroundColor": "#ffffff"
      },
      "package": "com.yourcompany.myawesomeapp" // A unique ID for your app on the Play Store. MUST be changed.
    },
    
    // --- Web Specific Settings (if you use Expo for web) ---
    "web": {
      "favicon": "./assets/favicon.png"
    },
    
    // --- Plugins ---
    "plugins": [
      "expo-router",
    ],
    
    // --- Deep Linking ---
    "scheme": "acme"
  }
};