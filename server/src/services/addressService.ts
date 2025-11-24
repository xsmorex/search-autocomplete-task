import fs from 'node:fs';
import path from 'node:path';

import TrieSearch from 'trie-search';

import { Address } from '../types/address';
import { normalizeText } from '../utils/normalize';

const SEARCH_FIELDS = [
  'streetNormalized',
  'cityNormalized',
  'streetCityNormalized',
  'streetPostNormalized',
] as const;

type SearchField = (typeof SEARCH_FIELDS)[number];

export type AddressRecord = Address & Record<SearchField, string>;

const toRecord = (address: Address): AddressRecord => {
  const streetNormalized = normalizeText(address.street);
  const cityNormalized = normalizeText(address.city);
  const streetCityNormalized = normalizeText(`${address.street} ${address.city}`);
  const streetPostNormalized = normalizeText(`${address.street} ${address.postNumber}`);

  return {
    ...address,
    streetNormalized,
    cityNormalized,
    streetCityNormalized,
    streetPostNormalized,
  };
};

const stripMeta = (record: AddressRecord): Address => {
  const {
    streetNormalized: _streetNormalized,
    cityNormalized: _cityNormalized,
    streetCityNormalized: _streetCityNormalized,
    streetPostNormalized: _streetPostNormalized,
    ...address
  } = record;
  return address;
};

export class AddressService {
  private readonly trie: TrieSearch<AddressRecord>;

  constructor(
    private readonly store: AddressRecord[],
    private readonly maxResults: number = 20,
  ) {
    this.trie = new TrieSearch<AddressRecord>(SEARCH_FIELDS as unknown as string[], {
      ignoreCase: true,
      min: 1,
      keepAll: true,
      splitOnRegEx: /[\s,.;:/\\-]+/,
    });

    this.trie.addAll(this.store);
  }

  search(rawQuery: string): Address[] {
    const query = normalizeText(rawQuery);
    if (query.length < 1) {
      return [];
    }

    const seen = new Set<string>();
    const matches = this.trie.get(query);

    const results: Address[] = [];
    for (const match of matches) {
      const key = `${match.street}|${match.postNumber}|${match.city}`;
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      results.push(stripMeta(match));
      if (results.length >= this.maxResults) {
        break;
      }
    }

    return results;
  }
}

export const loadAddresses = (datasetPath: string): Address[] => {
  const absolutePath = path.resolve(datasetPath);
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Dataset not found at ${absolutePath}`);
  }
  const payload = fs.readFileSync(absolutePath, 'utf-8');
  const parsed = JSON.parse(payload);
  if (!Array.isArray(parsed)) {
    throw new Error('Dataset must be an array of address objects');
  }
  return parsed as Address[];
};

interface AddressServiceOptions {
  datasetPath: string;
  maxResults?: number;
}

export const buildAddressService = (options: AddressServiceOptions): AddressService => {
  const addresses = loadAddresses(options.datasetPath).map(toRecord);
  return new AddressService(addresses, options.maxResults);
};

