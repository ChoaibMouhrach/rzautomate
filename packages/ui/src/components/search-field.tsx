"use client";

import { Search, X } from "lucide-react";
import {
  Button,
  Input,
  SearchField as AriaSearchField,
  composeRenderProps,
  type SearchFieldProps as AriaSearchFieldProps,
} from "react-aria-components";
import { tv } from "../lib";
import { Description, FieldError, fieldStyles, Label } from "./field";

const group = tv({
  base: "group relative flex h-12 items-center rounded-2xl bg-field text-base transition-shadow hover:bg-field/70 focus-within:ring-2 focus-within:ring-primary",
  variants: {
    isInvalid: { true: "ring-2 ring-danger focus-within:ring-danger" },
    isDisabled: { true: "opacity-50" },
  },
});

export interface SearchFieldProps extends AriaSearchFieldProps {
  label?: string;
  description?: string;
  placeholder?: string;
  errorMessage?: string;
}

export const SearchField = ({ label, description, placeholder = "Search", errorMessage, className, ...props }: SearchFieldProps) => (
  <AriaSearchField
    {...props}
    className={composeRenderProps(className, (className) => fieldStyles({ className }))}
  >
    {({ isEmpty, isInvalid, isDisabled }) => (
      <>
        {label && <Label>{label}</Label>}
        <div className={group({ isInvalid, isDisabled })}>
          <Search aria-hidden className="pointer-events-none ml-4 size-4 shrink-0 text-muted-foreground" />
          <Input
            placeholder={placeholder}
            className="h-full min-w-0 flex-1 bg-transparent px-3 caret-primary outline-0 placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          <Button
            className={`mr-2 flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-offset-0 hover:bg-background pressed:bg-background focus-visible:outline-2 focus-visible:outline-ring ${isEmpty ? "hidden" : ""}`}
          >
            <X aria-hidden className="size-4" />
          </Button>
        </div>
        {description && <Description>{description}</Description>}
        <FieldError>{errorMessage}</FieldError>
      </>
    )}
  </AriaSearchField>
);
