"use client";

import {
  ColorThumb as AriaColorThumb,
  composeRenderProps,
  type ColorThumbProps as AriaColorThumbProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const thumb = tv({
  extend: focusRing,
  base: "size-6 rounded-full ring-4 ring-background shadow-md",
  variants: {
    isDragging: { true: "size-7" },
    isDisabled: { true: "bg-muted-foreground" },
  },
});

export type ColorThumbProps = AriaColorThumbProps;

export const ColorThumb = ({ className, style, ...props }: ColorThumbProps) => (
  <AriaColorThumb
    {...props}
    style={style}
    className={composeRenderProps(className, (className, renderProps) =>
      thumb({ ...renderProps, className }),
    )}
  />
);
