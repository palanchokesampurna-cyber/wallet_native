// Use environment variable for API URL, fallback to your machine's IP
// Note: localhost won't work on physical devices/emulators - use your machine's IP
export const API_URL =
    process.env.EXPO_PUBLIC_API_URL || "http://192.168.1.159:5001/api";

