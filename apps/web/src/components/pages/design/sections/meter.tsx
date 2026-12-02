import { Meter } from "@rizonllc/rzds/meter";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "meter",
  title: "Meter",
  group: "Navigation and data",
  description: "A gauge for a known quantity within a range, such as plan usage.",
};

const Demo = () => (
  <div className="flex max-w-md flex-col gap-6">
    <Meter label="Workflow runs this month" value={4120} maxValue={10000} valueLabel="4,120 of 10,000 runs" />
    <Meter label="Documents processed" value={870} maxValue={1000} tone="warning" valueLabel="870 of 1,000 documents" />
    <Meter label="API budget used" value={98} tone="danger" formatOptions={{ style: "percent", maximumFractionDigits: 0 }} minValue={0} maxValue={100} valueLabel="98%" />
    <Meter label="Uptime (30 days)" value={99.9} tone="success" valueLabel="99.9%" />
  </div>
);

export default Demo;
