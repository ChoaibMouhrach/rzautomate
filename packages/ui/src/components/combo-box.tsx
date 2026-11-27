"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  ComboBox as AriaComboBox,
  FieldError,
  Group,
  Input,
  Text,
  composeRenderProps,
  type ComboBoxProps as AriaComboBoxProps,
  type ValidationResult,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { Label, RequiredMark } from "./field";
import { DropdownPopover, ListBox, ListBoxItem, ListBoxSection } from "./list-box";

const field = tv({ base: "group flex flex-col gap-1.5" });

const control = tv({
  extend: focusRing,
  base: "flex h-12 w-full items-center rounded-2xl bg-field text-base text-foreground transition-shadow hover:bg-field/70 focus-within:ring-2 focus-within:ring-primary group-data-[invalid]:ring-2 group-data-[invalid]:ring-danger group-data-[disabled]:opacity-50",
});

export interface ComboBoxProps<T extends object>
  extends Omit<AriaComboBoxProps<T>, "children"> {
  label?: string;
  description?: string;
  placeholder?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  emptyState?: ReactNode;
  children: ReactNode | ((item: T) => ReactNode);
}

export const ComboBox = <T extends object>({
  label,
  description,
  placeholder,
  errorMessage,
  emptyState = "No results found",
  children,
  className,
  items,
  ...props
}: ComboBoxProps<T>) => <AriaComboBox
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
      <Group className={control()}>
        <Input
          placeholder={placeholder}
          className="h-full min-w-0 flex-1 bg-transparent pl-4 text-base caret-primary outline-0 placeholder:text-muted-foreground"
        />
        <Button className="mr-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-0 hover:bg-foreground/8 pressed:bg-foreground/12">
          <ChevronDown aria-hidden className="size-4" />
        </Button>
      </Group>
      {description && (
        <Text slot="description" className="text-sm text-muted-foreground">
          {description}
        </Text>
      )}
      <FieldError className="text-sm text-danger">{errorMessage}</FieldError>
      <DropdownPopover className="w-(--trigger-width)">
        <ListBox
          items={items}
          variant="plain"
          renderEmptyState={() => (
            <div className="px-3 py-3 text-sm text-muted-foreground">{emptyState}</div>
          )}
        >
          {children}
        </ListBox>
      </DropdownPopover>
    </AriaComboBox>;

export const ComboBoxItem = ListBoxItem;
export const ComboBoxSection = ListBoxSection;
