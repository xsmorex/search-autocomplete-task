import { createApp } from './app';
import { config } from './config';
import { buildAddressService } from './services/addressService';

const bootstrap = async () => {
  try {
    const addressService = buildAddressService({
      datasetPath: config.datasetPath,
      maxResults: config.maxResults,
    });

    const app = createApp(addressService);
    app.listen(config.port, () => {
      console.log(`🚀 Autocomplete API running on http://localhost:${config.port}`);
    });
  } catch (error) {
    console.error('Failed to start server', error);
    process.exit(1);
  }
};

void bootstrap();

