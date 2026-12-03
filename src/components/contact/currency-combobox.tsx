import { useMemo, useState } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import { ScrollArea } from "@/components/ui/scroll-area";

type CurrencyOption = {
  code: string;
  name: string;
  symbol: string;
  popular: boolean;
  searchText: string;
};

const POPULAR_CODES = ["USD", "EUR", "GBP", "EGP", "SAR", "AED", "CAD", "AUD"] as const;
const POPULAR_SET = new Set<string>(POPULAR_CODES);

function getCurrencySymbol(code: string) {
  try {
    const parts = new Intl.NumberFormat("en", {
      style: "currency",
      currency: code,
      currencyDisplay: "narrowSymbol",
    }).formatToParts(0);
    return parts.find((part) => part.type === "currency")?.value ?? code;
  } catch {
    return code;
  }
}

function buildCurrencyCatalog(): CurrencyOption[] {
  const displayNames = new Intl.DisplayNames(["en"], { type: "currency" });
  const supported = Intl.supportedValuesOf("currency");
  const all = supported.map((code) => {
    const name = displayNames.of(code) ?? code;
    const symbol = getCurrencySymbol(code);
    return {
      code,
      name,
      symbol,
      popular: POPULAR_SET.has(code),
      searchText: `${code} ${name} ${symbol}`.toLowerCase(),
    };
  });

  const byCode = new Map(all.map((entry) => [entry.code, entry]));
  const popular = POPULAR_CODES.map((code) => byCode.get(code)).filter(
    (entry): entry is CurrencyOption => Boolean(entry),
  );
  const rest = all.filter((entry) => !entry.popular);
  return [...popular, ...rest];
}

const CURRENCY_OPTIONS = buildCurrencyCatalog();

type CurrencyComboboxProps = {
  id?: string;
  value: string;
  onValueChange: (currency: string) => void;
  disabled?: boolean;
  className?: string;
};

export function CurrencyCombobox({
  id,
  value,
  onValueChange,
  disabled,
  className,
}: CurrencyComboboxProps) {
  const [searchValue, setSearchValue] = useState("");
  const trimmedQuery = searchValue.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!trimmedQuery) return CURRENCY_OPTIONS;
    return CURRENCY_OPTIONS.filter((entry) => entry.searchText.includes(trimmedQuery));
  }, [trimmedQuery]);

  const popularMatches = useMemo(
    () => (trimmedQuery ? [] : filtered.filter((entry) => entry.popular)),
    [filtered, trimmedQuery],
  );
  const otherMatches = useMemo(
    () => (trimmedQuery ? filtered : filtered.filter((entry) => !entry.popular)),
    [filtered, trimmedQuery],
  );

  const selected = CURRENCY_OPTIONS.find((entry) => entry.code === value);

  return (
    <Combobox
      items={filtered.map((entry) => entry.code)}
      filter={null}
      value={value}
      onOpenChange={(open) => {
        if (!open) setSearchValue("");
      }}
      onValueChange={(next: string | null) => {
        if (next) {
          onValueChange(next);
          setSearchValue("");
        }
      }}
    >
      <ComboboxTrigger
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            disabled={disabled}
            aria-label={
              selected
                ? `Budget currency: ${selected.code} (${selected.name})`
                : "Select budget currency"
            }
            className={cn(
              "mt-2 min-h-12 w-full justify-between rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-medium text-stone-950 shadow-none hover:border-stone-400 hover:bg-stone-50/70 focus-visible:border-green-800 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800 data-pressed:border-green-800 data-pressed:bg-white",
              className,
            )}
          >
            <span className="truncate tabular-nums">{value}</span>
          </Button>
        }
      />
      <ComboboxContent
        align="end"
        data-lenis-prevent
        className="w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-stone-200 bg-white text-stone-950 shadow-lg shadow-stone-900/10 ring-1 ring-stone-950/5 *:data-[slot=input-group]:bg-transparent"
      >
        <ComboboxInput
          aria-label="Search currencies"
          placeholder="Search currency (e.g. USD, Euro)…"
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          showTrigger={false}
          className="border-input focus-visible:border-border rounded-none border-0 px-1 py-2.5 shadow-none ring-0! outline-none! focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <ComboboxSeparator className="bg-stone-200" />
        <ComboboxEmpty className="px-4 py-3 text-sm text-stone-500">
          No currency found.
        </ComboboxEmpty>
        <ComboboxList className="p-0">
          {filtered.length > 0 && (
            <div className="relative flex max-h-[inherit]">
              <div className="flex max-h-[inherit] w-full min-w-0 scroll-pt-2 scroll-pb-2 flex-col overscroll-contain p-1">
                <ScrollArea className="size-full min-h-0 **:data-[slot=scroll-area-scrollbar]:m-0 [&_[data-slot=scroll-area-viewport]]:h-full [&_[data-slot=scroll-area-viewport]]:overscroll-contain [&_[data-slot=scroll-area-viewport]>div]:block! [&_[data-slot=scroll-area-viewport]>div]:w-full! [&_[data-slot=scroll-area-viewport]>div]:min-w-0!">
                  {popularMatches.length > 0 && (
                    <ComboboxGroup>
                      <ComboboxLabel className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-stone-500">
                        Popular
                      </ComboboxLabel>
                      {popularMatches.map((entry) => (
                        <CurrencyRow key={entry.code} entry={entry} />
                      ))}
                      <ComboboxSeparator className="my-1 bg-stone-200" />
                    </ComboboxGroup>
                  )}
                  <ComboboxGroup>
                    {popularMatches.length > 0 && (
                      <ComboboxLabel className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-stone-500">
                        All currencies
                      </ComboboxLabel>
                    )}
                    {otherMatches.map((entry) => (
                      <CurrencyRow key={entry.code} entry={entry} />
                    ))}
                  </ComboboxGroup>
                </ScrollArea>
              </div>
            </div>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

function CurrencyRow({ entry }: { entry: CurrencyOption }) {
  return (
    <ComboboxItem
      value={entry.code}
      className="flex cursor-pointer items-center gap-2.5 rounded-lg py-2 pr-8 pl-2.5 text-stone-900 data-highlighted:bg-green-50 data-highlighted:text-green-950 [&_[data-slot=combobox-item-indicator]]:text-green-800"
    >
      <span className="w-10 shrink-0 text-xs font-bold tracking-wide tabular-nums text-green-900">
        {entry.code}
      </span>
      <span className="flex-1 truncate text-sm text-stone-700">{entry.name}</span>
      {entry.symbol !== entry.code && (
        <span className="shrink-0 text-xs font-medium text-stone-400">{entry.symbol}</span>
      )}
    </ComboboxItem>
  );
}
