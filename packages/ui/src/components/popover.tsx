"use client";

import {
  OverlayArrow,
  Popover as AriaPopover,
  composeRenderProps,
  type PopoverProps as AriaPopoverProps,
} from "react-aria-components";
import { tv } from "../lib";

export const popover = tv({
  base: "group z-50 min-w-48 rounded-2xl bg-background p-4 text-foreground shadow-xl outline-none transition-[opacity,scale] duration-150 ease-out entering:scale-95 entering:opacity-0 exiting:scale-95 exiting:opacity-0 motion-reduce:transition-none",
});

export interface PopoverProps extends Omit<AriaPopoverProps, "children"> {
  children: React.ReactNode;
  showArrow?: boolean;
}

export const Popover = ({ className, children, showArrow, offset = 8, ...props }: PopoverProps) => (
  <AriaPopover
    offset={offset}
    {...props}
    className={composeRenderProps(className, (className) =>
      popover({ className }),
    )}
  >
    {showArrow && (
      <OverlayArrow>
        <svg
          width={12}
          height={12}
          viewBox="0 0 12 12"
          className="block fill-background group-placement-bottom:rotate-180 group-placement-left:-rotate-90 group-placement-right:rotate-90"
        >
          <path d="M0 0 L6 6 L12 0" />
        </svg>
      </OverlayArrow>
    )}
    {children}
  </AriaPopover>
);
