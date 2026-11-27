"use client";

import {
  Token,
  TokenField as AriaTokenField,
  TokenInput,
  composeRenderProps,
  type TokenFieldProps as AriaTokenFieldProps,
} from "react-aria-components";
import { Description, Label } from "./field";

export { TokenFieldValue } from "react-aria-components";

export interface TokenFieldProps extends AriaTokenFieldProps {
  label?: string;
  description?: string;
}

export const TokenField = ({ label, description, className, ...props }: TokenFieldProps) => (
  <AriaTokenField
    {...props}
    className={composeRenderProps(className, (className) => `flex flex-col gap-1.5 data-[disabled]:opacity-50 ${className ?? ""}`)}
  >
    {label && <Label>{label}</Label>}
    <TokenInput
      className="min-h-24 rounded-2xl bg-field px-4 py-3 text-base leading-8 caret-primary outline-0 transition-shadow hover:bg-field/70 focus:ring-2 focus:ring-primary"
    >
      {(segment) => (
        <Token className="mx-0.5 rounded-full bg-primary/15 px-2.5 py-0.5 text-sm font-medium text-primary selected:bg-primary selected:text-primary-foreground">
          {segment.text}
        </Token>
      )}
    </TokenInput>
    {description && <Description>{description}</Description>}
  </AriaTokenField>
);
