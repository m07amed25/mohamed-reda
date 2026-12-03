'use client';

import type { ComponentProps } from 'react';
import { createContext, useContext, useMemo, useState } from 'react';
import * as BasePhoneInput from 'react-phone-number-input';
import flags from 'react-phone-number-input/flags';

import { Button } from '@/components/ui/button';
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
} from '@/components/ui/combobox';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from 'cn';
import { GlobeIcon } from 'lucide-react';

type PhoneInputSize = 'sm' | 'default' | 'lg';

const PhoneInputContext = createContext<{
  variant: PhoneInputSize;
  popupClassName?: string;
  scrollAreaClassName?: string;
}>({
  variant: 'default',
  popupClassName: undefined,
  scrollAreaClassName: undefined,
});

type PhoneInputProps = Omit<ComponentProps<'input'>, 'onChange' | 'value' | 'ref'> &
  Omit<
    BasePhoneInput.Props<typeof BasePhoneInput.default>,
    'onChange' | 'variant' | 'popupClassName' | 'scrollAreaClassName'
  > & {
    onChange?: (value: BasePhoneInput.Value) => void;
    variant?: PhoneInputSize;
    popupClassName?: string;
    scrollAreaClassName?: string;
  };

function PhoneInput({
  className,
  variant,
  popupClassName,
  scrollAreaClassName,
  onChange,
  value,
  ...props
}: PhoneInputProps) {
  const phoneInputSize = variant || 'default';
  return (
    <PhoneInputContext.Provider
      value={{ variant: phoneInputSize, popupClassName, scrollAreaClassName }}
    >
      <BasePhoneInput.default
        className={cn(
          'flex',
          props['aria-invalid'] &&
            '[&_*[data-slot=combobox-trigger]]:border-destructive [&_*[data-slot=combobox-trigger]]:ring-destructive/50',
          className,
        )}
        flagComponent={FlagComponent}
        countrySelectComponent={CountrySelect}
        inputComponent={InputComponent}
        smartCaret={false}
        value={value || undefined}
        onChange={(value) => onChange?.(value || ('' as BasePhoneInput.Value))}
        {...props}
      />
    </PhoneInputContext.Provider>
  );
}

function InputComponent({ className, ...props }: ComponentProps<typeof Input>) {
  const { variant } = useContext(PhoneInputContext);

  return (
    <Input
      className={cn(
        'rounded-s-none focus:z-1',
        variant === 'sm' && 'h-7',
        variant === 'lg' && 'h-9',
        className,
      )}
      {...props}
    />
  );
}

type CountryEntry = { label: string; value: BasePhoneInput.Country | undefined };

type CountrySelectProps = {
  disabled?: boolean;
  value: BasePhoneInput.Country;
  options: CountryEntry[];
  onChange: (country: BasePhoneInput.Country) => void;
};

function CountrySelect({
  disabled,
  value: selectedCountry,
  options: countryList,
  onChange,
}: CountrySelectProps) {
  const { variant, popupClassName } = useContext(PhoneInputContext);
  const [searchValue, setSearchValue] = useState('');

  // Only countries with a code render as rows (the library's "International"
  // option has none), so the rows, the empty state and the list's guard below
  // count the same entries. Match by country name, ISO code, or calling code.
  const filteredCountries = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    const numericQuery = query.replace(/^\+/, '');
    return countryList.filter(({ value, label }) => {
      if (!value) return false;
      if (!query) return true;
      const callingCode = BasePhoneInput.getCountryCallingCode(value);
      return (
        label.toLowerCase().includes(query) ||
        value.toLowerCase().includes(query) ||
        `+${callingCode}`.includes(query) ||
        (numericQuery.length > 0 && callingCode.startsWith(numericQuery))
      );
    });
  }, [countryList, searchValue]);

  return (
    <Combobox
      items={filteredCountries}
      filter={null}
      value={selectedCountry || ''}
      onOpenChange={(open) => {
        if (!open) setSearchValue('');
      }}
      onValueChange={(country: BasePhoneInput.Country | null) => {
        if (country) {
          onChange(country);
          setSearchValue('');
        }
      }}
    >
      <ComboboxTrigger
        render={
          <Button
            variant="outline"
            size={variant}
            aria-label={
              selectedCountry
                ? `Country code: ${countryList.find((entry) => entry.value === selectedCountry)?.label ?? selectedCountry}, +${BasePhoneInput.getCountryCallingCode(selectedCountry)}`
                : 'Choose country code'
            }
            className={cn(
              'rounded-s-md flex gap-1.5 rounded-e-none border-e-0 px-2.5 py-0 leading-none hover:bg-stone-50 focus:z-10 data-pressed:bg-stone-50',
              disabled && 'opacity-50',
            )}
            disabled={disabled}
          >
            <FlagComponent country={selectedCountry} countryName={selectedCountry} />
          </Button>
        }
      />
      <ComboboxContent
        data-lenis-prevent
        className={cn(
          'w-76 max-w-[calc(100vw-2rem)] rounded-xl border border-stone-200 bg-white text-stone-950 shadow-lg shadow-stone-900/10 ring-1 ring-stone-950/5 *:data-[slot=input-group]:bg-transparent',
          popupClassName,
        )}
      >
        <ComboboxInput
          aria-label="Search countries"
          placeholder="Search country or +code…"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          showTrigger={false}
          className="border-input focus-visible:border-border rounded-none border-0 px-1 py-2.5 shadow-none ring-0! outline-none! focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <ComboboxSeparator className="bg-stone-200" />
        <ComboboxEmpty className="px-4 py-3 text-sm text-stone-500">
          No country found.
        </ComboboxEmpty>
        {/* The rows scroll inside the list's own max height, its per-style
            padding moved inside, so the last country can be reached; the list
            itself must not scroll too. Not rendered while nothing matches: an
            emptied scroll area kept its old thumb below the popup. */}
        <ComboboxList className="p-0">
          {filteredCountries.length > 0 && (
            <div className="relative flex max-h-[inherit]">
              <div className="flex max-h-[inherit] w-full min-w-0 scroll-pt-2 scroll-pb-2 flex-col overscroll-contain p-1">
                <ScrollArea className="size-full min-h-0 **:data-[slot=scroll-area-scrollbar]:m-0 [&_[data-slot=scroll-area-viewport]]:h-full [&_[data-slot=scroll-area-viewport]]:overscroll-contain [&_[data-slot=scroll-area-viewport]>div]:block! [&_[data-slot=scroll-area-viewport]>div]:w-full! [&_[data-slot=scroll-area-viewport]>div]:min-w-0!">
                  {filteredCountries.map((item: CountryEntry) =>
                    item.value ? (
                      <ComboboxItem
                        key={item.value}
                        value={item.value}
                        className="flex cursor-pointer items-center gap-2.5 rounded-lg py-2 pr-8 pl-2.5 text-stone-900 data-highlighted:bg-green-50 data-highlighted:text-green-950 [&_[data-slot=combobox-item-indicator]]:text-green-800"
                      >
                        <FlagComponent country={item.value} countryName={item.label} />
                        <span className="flex-1 truncate text-sm">{item.label}</span>
                        <span className="text-xs font-medium tabular-nums text-stone-500">
                          {`+${BasePhoneInput.getCountryCallingCode(item.value)}`}
                        </span>
                      </ComboboxItem>
                    ) : null,
                  )}
                </ScrollArea>
              </div>
            </div>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

function FlagComponent({ country, countryName }: BasePhoneInput.FlagProps) {
  const Flag = flags[country];

  return (
    <span className="flex h-4 w-4 items-center justify-center [&_svg:not([class*='size-'])]:size-full! [&_svg:not([class*='size-'])]:rounded-[5px]">
      {Flag ? <Flag title={countryName} /> : <GlobeIcon className="size-4 opacity-60" />}
    </span>
  );
}

export { PhoneInput };
