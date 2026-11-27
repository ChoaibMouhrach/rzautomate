"use client";

import {
  Sheet as AriaSheet,
  SheetBackdrop,
  SheetContent,
  SheetOverlay,
  SheetTrigger,
  composeRenderProps,
  type SheetOverlayProps,
} from "react-aria-components";
import { tv } from "../lib";

export const sheet = tv({
  base: "bg-background text-foreground shadow-2xl outline-none",
  variants: {
    position: {
      right: "h-dvh w-[min(26rem,100vw)] rounded-l-3xl",
      left: "h-dvh w-[min(26rem,100vw)] rounded-r-3xl",
      bottom: "max-h-[85dvh] w-full rounded-t-3xl",
      top: "max-h-[85dvh] w-full rounded-b-3xl",
      center: "w-[min(28rem,100vw-2rem)] rounded-3xl",
    },
  },
  defaultVariants: { position: "right" },
});

export interface SheetProps extends Omit<SheetOverlayProps, "children"> {
  children: React.ReactNode;
  sheetClassName?: string;
}

export const Sheet = ({ children, className, sheetClassName, position = "right", ...props }: SheetProps) => {
  const resolved = position === "start" ? "left" : position === "end" ? "right" : position;
  return (
    <SheetOverlay position={position} className={className} {...props}>
      <SheetBackdrop className="bg-black/40 backdrop-blur-sm" />
      <AriaSheet
        className={composeRenderProps(sheetClassName, (className) =>
          sheet({ position: resolved, className }),
        )}
      >
        <SheetContent className="flex flex-col gap-4 overflow-y-auto p-6 outline-none">
          {children}
        </SheetContent>
      </AriaSheet>
    </SheetOverlay>
  );
};

export { SheetTrigger };
