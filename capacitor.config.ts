import type { CapacitorConfig } from '@capacitor/cli';
import { CapacitorHttp } from '@capacitor/core';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'pokedex',
  webDir: 'www',
  plugins: {
    CapacitorHttp: {
      enabled: true
    }
}
};

export default config;
