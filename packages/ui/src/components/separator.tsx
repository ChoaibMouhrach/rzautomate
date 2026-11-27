"use client";

import { Separator as AriaSeparator, type SeparatorProps } from "react-aria-components";
import { tv } from "../lib";

const separator = tv({
  base: "shrink-0 bg-foreground/10",
  variants: {
    orientation: {
      horizontal: "h-px w-full",
      vertical: "w-px self-stretch",
    },
  },
  defaultVariants: { orientation: "horizontal" },
});

export const Separator = ({ className, orientation, ...props }: SeparatorProps) => (
  <AriaSeparator
    {...props}
    orientation={orientation}
    className={separator({ orientation, className })}
  />
);
