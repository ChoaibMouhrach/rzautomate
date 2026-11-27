"use client";

import {
  Toolbar as AriaToolbar,
  composeRenderProps,
  type ToolbarProps,
} from "react-aria-components";
import { tv } from "../lib";

const toolbar = tv({
  base: "flex items-center gap-1 rounded-full bg-field p-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:rounded-2xl",
});

export const Toolbar = ({ className, ...props }: ToolbarProps) => (
  <AriaToolbar
    {...props}
    className={composeRenderProps(className, (className) =>
      toolbar({ className }),
    )}
  />
);
