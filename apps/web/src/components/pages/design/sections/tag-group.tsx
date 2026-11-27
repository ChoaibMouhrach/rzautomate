import { Tag, TagGroup } from "@rzautomate/ui/tag-group";
import { useListData } from "react-aria-components";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "tag-group",
  title: "TagGroup",
  group: "Collections",
  description: "Labels that can be selected or removed, with an empty state.",
};

const initialIntegrations = [
  { id: "gmail", name: "Gmail" },
  { id: "slack", name: "Slack" },
  { id: "hubspot", name: "HubSpot" },
  { id: "quickbooks", name: "QuickBooks" },
  { id: "airtable", name: "Airtable" },
];

const Demo = () => {
  const list = useListData({ initialItems: initialIntegrations });

  return (
    <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
      <TagGroup
        label="Connected integrations"
        description="Remove an integration to stop syncing it."
        items={list.items}
        onRemove={(keys) => list.remove(...keys)}
        renderEmptyState={() => <span className="text-sm text-muted-foreground">No integrations connected</span>}
      >
        {(item) => <Tag id={item.id}>{item.name}</Tag>}
      </TagGroup>

      <TagGroup label="Industries served" selectionMode="multiple" defaultSelectedKeys={["legal", "dental"]}>
        <Tag id="legal">Legal</Tag>
        <Tag id="dental">Dental</Tag>
        <Tag id="logistics">Logistics</Tag>
        <Tag id="insurance">Insurance</Tag>
        <Tag id="property" isDisabled>Property management</Tag>
      </TagGroup>

      <TagGroup label="Lead status" selectionMode="single" defaultSelectedKeys={["hot"]}>
        <Tag id="hot">Hot</Tag>
        <Tag id="warm">Warm</Tag>
        <Tag id="cold">Cold</Tag>
      </TagGroup>

      <TagGroup label="Workflow labels" errorMessage="Add at least one label.">
        <Tag id="invoices">Invoices</Tag>
        <Tag id="onboarding">Onboarding</Tag>
      </TagGroup>
    </div>
  );
};

export default Demo;
