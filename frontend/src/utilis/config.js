// One place to read environment values. Components import from here,
// never from import.meta.env directly.
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
  appName: import.meta.env.VITE_APP_NAME || 'Aurelle Jewels',
};