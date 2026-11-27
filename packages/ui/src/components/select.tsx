"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  FieldError,
  Select as AriaSelect,
  SelectValue,
  Text,
  composeRenderProps,
  type SelectProps as AriaSelectProps,
  type ValidationResult,
} from "react-aria-components";
import { tv } from "../lib";
import { Label, RequiredMark } from "./field";
import { DropdownPopover, ListBox, ListBoxItem, ListBoxSection } from "./list-box";

const field = tv({ base: "group flex flex-col gap-1.5" });

const trigger = tv({
  base: "outline-0 inline-flex h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-2xl bg-field px-4 text-base text-foreground transition-colors hover:bg-field/70 pressed:bg-field/60 focus-visible:ring-2 focus-visible:ring-primary group-data-[invalid]:ring-2 group-data-[invalid]:ring-danger disabled:cursor-default disabled:opacity-50",
});

export interface SelectProps<T extends object>
  extends Omit<AriaSelectProps<T>, "children"> {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  items?: Iterable<T>;
  children: ReactNode | ((item: T) => ReactNode);
}

export const Select = <T extends object>({
  label,
  description,
  errorMessage,
  items,
  children,
  className,
  ...props
}: SelectProps<T>) => <AriaSelect
      {...props}
      className={composeRenderProps(className, (className) =>
        field({ className }),
      )}
    >
      {label && (
        <Label>
            {label}
            {props.isRequired && <RequiredMark />}
          </Label>
      )}
      <Button className={() => trigger()}>
        <SelectValue className="flex min-w-0 flex-1 flex-col items-start text-left data-[placeholder]:text-muted-foreground [&_[slot=description]]:hidden" />
        <ChevronDown aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      </Button>
      {description && (
        <Text slot="description" className="text-sm text-muted-foreground">
          {description}
        </Text>
      )}
      <FieldError className="text-sm text-danger">{errorMessage}</FieldError>
      <DropdownPopover className="w-(--trigger-width)">
        <ListBox items={items} variant="plain">
          {children}
        </ListBox>
      </DropdownPopover>
    </AriaSelect>;

export const SelectItem = ListBoxItem;
export const SelectSection = ListBoxSection;
