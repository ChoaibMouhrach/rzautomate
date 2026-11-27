"use client";

import {
  ColorField as AriaColorField,
  FieldError,
  Input,
  Text,
  composeRenderProps,
  type ColorFieldProps as AriaColorFieldProps,
  type ValidationResult,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { Label, RequiredMark } from "./field";

const field = tv({ base: "flex flex-col gap-1.5" });

const input = tv({
  extend: focusRing,
  base: "h-12 rounded-2xl bg-field px-4 text-base uppercase text-foreground caret-primary placeholder:text-muted-foreground transition-shadow hover:bg-field/70 focus:ring-2 focus:ring-primary disabled:opacity-50",
  variants: {
    isInvalid: { true: "ring-2 ring-danger focus:ring-danger" },
  },
});

export interface ColorFieldProps extends Omit<AriaColorFieldProps, "children"> {
  label?: string;
  description?: string;
  placeholder?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export const ColorField = ({
  label,
  description,
  placeholder,
  errorMessage,
  className,
  ...props
}: ColorFieldProps) => (
  <AriaColorField
    {...props}
    className={composeRenderProps(className, (className) => field({ className }))}
  >
    {({ isInvalid }) => (
      <>
        {label && (
          <Label>
            {label}
            {props.isRequired && <RequiredMark />}
          </Label>
        )}
        <Input
          placeholder={placeholder}
          className={({ isFocusVisible }) => input({ isFocusVisible, isInvalid })}
        />
        {description && (
          <Text slot="description" className="text-sm text-muted-foreground">
            {description}
          </Text>
        )}
        <FieldError className="text-sm text-danger">{errorMessage}</FieldError>
      </>
    )}
  </AriaColorField>
);
