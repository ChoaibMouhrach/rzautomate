"use client";

import { Check, Minus } from "lucide-react";
import {
  Checkbox as AriaCheckbox,
  CheckboxGroup as AriaCheckboxGroup,
  composeRenderProps,
  type CheckboxGroupProps as AriaCheckboxGroupProps,
  type CheckboxProps as AriaCheckboxProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { Description, FieldError, Label, RequiredMark } from "./field";

const box = tv({
  extend: focusRing,
  base: "flex size-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground/30 bg-field text-primary-foreground transition-colors",
  variants: {
    isSelected: { true: "border-primary bg-primary", false: "group-hover:border-foreground/50" },
    isInvalid: { true: "ring-2 ring-danger" },
  },
});

export interface CheckboxProps extends Omit<AriaCheckboxProps, "children"> {
  children?: React.ReactNode;
}

export const Checkbox = ({ children, className, ...props }: CheckboxProps) => (
  <AriaCheckbox
    {...props}
    className={composeRenderProps(className, (className) => `group flex items-center gap-3 text-sm disabled:opacity-50 data-[disabled]:opacity-50 ${className ?? ""}`)}
  >
    {({ isSelected, isIndeterminate, isFocusVisible, isInvalid }) => (
      <>
        <span className={box({ isSelected: isSelected || isIndeterminate, isFocusVisible, isInvalid })}>
          {isIndeterminate ? <Minus aria-hidden className="size-3.5" /> : isSelected ? <Check aria-hidden className="size-3.5" /> : null}
        </span>
        {children}
        {props.isRequired && <RequiredMark />}
      </>
    )}
  </AriaCheckbox>
);

export interface CheckboxGroupProps extends Omit<AriaCheckboxGroupProps, "children"> {
  label?: string;
  description?: string;
  errorMessage?: string;
  children: React.ReactNode;
}

export const CheckboxGroup = ({ label, description, errorMessage, children, className, ...props }: CheckboxGroupProps) => (
  <AriaCheckboxGroup
    {...props}
    className={composeRenderProps(className, (className) => `flex flex-col gap-3 ${className ?? ""}`)}
  >
    {label && <Label>{label}</Label>}
    {children}
    {description && <Description>{description}</Description>}
    <FieldError>{errorMessage}</FieldError>
  </AriaCheckboxGroup>
);
