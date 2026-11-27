"use client";

import { DropZone as AriaDropZone, composeRenderProps, type DropZoneProps } from "react-aria-components";
import { focusRing, tv } from "../lib";

const zone = tv({
  extend: focusRing,
  base: "flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-foreground/20 bg-field p-8 text-center text-sm transition-colors hover:border-primary/60 hover:bg-primary/5",
  variants: {
    isDropTarget: { true: "border-primary bg-primary/10" },
    isDisabled: { true: "opacity-50 hover:border-foreground/20 hover:bg-field" },
  },
});

export const DropZone = ({ className, ...props }: DropZoneProps) => (
  <AriaDropZone
    {...props}
    className={composeRenderProps(className, (className, renderProps) => zone({ ...renderProps, className }))}
  />
);
