"use client";

import {
  Link as AriaLink,
  composeRenderProps,
  type LinkProps as AriaLinkProps,
} from "react-aria-components";
import { button, type ButtonVariantProps } from "./button";
import { focusRing, tv } from "../lib";

export const link = tv({
  extend: focusRing,
  base: "cursor-pointer rounded-sm underline-offset-4 hover:underline disabled:cursor-default disabled:opacity-50",
  variants: {
    variant: {
      default: "text-primary",
      muted: "text-muted-foreground hover:text-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface LinkProps extends AriaLinkProps {
  variant?: "default" | "muted";
}

export const Link = ({ variant, className, ...props }: LinkProps) => (
  <AriaLink
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      link({ ...renderProps, variant, className }),
    )}
  />
);

export interface LinkButtonProps extends AriaLinkProps, ButtonVariantProps {}

export const LinkButton = ({
  variant,
  size,
  className,
  ...props
}: LinkButtonProps) => (
  <AriaLink
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      button({ ...renderProps, variant, size, className }),
    )}
  />
);
