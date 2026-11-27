"use client";

import {
  ToggleButton as AriaToggleButton,
  ToggleButtonGroup as AriaToggleButtonGroup,
  composeRenderProps,
  type ToggleButtonGroupProps as AriaToggleButtonGroupProps,
  type ToggleButtonProps as AriaToggleButtonProps,
} from "react-aria-components";
import { focusRing, tv, type VariantProps } from "../lib";

export const toggleButton = tv({
  extend: focusRing,
  base: "inline-flex cursor-pointer items-center justify-center gap-2 font-medium transition-colors disabled:cursor-default disabled:opacity-50",
  variants: {
    variant: {
      default:
        "rounded-full hover:bg-foreground/8 pressed:bg-foreground/12 selected:bg-primary selected:text-primary-foreground",
      outline:
        "rounded-full bg-field hover:bg-foreground/8 pressed:bg-foreground/12 selected:bg-foreground selected:text-background",
    },
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
      icon: "size-10",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
});

export type ToggleButtonVariantProps = VariantProps<typeof toggleButton>;

export interface ToggleButtonProps
  extends AriaToggleButtonProps,
    ToggleButtonVariantProps {}

export const ToggleButton = ({
  variant,
  size,
  className,
  ...props
}: ToggleButtonProps) => (
  <AriaToggleButton
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      toggleButton({ ...renderProps, variant, size, className }),
    )}
  />
);

const toggleButtonGroup = tv({
  base: "inline-flex gap-1 rounded-full bg-field p-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:rounded-2xl",
});

export const ToggleButtonGroup = ({
  className,
  ...props
}: AriaToggleButtonGroupProps) => (
  <AriaToggleButtonGroup
    {...props}
    className={composeRenderProps(className, (className) =>
      toggleButtonGroup({ className }),
    )}
  />
);
