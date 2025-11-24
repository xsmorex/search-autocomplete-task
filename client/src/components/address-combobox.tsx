import { AlertCircle, ChevronsUpDown, Loader2, MapPin } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useAddressSearch } from '@/hooks/useAddressSearch';
import type { Address } from '@/types/address';

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const highlightMatches = (text: string, tokens: string[]) => {
  if (!tokens.length) {
    return text;
  }

  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'gi');
  const segments = text.split(pattern).filter((segment) => segment.length > 0);

  return segments.map((segment, index) => {
    const isHighlighted = tokens.some((token) => segment.toLowerCase() === token.toLowerCase());
    return isHighlighted ? (
      <mark key={`${segment}-${index}`} className="rounded-sm bg-primary/20 px-0.5 text-primary">
        {segment}
      </mark>
    ) : (
      <span key={`${segment}-${index}`}>{segment}</span>
    );
  });
};

const formatLabel = (address: Address) => `${address.postNumber} ${address.city}`;

export const AddressCombobox = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Address | null>(null);
  const { results, status, error, minQuery } = useAddressSearch(query);

  const searchTokens = useMemo(
    () => query.trim().toLowerCase().split(/\s+/).filter(Boolean),
    [query],
  );

  useEffect(() => {
    if (selected && query.trim() !== selected.street) {
      setSelected(null);
    }
  }, [query, selected]);

  const handleSelect = (address: Address) => {
    setSelected(address);
    setQuery(address.street);
    setOpen(false);
  };

  const helperText =
    query.trim().length < minQuery
      ? `Type at least ${minQuery} characters to start searching.`
      : 'Matches refresh as you type.';

  return (
    <div className="w-full space-y-3 sm:space-y-2">
      <label
        className="text-base font-medium text-muted-foreground sm:text-sm"
        htmlFor="address-field"
      >
        Street address or postal code
      </label>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id="address-field"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="h-14 w-full justify-between border-muted px-3 text-base sm:h-12 sm:px-5 sm:text-sm"
          >
            <div className="flex items-center gap-2 truncate text-left">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="truncate font-medium">
                {selected?.street || (query ? query : 'Start typing to find an address')}
              </span>
            </div>
            <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          sideOffset={12}
          className="w-[calc(100vw-1.5rem)] max-h-[80vh] overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 shadow-xl sm:w-[420px] sm:max-h-[460px] sm:rounded-xl"
        >
          <Command shouldFilter={false} className="bg-white">
            <CommandInput
              aria-label="Search for an address"
              value={query}
              onValueChange={setQuery}
              placeholder='Try "Rodeløkka" or "Østensjø"'
              className="text-base sm:text-sm"
            />
            <CommandList className="max-h-[65vh] sm:max-h-[320px]">
              {status === 'loading' && (
                <div className="flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading suggestions...
                </div>
              )}
              {status !== 'loading' && query.trim().length < minQuery && (
                <CommandEmpty>
                  Enter at least {minQuery} characters before we can show matches.
                </CommandEmpty>
              )}
              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-center gap-2 px-4 py-3 text-sm text-destructive"
                >
                  <AlertCircle className="h-4 w-4" />
                  {error}
                </div>
              )}
              {status !== 'loading' && query.trim().length >= minQuery && results.length === 0 && (
                <CommandEmpty>No addresses found. Try another query.</CommandEmpty>
              )}
              {results.length > 0 && (
                <CommandGroup heading="Suggestions" className="px-1.5 sm:px-2">
                  {results.map((address: Address) => (
                    <CommandItem
                      key={`${address.street}-${address.postNumber}-${address.city}`}
                      value={`${address.street}-${address.postNumber}`}
                      onSelect={() => handleSelect(address)}
                      className="gap-3 py-3 text-base sm:gap-2 sm:py-2 sm:text-sm"
                    >
                      <div className="flex flex-col text-left">
                        <span className="font-medium">
                          {highlightMatches(address.street, searchTokens)}
                        </span>
                        <span className="text-sm text-muted-foreground">{formatLabel(address)}</span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      <p className="text-base text-muted-foreground sm:text-sm">{helperText}</p>
    </div>
  );
};

