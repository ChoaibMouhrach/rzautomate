"use client";

import {
  Button,
  Group,
  Input,
  NumberField as AriaNumberField,
  composeRenderProps,
  type NumberFieldProps as AriaNumberFieldProps,
} from "react-aria-components";
import { Minus, Plus } from "lucide-react";
import { tv } from "../lib";
import { Description, FieldError, fieldStyles, Label, RequiredMark } from "./field";

const stepper =
  "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-0 hover:bg-foreground/8 pressed:bg-foreground/12 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default disabled:opacity-40";

const group = tv({
  base: "flex h-12 items-center rounded-2xl bg-field px-2 text-base transition-shadow hover:bg-field/70 focus-within:ring-2 focus-within:ring-primary",
  variants: {
    isInvalid: { true: "ring-2 ring-danger focus-within:ring-danger" },
    isDisabled: { true: "opacity-50" },
  },
});

export interface NumberFieldProps extends AriaNumberFieldProps {
  label?: string;
  description?: string;
  errorMessage?: string;
  prefix?: string;
  suffix?: string;
}

export const NumberField = ({ label, description, errorMessage, prefix, suffix, className, ...props }: NumberFieldProps) => (
  <AriaNumberField
    {...props}
    className={composeRenderProps(className, (className) => fieldStyles({ className }))}
  >
    {({ isInvalid, isDisabled }) => (
      <>
        {label && (
          <Label>
            {label}
            {props.isRequired && <RequiredMark />}
          </Label>
        )}
        <Group className={group({ isInvalid, isDisabled })}>
          <Button slot="decrement" className={stepper}>
            <Minus aria-hidden className="size-4" />
          </Button>
          {prefix && (
            <span aria-hidden className="mr-1 text-muted-foreground">
              {prefix}
            </span>
          )}
          <Input className="min-w-0 flex-1 bg-transparent px-2 text-center tabular-nums caret-primary outline-0" />
          {suffix && (
            <span aria-hidden className="ml-2 text-muted-foreground">
              {suffix}
            </span>
          )}
          <Button slot="increment" className={stepper}>
            <Plus aria-hidden className="size-4" />
          </Button>
        </Group>
        {description && <Description>{description}</Description>}
        <FieldError>{errorMessage}</FieldError>
      </>
    )}
  </AriaNumberField>
);
