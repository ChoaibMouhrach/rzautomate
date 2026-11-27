import { Disclosure, DisclosureGroup } from "@rzautomate/ui/disclosure";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "disclosure",
  title: "Disclosure",
  group: "Navigation and data",
  description: "Expandable FAQ panels, standalone or grouped so one opens at a time.",
};

const Demo = () => (
  <div className="flex flex-col gap-8">
    <Disclosure title="How long does a first automation take?" defaultExpanded>
      Most lead generation and document processing workflows go live within two to three weeks of the discovery call.
    </Disclosure>
    <DisclosureGroup defaultExpandedKeys={["pricing"]}>
      <Disclosure id="pricing" title="How is pricing structured?">
        A fixed build fee per workflow, then a monthly retainer for monitoring, fixes and small changes.
      </Disclosure>
      <Disclosure id="ownership" title="Who owns the automations?">
        You do. Every workflow, prompt and credential is handed over in your own accounts.
      </Disclosure>
      <Disclosure id="support" title="What happens when a workflow breaks?">
        We are alerted automatically and fix most issues within one business day.
      </Disclosure>
      <Disclosure id="legacy" title="Do you support legacy ERP exports?" isDisabled>
        Available on request.
      </Disclosure>
    </DisclosureGroup>
  </div>
);

export default Demo;
