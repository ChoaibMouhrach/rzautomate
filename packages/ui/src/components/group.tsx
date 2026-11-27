"use client";

import {
  Group as AriaGroup,
  composeRenderProps,
  type GroupProps,
} from "react-aria-components";
import { tv } from "../lib";

const group = tv({
  base: "flex items-center gap-2 rounded-full bg-field px-4 py-2 outline-0 transition-shadow hover:bg-field/70 disabled:opacity-50",
  variants: {
    isFocusWithin: { true: "ring-2 ring-primary" },
    isInvalid: { true: "ring-2 ring-danger" },
  },
});

export const Group = ({ className, ...props }: GroupProps) => (
  <AriaGroup
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      group({ ...renderProps, className }),
    )}
  />
);
