import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AddressCombobox } from '@/components/address-combobox';

const mockAddresses = [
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
];

const openCombobox = () => {
  fireEvent.click(screen.getByRole('combobox'));
};

describe('AddressCombobox', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockAddresses,
      }),
    );
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it('requires at least three characters', () => {
    render(<AddressCombobox />);
    openCombobox();
    const input = screen.getByPlaceholderText(/try "rod/i);

    fireEvent.input(input, { target: { value: 'ro' } });

    expect(
      screen.getByText(/before we can show matches/i),
    ).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('shows results from the API', async () => {
    render(<AddressCombobox />);
    openCombobox();
    fireEvent.input(screen.getByPlaceholderText(/try "rod/i), { target: { value: 'rod' } });

    await waitFor(() => {
      expect(screen.getByText(/501 oslo/i)).toBeInTheDocument();
    });
  });
});

