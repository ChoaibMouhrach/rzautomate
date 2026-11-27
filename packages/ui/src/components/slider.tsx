"use client";

import {
  Slider as AriaSlider,
  SliderOutput,
  SliderThumb,
  SliderTrack,
  composeRenderProps,
  type SliderProps as AriaSliderProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { Label } from "./field";

const thumb = tv({
  extend: focusRing,
  base: "size-6 cursor-grab rounded-full bg-primary shadow-md ring-4 ring-background",
  variants: {
    isDragging: { true: "cursor-grabbing" },
    isDisabled: { true: "cursor-default" },
    vertical: { true: "left-1/2", false: "top-1/2" },
  },
});

export interface SliderProps extends Omit<AriaSliderProps<number>, "children"> {
  label?: string;
  description?: string;
  name?: string;
  formatValue?: (value: number) => string;
}

export const Slider = ({ label, description, name, formatValue = String, className, ...props }: SliderProps) => (
  <AriaSlider
    {...props}
    className={composeRenderProps(className, (className) => `flex flex-col gap-2 data-[disabled]:opacity-50 ${className ?? ""}`)}
  >
    <div className="flex items-baseline justify-between gap-4">
      {label && <Label>{label}</Label>}
      <SliderOutput className="text-sm font-medium tabular-nums">
        {({ state }) => formatValue(state.getThumbValue(0))}
      </SliderOutput>
    </div>
    <SliderTrack className="relative h-8 w-full data-[orientation=vertical]:h-48 data-[orientation=vertical]:w-8">
      {({ state, orientation }) => {
        const vertical = orientation === "vertical";
        const percent = state.getThumbPercent(0) * 100;
        return (
          <>
            <span
              className={
                vertical
                  ? "absolute left-1/2 h-full w-2 -translate-x-1/2 rounded-full bg-field"
                  : "absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-field"
              }
            />
            <span
              className={
                vertical
                  ? "absolute bottom-0 left-1/2 w-2 -translate-x-1/2 rounded-full bg-primary"
                  : "absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-primary"
              }
              style={vertical ? { height: `${percent}%` } : { width: `${percent}%` }}
            />
            <SliderThumb
              name={name}
              className={({ isDragging, isFocusVisible, isDisabled }) =>
                thumb({ isDragging, isFocusVisible, isDisabled, vertical })
              }
            />
          </>
        );
      }}
    </SliderTrack>
    {description && <p className="text-sm text-muted-foreground">{description}</p>}
  </AriaSlider>
);
