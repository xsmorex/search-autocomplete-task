import { Router } from 'express';
import { z } from 'zod';

import { AddressService } from '../services/addressService';

const querySchema = z
  .string()
  .trim()
  .min(3, 'Query must be at least 3 characters long');

export const createSearchRouter = (service: AddressService): Router => {
  const router = Router();

  router.get('/:query', (req, res) => {
    const parseResult = querySchema.safeParse(req.params.query);
    if (!parseResult.success) {
      return res.status(400).json({
        error: parseResult.error.issues[0]?.message ?? 'Invalid query',
      });
    }

    const matches = service.search(parseResult.data);
    return res.json(matches);
  });

  return router;
};

