"use client";

import {
  ColorWheel as AriaColorWheel,
  ColorWheelTrack,
  composeRenderProps,
  type ColorWheelProps as AriaColorWheelProps,
} from "react-aria-components";
import { tv } from "../lib";
import { ColorThumb } from "./color-thumb";

const wheel = tv({
  base: "shrink-0",
  variants: { isDisabled: { true: "opacity-50 grayscale" } },
});

export interface ColorWheelProps
  extends Omit<AriaColorWheelProps, "children" | "outerRadius" | "innerRadius"> {
  size?: number;
  thickness?: number;
}

export const ColorWheel = ({
  size = 192,
  thickness = 28,
  className,
  ...props
}: ColorWheelProps) => (
  <AriaColorWheel
    {...props}
    outerRadius={size / 2}
    innerRadius={size / 2 - thickness}
    className={composeRenderProps(className, (className, renderProps) =>
      wheel({ ...renderProps, className }),
    )}
  >
    <ColorWheelTrack />
    <ColorThumb />
  </AriaColorWheel>
);
