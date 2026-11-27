"use client";

import { FieldError as AriaFieldError, Label as AriaLabel, Text, composeRenderProps, type FieldErrorProps, type LabelProps, type TextProps } from "react-aria-components";
import { tv } from "../lib";

export const fieldStyles = tv({ base: "flex flex-col gap-1.5" });

export const inputStyles = tv({
  base: "rounded-2xl bg-field px-4 text-base text-foreground caret-primary outline-0 transition-shadow placeholder:text-muted-foreground hover:bg-field/70 focus:ring-2 focus:ring-primary disabled:opacity-50",
  variants: {
    isInvalid: { true: "ring-2 ring-danger focus:ring-danger" },
  },
});

export const Label = ({ className, ...props }: LabelProps) => <AriaLabel {...props} className={`text-sm font-medium ${className ?? ""}`} />;

export const Description = ({ className, ...props }: Omit<TextProps, "slot">) => <Text {...props} slot="description" className={`text-sm text-muted-foreground ${className ?? ""}`} />;

export const FieldError = ({ className, ...props }: FieldErrorProps) => (
  <AriaFieldError
    {...props}
    className={composeRenderProps(className, (className) => `text-sm text-danger ${className ?? ""}`)}
  />
);

export const RequiredMark = () => (
  <span aria-hidden className="ml-0.5 text-primary">
    *
  </span>
);
