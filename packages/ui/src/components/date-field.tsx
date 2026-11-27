"use client";

import type { ReactNode } from "react";
import {
  DateField as AriaDateField,
  DateInput as AriaDateInput,
  DateSegment,
  FieldError,
  Text,
  TimeField as AriaTimeField,
  composeRenderProps,
  type DateFieldProps as AriaDateFieldProps,
  type DateInputProps as AriaDateInputProps,
  type DateValue,
  type TimeFieldProps as AriaTimeFieldProps,
  type TimeValue,
  type ValidationResult,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { Label, RequiredMark } from "./field";

export const field = tv({ base: "flex flex-col gap-1.5" });

export const dateInput = tv({
  extend: focusRing,
  base: "inline-flex h-12 w-full items-center rounded-2xl bg-field px-4 text-base text-foreground transition-shadow outline-offset-0 hover:bg-field/70",
  variants: {
    isFocusWithin: { true: "ring-2 ring-primary" },
    isInvalid: { true: "ring-2 ring-danger" },
    isDisabled: { true: "opacity-50" },
  },
});

const segment = tv({
  base: "rounded-md px-0.5 tabular-nums caret-transparent outline-0 data-[type=literal]:px-0",
  variants: {
    isFocused: { true: "bg-primary text-primary-foreground" },
    isPlaceholder: { true: "text-muted-foreground" },
    isDisabled: { true: "text-muted-foreground" },
  },
});

export const DateInput = ({
  className,
  ...props
}: Omit<AriaDateInputProps, "children">) => <AriaDateInput
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        dateInput({ ...renderProps, className }),
      )}
    >
      {(s) => (
        <DateSegment
          segment={s}
          className={({ isFocused, isPlaceholder, isDisabled }) =>
            segment({ isFocused, isPlaceholder, isDisabled })
          }
        />
      )}
    </AriaDateInput>;

export const FieldLabel = ({
  children,
  isRequired,
}: {
  children: ReactNode;
  isRequired?: boolean;
}) => <Label>
      {children}
      {isRequired && <RequiredMark />}
    </Label>;

export const FieldHelp = ({
  description,
  errorMessage,
}: {
  description?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
}) => <>
      {description && (
        <Text slot="description" className="text-sm text-muted-foreground">
          {description}
        </Text>
      )}
      <FieldError className="text-sm text-danger">{errorMessage}</FieldError>
    </>;

export interface DateFieldProps<T extends DateValue>
  extends Omit<AriaDateFieldProps<T>, "children"> {
  label?: string;
  description?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export const DateField = <T extends DateValue>({
  label,
  description,
  errorMessage,
  className,
  ...props
}: DateFieldProps<T>) => <AriaDateField
      {...props}
      className={composeRenderProps(className, (className) => field({ className }))}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <DateInput />
      <FieldHelp description={description} errorMessage={errorMessage} />
    </AriaDateField>;

export interface TimeFieldProps<T extends TimeValue>
  extends Omit<AriaTimeFieldProps<T>, "children"> {
  label?: string;
  description?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export const TimeField = <T extends TimeValue>({
  label,
  description,
  errorMessage,
  className,
  ...props
}: TimeFieldProps<T>) => <AriaTimeField
      {...props}
      className={composeRenderProps(className, (className) => field({ className }))}
    >
      {label && <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>}
      <DateInput />
      <FieldHelp description={description} errorMessage={errorMessage} />
    </AriaTimeField>;
