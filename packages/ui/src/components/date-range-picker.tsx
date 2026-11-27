"use client";

import { ArrowRight, CalendarDays } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  DateRangePicker as AriaDateRangePicker,
  Dialog,
  Group,
  Popover,
  composeRenderProps,
  type DateRangePickerProps as AriaDateRangePickerProps,
  type DateValue,
  type ValidationResult,
} from "react-aria-components";
import { RangeCalendar } from "./calendar";
import { DateInput, FieldHelp, FieldLabel, field } from "./date-field";
import { pickerButton, pickerGroup, pickerPopover } from "./date-picker";

export interface DateRangePickerProps<T extends DateValue>
  extends Omit<AriaDateRangePickerProps<T>, "children"> {
  label?: string;
  description?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export const DateRangePicker = <T extends DateValue>({
  label,
  description,
  errorMessage,
  className,
  ...props
}: DateRangePickerProps<T>) => <AriaDateRangePicker
      {...props}
      className={composeRenderProps(className, (className) => field({ className }))}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <Group className={(renderProps) => pickerGroup(renderProps)}>
        <DateInput slot="start" className="h-full w-auto bg-transparent pr-0 ring-0 focus-within:ring-0" />
        <ArrowRight aria-hidden className="mx-1 size-4 shrink-0 text-muted-foreground" />
        <DateInput slot="end" className="h-full flex-1 bg-transparent pl-1 ring-0 focus-within:ring-0" />
        <Button className={({ isFocusVisible }) => pickerButton({ isFocusVisible })}>
          <CalendarDays aria-hidden className="size-4" />
        </Button>
      </Group>
      <FieldHelp description={description} errorMessage={errorMessage} />
      <Popover className={pickerPopover}>
        <Dialog className="outline-0">
          <RangeCalendar />
        </Dialog>
      </Popover>
    </AriaDateRangePicker>;
