"use client";

import {
  Button,
  ColorPicker as AriaColorPicker,
  Dialog,
  DialogTrigger,
  Popover,
  type ColorPickerProps as AriaColorPickerProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { ColorArea } from "./color-area";
import { ColorField } from "./color-field";
import { ColorSlider } from "./color-slider";
import { ColorSwatch } from "./color-swatch";

const trigger = tv({
  extend: focusRing,
  base: "flex h-12 cursor-pointer items-center gap-3 rounded-2xl bg-field px-3 pr-4 text-sm font-medium text-foreground transition-transform pressed:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
});

export interface ColorPickerProps extends Omit<AriaColorPickerProps, "children"> {
  label?: string;
}

export const ColorPicker = ({ label, ...props }: ColorPickerProps) => (
  <AriaColorPicker {...props}>
    <DialogTrigger>
      <Button className={({ isFocusVisible }) => trigger({ isFocusVisible })}>
        <ColorSwatch className="size-7 rounded-lg" />
        {label && <span>{label}</span>}
      </Button>
      <Popover
        placement="bottom start"
        className="rounded-2xl bg-background p-4 text-foreground shadow-xl"
      >
        <Dialog className="flex w-56 flex-col gap-4 outline-none" aria-label={label ?? "Pick a colour"}>
          <ColorArea colorSpace="hsb" xChannel="saturation" yChannel="brightness" className="size-56" />
          <ColorSlider colorSpace="hsb" channel="hue" />
          <ColorField label="Hex" />
        </Dialog>
      </Popover>
    </DialogTrigger>
  </AriaColorPicker>
);
