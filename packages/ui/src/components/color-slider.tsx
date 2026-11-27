"use client";

import {
  ColorSlider as AriaColorSlider,
  Label,
  SliderOutput,
  SliderTrack,
  composeRenderProps,
  type ColorSliderProps as AriaColorSliderProps,
} from "react-aria-components";
import { tv } from "../lib";
import { ColorThumb } from "./color-thumb";

const slider = tv({
  base: "flex w-full flex-col gap-2",
  variants: { isDisabled: { true: "opacity-50" } },
});

export interface ColorSliderProps extends Omit<AriaColorSliderProps, "children"> {
  label?: string;
}

export const ColorSlider = ({ label, className, ...props }: ColorSliderProps) => (
  <AriaColorSlider
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      slider({ ...renderProps, className }),
    )}
  >
    <div className="flex items-baseline justify-between gap-4">
      {label ? <Label className="text-sm font-medium">{label}</Label> : <span />}
      <SliderOutput className="text-sm font-medium tabular-nums text-muted-foreground" />
    </div>
    <SliderTrack
      className="h-8 w-full rounded-full"
      style={({ defaultStyle }) => defaultStyle}
    >
      <ColorThumb className="top-1/2" />
    </SliderTrack>
  </AriaColorSlider>
);
