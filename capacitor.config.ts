import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kalavidarabalaga.app',
  appName: 'Kalavidara Balaga',
  webDir: 'dist',
  server: {
    // If you have a hosted URL, enter it here to load the live site
    // url: 'https://your-app-url.com',
    cleartext: true
  }
};

export default config;
