import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

import { createApp } from '../src/app';
import { AddressService } from '../src/services/addressService';

const mockService = (results = []) =>
  ({
    search: vi.fn().mockReturnValue(results),
  }) as unknown as AddressService;

describe('GET /search/:query', () => {
  it('validates the query length', async () => {
    const app = createApp(mockService());
    const response = await request(app).get('/search/ab');
    expect(response.status).toBe(400);
  });

  it('returns matches', async () => {
    const app = createApp(
      mockService([
        {
          city: 'OSLO',
          county: 'Oslo',
          district: '',
          municipality: 'Oslo',
          municipalityNumber: 301,
          postNumber: 501,
          street: 'Rodeløkka',
          type: 'Postboksadresse',
          typeCode: 4,
        },
      ]),
    );
    const response = await request(app).get('/search/rode');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });
});

