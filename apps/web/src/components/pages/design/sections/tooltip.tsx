import { Button } from "@rizonllc/rzds/button";
import { Tooltip } from "@rizonllc/rzds/tooltip";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "tooltip",
  title: "Tooltip",
  group: "Overlays",
  description: "Short hover and focus hints for icon buttons and truncated labels.",
};


const Demo = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Tooltip content="Re-run last sync with HubSpot">
      <Button variant="secondary">Re-sync CRM</Button>
    </Tooltip>
    <Tooltip content="Export 48 invoices as CSV" placement="bottom">
      <Button variant="secondary">Export</Button>
    </Tooltip>
    <Tooltip content="Available on the Growth plan, 1,490 EUR per month" placement="right">
      <Button variant="secondary" isDisabled>Custom agents</Button>
    </Tooltip>
  </div>
);

export default Demo;
