"use client";

import {
  Input,
  TextArea,
  TextField as AriaTextField,
  composeRenderProps,
  type TextFieldProps as AriaTextFieldProps,
  type ValidationResult,
} from "react-aria-components";
import { tv } from "../lib";
import { Description, FieldError, fieldStyles, inputStyles, Label, RequiredMark } from "./field";

const input = tv({
  extend: inputStyles,
  variants: {
    multiline: { false: "h-12", true: "min-h-32 resize-y py-3" },
  },
  defaultVariants: { multiline: false },
});

export interface TextFieldProps extends AriaTextFieldProps {
  label?: string;
  description?: string;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export const TextField = ({ label, description, placeholder, multiline, rows, errorMessage, className, ...props }: TextFieldProps) => (
  <AriaTextField
    {...props}
    className={composeRenderProps(className, (className) => fieldStyles({ className }))}
  >
    {({ isInvalid }) => (
      <>
        {label && (
          <Label>
            {label}
            {props.isRequired && <RequiredMark />}
          </Label>
        )}
        {multiline ? (
          <TextArea placeholder={placeholder} rows={rows} className={input({ isInvalid, multiline })} />
        ) : (
          <Input placeholder={placeholder} className={input({ isInvalid })} />
        )}
        {description && <Description>{description}</Description>}
        <FieldError>{errorMessage}</FieldError>
      </>
    )}
  </AriaTextField>
);
