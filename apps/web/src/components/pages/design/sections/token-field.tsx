import { TokenField, TokenFieldValue } from "@rzautomate/ui/token-field";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "token-field",
  title: "Token field",
  group: "Forms",
  description: "Free text with inline tokens, useful for workflow prompts and mentions.",
};

const prompt = new TokenFieldValue([
  { type: "text", text: "When a new lead arrives from " },
  { type: "token", text: "HubSpot", value: "hubspot" },
  { type: "text", text: " enrich it with " },
  { type: "token", text: "Apollo", value: "apollo" },
  { type: "text", text: " and notify " },
  { type: "token", text: "#sales-leads", value: "slack" },
  { type: "text", text: " in Slack." },
]);

const Demo = () => (
  <div className="grid max-w-3xl gap-6">
    <TokenField label="Workflow description" description="Tokens are applications connected to your workspace." defaultValue={prompt} />
    <TokenField label="Workflow description" defaultValue={prompt} isDisabled />
  </div>
);

export default Demo;
