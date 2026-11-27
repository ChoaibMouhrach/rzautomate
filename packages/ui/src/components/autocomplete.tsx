"use client";

import { Search, X } from "lucide-react";
import type { ReactNode } from "react";
import {
  Autocomplete as AriaAutocomplete,
  Button,
  Input,
  SearchField,
  useFilter,
  type AutocompleteProps as AriaAutocompleteProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const searchField = tv({
  extend: focusRing,
  base: "group relative flex h-12 items-center rounded-2xl bg-field transition-shadow hover:bg-field/70 focus-within:ring-2 focus-within:ring-primary",
});

export interface AutocompleteProps<T extends object = object>
  extends Omit<AriaAutocompleteProps<T>, "children"> {
  label: string;
  placeholder?: string;
  className?: string;
  children: ReactNode;
}

export const Autocomplete = <T extends object = object>({
  label,
  placeholder = "Search",
  className,
  children,
  filter,
  ...props
}: AutocompleteProps<T>) => {
  const { contains } = useFilter({ sensitivity: "base" });

  return (
    <AriaAutocomplete {...props} filter={filter ?? contains}>
      <div className={tv({ base: "flex flex-col gap-2" })({ className })}>
        <SearchField aria-label={label} className={searchField()}>
          <Search aria-hidden className="pointer-events-none absolute left-4 size-4 text-muted-foreground" />
          <Input
            placeholder={placeholder}
            className="h-full w-full min-w-0 bg-transparent pr-10 pl-11 text-base caret-primary outline-0 placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          <Button className="absolute right-2 flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-0 hover:bg-foreground/8 group-data-[empty]:hidden">
            <X aria-hidden className="size-4" />
          </Button>
        </SearchField>
        {children}
      </div>
    </AriaAutocomplete>
  );
};
