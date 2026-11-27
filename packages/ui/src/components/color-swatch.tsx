"use client";

import {
  ColorSwatch as AriaColorSwatch,
  composeRenderProps,
  type ColorSwatchProps as AriaColorSwatchProps,
} from "react-aria-components";
import { tv } from "../lib";

const swatch = tv({
  base: "size-10 shrink-0 rounded-xl shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.15)]",
});

export type ColorSwatchProps = AriaColorSwatchProps;

export const ColorSwatch = ({ className, style, ...props }: ColorSwatchProps) => (
  <AriaColorSwatch
    {...props}
    className={composeRenderProps(className, (className) => swatch({ className }))}
    style={({ defaultStyle }) => ({
      ...defaultStyle,
      ...(typeof style === "function" ? undefined : style),
    })}
  />
);
