import { AddressService, type AddressRecord } from './src/services/addressService';
import { type Address } from './src/types/address';
import { normalizeText } from './src/utils/normalize';

const fixtures: Address[] = [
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

const records = fixtures.map(toRecord);
console.log(records);
const service = new AddressService(records, 5);
console.log(service.search('ostens'));

