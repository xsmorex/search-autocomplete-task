import { describe, expect, it } from 'vitest';

import { Address } from '../src/types/address';
import { AddressRecord, AddressService } from '../src/services/addressService';
import { normalizeText } from '../src/utils/normalize';

const factory = (maxResults = 5) => {
  const fixtures: Address[] = [
    {
      street: 'Rodeløkka Postboks 6500-6599',
      postNumber: 501,
      city: 'OSLO',
      district: 'Grünerløkka',
      county: 'Oslo',
      municipality: 'Oslo',
      municipalityNumber: 301,
      type: 'Postboksadresse',
      typeCode: 4,
    },
    {
      street: 'Rodeløkka',
      postNumber: 1778,
      city: 'HALDEN',
      district: '',
      county: 'Østfold',
      municipality: 'Halden',
      municipalityNumber: 101,
      type: 'Gate-/veg-adresse',
      typeCode: 6,
    },
    {
      street: 'Østensjøveien',
      postNumber: 6800,
      city: 'FØRDE',
      district: '',
      county: 'Vestland',
      municipality: 'Førde',
      municipalityNumber: 4601,
      type: 'Gate-/veg-adresse',
      typeCode: 6,
    },
  ];

  const toRecord = (item: Address): AddressRecord => ({
    ...item,
    streetNormalized: normalizeText(item.street),
    cityNormalized: normalizeText(item.city),
    streetCityNormalized: normalizeText(`${item.street} ${item.city}`),
    streetPostNormalized: normalizeText(`${item.street} ${item.postNumber}`),
  });

  const service = new AddressService(fixtures.map(toRecord), maxResults);

  return { service, fixtures };
};

describe('AddressService', () => {
  it('returns matches for a prefix', () => {
    const { service, fixtures } = factory();
    const results = service.search('rode');
    expect(results).toHaveLength(2);
    expect(results[0]).toMatchObject({ street: fixtures[0].street });
  });

  it('limits results', () => {
    const { service } = factory(1);
    const results = service.search('rode');
    expect(results).toHaveLength(1);
  });

  it('normalizes diacritics', () => {
    const { service } = factory();
    const results = service.search('ostens');
    expect(results[0].street).toBe('Østensjøveien');
  });
});

