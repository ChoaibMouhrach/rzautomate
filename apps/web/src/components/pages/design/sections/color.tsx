import { useState } from "react";
import { parseColor, type Color } from "react-aria-components";
import { ColorArea } from "@rizonllc/rzds/color-area";
import { ColorField } from "@rizonllc/rzds/color-field";
import { ColorPicker } from "@rizonllc/rzds/color-picker";
import { ColorSlider } from "@rizonllc/rzds/color-slider";
import { ColorSwatch } from "@rizonllc/rzds/color-swatch";
import {
  ColorSwatchPicker,
  ColorSwatchPickerItem,
} from "@rizonllc/rzds/color-swatch-picker";
import { ColorWheel } from "@rizonllc/rzds/color-wheel";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "color",
  title: "Color",
  group: "Color",
  description:
    "Color area, slider, wheel, field, swatches and a picker, used to theme a client's branded automation dashboard.",
};

const palette = [
  { name: "Signal red", value: "#ff4133" },
  { name: "Ink", value: "#0e0f12" },
  { name: "Paper", value: "#fafaf7" },
  { name: "Tint", value: "#f1f0ea" },
  { name: "Ocean", value: "#2563eb" },
  { name: "Forest", value: "#16a34a" },
  { name: "Amber", value: "#f59e0b" },
];

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-4 rounded-2xl bg-muted p-6">
    <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
    {children}
  </div>
);

const Demo = () => {
  const [brand, setBrand] = useState<Color>(parseColor("#ff4133"));
  const [hsb, setHsb] = useState<Color>(parseColor("hsb(5, 80%, 100%)"));
  const [swatch, setSwatch] = useState<Color>(parseColor("#ff4133"));
  const [hex, setHex] = useState<Color | null>(parseColor("#2563eb"));

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Block title="Client brand theme">
        <div className="flex items-center gap-4">
          <ColorPicker value={brand} onChange={setBrand} label="Primary colour" />
          <span className="text-sm text-muted-foreground">
            Northwind Logistics portal: {brand.toString("hex")}
          </span>
        </div>
        <ColorPicker defaultValue="#0e0f12" label="Ink colour" />
      </Block>

      <Block title="Color area and hue slider">
        <div className="flex flex-wrap items-start gap-6">
          <ColorArea
            colorSpace="hsb"
            xChannel="saturation"
            yChannel="brightness"
            value={hsb}
            onChange={setHsb}
          />
          <div className="flex min-w-48 flex-1 flex-col gap-4">
            <ColorSlider colorSpace="hsb" channel="hue" label="Hue" value={hsb} onChange={setHsb} />
            <ColorSlider colorSpace="hsb" channel="alpha" label="Opacity" value={hsb} onChange={setHsb} />
            <ColorSwatch color={hsb} className="h-12 w-full" />
          </div>
        </div>
      </Block>

      <Block title="Color wheel">
        <div className="flex flex-wrap items-center gap-6">
          <ColorWheel defaultValue="hsl(5, 100%, 60%)" />
          <ColorWheel defaultValue="hsl(220, 80%, 50%)" size={120} thickness={20} isDisabled />
        </div>
      </Block>

      <Block title="Color field">
        <ColorField
          label="Accent colour"
          description="Used for buttons and links in the Halvorsen Dental lead-capture widget."
          value={hex}
          onChange={setHex}
        />
        <ColorField label="Disabled" defaultValue="#16a34a" isDisabled />
        <ColorField
          label="Invoice highlight"
          defaultValue="#ff4133"
          errorMessage="Enter a valid hex code, for example #ff4133."
          isInvalid
        />
      </Block>

      <Block title="Brand palette">
        <ColorSwatchPicker value={swatch} onChange={setSwatch} aria-label="Brand palette">
          {palette.map((color) => (
            <ColorSwatchPickerItem key={color.value} color={color.value} aria-label={color.name} />
          ))}
        </ColorSwatchPicker>
        <p className="text-sm text-muted-foreground">
          Selected: {palette.find((c) => c.value === swatch.toString("hex"))?.name}
        </p>
      </Block>

      <Block title="Color swatch">
        <div className="flex flex-wrap items-center gap-3">
          {palette.map((color) => (
            <ColorSwatch key={color.value} color={color.value} aria-label={color.name} />
          ))}
        </div>
      </Block>
    </div>
  );
};

export default Demo;
