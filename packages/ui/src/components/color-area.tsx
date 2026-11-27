"use client";

import {
  ColorArea as AriaColorArea,
  composeRenderProps,
  type ColorAreaProps as AriaColorAreaProps,
} from "react-aria-components";
import { tv } from "../lib";
import { ColorThumb } from "./color-thumb";

const area = tv({
  base: "size-48 shrink-0 rounded-2xl",
  variants: {
    isDisabled: { true: "opacity-50 grayscale" },
  },
});

export type ColorAreaProps = Omit<AriaColorAreaProps, "children">;

export const ColorArea = ({ className, style, ...props }: ColorAreaProps) => (
  <AriaColorArea
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      area({ ...renderProps, className }),
    )}
    style={style}
  >
    <ColorThumb />
  </AriaColorArea>
);
