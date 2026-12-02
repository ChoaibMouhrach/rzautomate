import { NumberField } from "@rizonllc/rzds/number-field";
import { Slider } from "@rizonllc/rzds/slider";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "number-slider",
  title: "Number field and slider",
  group: "Forms",
  description: "Numeric entry with prefix and suffix, and a slider for ranges like budget and volume.",
};

const usd = (value: number) => `$${value.toLocaleString("en-US")}`;

const Demo = () => (
  <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
    <NumberField label="Monthly invoice volume" defaultValue={400} minValue={0} suffix="invoices" description="Roughly how many documents you process." />
    <NumberField label="Monthly budget" defaultValue={2400} minValue={0} step={100} prefix="$" formatOptions={{ useGrouping: true }} />
    <NumberField label="Team size" defaultValue={-3} minValue={1} isInvalid errorMessage="Team size must be at least 1." />
    <NumberField label="Contract term" defaultValue={12} suffix="months" isDisabled />
    <Slider label="Project budget" defaultValue={12000} minValue={2000} maxValue={30000} step={500} formatValue={usd} description="Typical builds land between $4,500 and $18,000." />
    <Slider label="Hours saved per week" defaultValue={18} minValue={0} maxValue={60} formatValue={(value) => `${value} hrs`} isDisabled />
  </div>
);

export default Demo;
