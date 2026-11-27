"use client";

import {
  ColorSwatchPicker as AriaColorSwatchPicker,
  ColorSwatchPickerItem as AriaColorSwatchPickerItem,
  ColorSwatch,
  composeRenderProps,
  type ColorSwatchPickerItemProps as AriaColorSwatchPickerItemProps,
  type ColorSwatchPickerProps as AriaColorSwatchPickerProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const picker = tv({ base: "flex flex-wrap gap-2" });

const item = tv({
  extend: focusRing,
  base: "relative size-10 cursor-pointer rounded-xl transition-transform pressed:scale-95 disabled:cursor-not-allowed disabled:opacity-50",
  variants: {
    isSelected: {
      true: "outline-2 outline-offset-2 outline-foreground",
    },
  },
});

export type ColorSwatchPickerProps = AriaColorSwatchPickerProps;

export const ColorSwatchPicker = ({
  className,
  ...props
}: ColorSwatchPickerProps) => (
  <AriaColorSwatchPicker
    {...props}
    className={composeRenderProps(className, (className) => picker({ className }))}
  />
);

export type ColorSwatchPickerItemProps = AriaColorSwatchPickerItemProps;

export const ColorSwatchPickerItem = ({
  className,
  ...props
}: ColorSwatchPickerItemProps) => (
  <AriaColorSwatchPickerItem
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      item({ ...renderProps, className }),
    )}
  >
    <ColorSwatch className="size-full" />
  </AriaColorSwatchPickerItem>
);
