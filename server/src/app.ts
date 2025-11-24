import cors from 'cors';
import express, { type Application, type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

import { createSearchRouter } from './routes/search';
import { AddressService } from './services/addressService';

export const createApp = (addressService: AddressService): Application => {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: '*',
    }),
  );
  app.use(express.json());
  app.use(morgan('tiny'));

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/search', createSearchRouter(addressService));

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'Unexpected server error' });
  });

  return app;
};

