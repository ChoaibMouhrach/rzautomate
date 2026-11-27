"use client";

import { CalendarDays } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  DatePicker as AriaDatePicker,
  Dialog,
  Group,
  Popover,
  composeRenderProps,
  type DatePickerProps as AriaDatePickerProps,
  type DateValue,
  type ValidationResult,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { Calendar } from "./calendar";
import { DateInput, FieldHelp, FieldLabel, field } from "./date-field";

export const pickerButton = tv({
  extend: focusRing,
  base: "inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background/60 pressed:bg-background disabled:cursor-default",
});

export const pickerGroup = tv({
  base: "flex h-12 items-center rounded-2xl bg-field pr-2 transition-shadow hover:bg-field/70",
  variants: {
    isFocusWithin: { true: "ring-2 ring-primary" },
    isInvalid: { true: "ring-2 ring-danger" },
    isDisabled: { true: "opacity-50" },
  },
});

export const pickerPopover =
  "transition-[opacity,scale] duration-150 ease-out entering:scale-95 entering:opacity-0 exiting:scale-95 exiting:opacity-0 motion-reduce:transition-none z-50 rounded-2xl bg-background p-4 text-foreground shadow-xl";

export interface DatePickerProps<T extends DateValue>
  extends Omit<AriaDatePickerProps<T>, "children"> {
  label?: string;
  description?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export const DatePicker = <T extends DateValue>({
  label,
  description,
  errorMessage,
  className,
  ...props
}: DatePickerProps<T>) => <AriaDatePicker
      {...props}
      className={composeRenderProps(className, (className) => field({ className }))}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group className={(renderProps) => pickerGroup(renderProps)}>
        <DateInput className="h-full flex-1 bg-transparent ring-0 focus-within:ring-0" />
        <Button className={({ isFocusVisible }) => pickerButton({ isFocusVisible })}>
          <CalendarDays aria-hidden className="size-4" />
        </Button>
      </Group>
      <FieldHelp description={description} errorMessage={errorMessage} />
      <Popover className={pickerPopover}>
        <Dialog className="outline-0">
          <Calendar />
        </Dialog>
      </Popover>
    </AriaDatePicker>;
