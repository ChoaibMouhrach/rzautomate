"use client";

import type { ReactNode } from "react";
import {
  Tooltip as AriaTooltip,
  TooltipTrigger,
  composeRenderProps,
  type TooltipProps as AriaTooltipProps,
} from "react-aria-components";
import { tv } from "../lib";

export const tooltip = tv({
  base: "z-50 rounded-2xl bg-background px-3.5 py-2 text-sm font-medium text-foreground shadow-xl transition-[opacity,translate,scale] duration-150 ease-out entering:translate-y-1 entering:scale-95 entering:opacity-0 exiting:translate-y-1 exiting:scale-95 exiting:opacity-0 motion-reduce:transition-none",
});

export interface TooltipProps extends Omit<AriaTooltipProps, "children"> {
  content: ReactNode;
  children: ReactNode;
  delay?: number;
  closeDelay?: number;
}

export const Tooltip = ({
  content,
  children,
  delay = 300,
  closeDelay = 0,
  isOpen,
  defaultOpen,
  onOpenChange,
  className,
  ...props
}: TooltipProps) => (
  <TooltipTrigger
    delay={delay}
    closeDelay={closeDelay}
    isOpen={isOpen}
    defaultOpen={defaultOpen}
    onOpenChange={onOpenChange}
  >
    {children}
    <AriaTooltip
      offset={8}
      {...props}
      className={composeRenderProps(className, (className) =>
        tooltip({ className }),
      )}
    >
      {content}
    </AriaTooltip>
  </TooltipTrigger>
);
