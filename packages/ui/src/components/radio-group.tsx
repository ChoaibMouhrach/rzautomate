"use client";

import {
  Radio as AriaRadio,
  RadioGroup as AriaRadioGroup,
  composeRenderProps,
  type RadioGroupProps as AriaRadioGroupProps,
  type RadioProps as AriaRadioProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { Description, FieldError, Label } from "./field";

const dot = tv({
  extend: focusRing,
  base: "size-5 shrink-0 rounded-full border-2 border-foreground/30 bg-field transition-all",
  variants: {
    isSelected: { true: "border-[6px] border-primary bg-background", false: "group-hover:border-foreground/50" },
    isInvalid: { true: "ring-2 ring-danger" },
  },
});

export interface RadioProps extends Omit<AriaRadioProps, "children"> {
  children?: React.ReactNode;
  description?: string;
}

export const Radio = ({ children, description, className, ...props }: RadioProps) => (
  <AriaRadio
    {...props}
    className={composeRenderProps(className, (className) => `group flex items-start gap-3 text-sm data-[disabled]:opacity-50 ${className ?? ""}`)}
  >
    {({ isSelected, isFocusVisible, isInvalid }) => (
      <>
        <span className={dot({ isSelected, isFocusVisible, isInvalid })} />
        <span className="flex flex-col gap-0.5">
          <span className="font-medium">{children}</span>
          {description && <span className="text-muted-foreground">{description}</span>}
        </span>
      </>
    )}
  </AriaRadio>
);

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, "children"> {
  label?: string;
  description?: string;
  errorMessage?: string;
  children: React.ReactNode;
}

export const RadioGroup = ({ label, description, errorMessage, children, className, ...props }: RadioGroupProps) => (
  <AriaRadioGroup
    {...props}
    className={composeRenderProps(className, (className) => `flex flex-col gap-3 ${className ?? ""}`)}
  >
    {label && <Label>{label}</Label>}
    <div className={`flex gap-3 ${props.orientation === "horizontal" ? "flex-row flex-wrap gap-6" : "flex-col"}`}>{children}</div>
    {description && <Description>{description}</Description>}
    <FieldError>{errorMessage}</FieldError>
  </AriaRadioGroup>
);
