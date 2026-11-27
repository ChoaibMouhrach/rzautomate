import { VirtualListBox, VirtualListBoxItem } from "@rzautomate/ui/virtualizer";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "virtualizer",
  title: "Virtualizer",
  group: "Navigation and data",
  description: "Renders only the visible rows of a 5,000-lead CRM list.",
};

const firstNames = ["Amelia", "Noah", "Sofia", "Liam", "Isabella", "Lucas", "Mia", "Ethan", "Chloe", "Oliver", "Hannah", "Mateo"];
const lastNames = ["Carter", "Nguyen", "Rossi", "Becker", "Okafor", "Lindqvist", "Moreau", "Patel", "Hughes", "Silva", "Kowalski", "Haddad"];
const companies = ["Northwind Logistics", "Kestrel Solar", "Brightwell Accounting", "Atlas Freight", "Harbor & Pine Dental", "Maple & Co. Realty", "Fernhill Software", "Ardent Health"];
const stages = ["New", "Contacted", "Qualified", "Proposal", "Won"];

const leads = Array.from({ length: 5000 }, (_, index) => {
  const first = firstNames[index % firstNames.length];
  const last = lastNames[(index * 7) % lastNames.length];
  const company = companies[(index * 3) % companies.length];
  return {
    id: String(index + 1),
    name: first + " " + last,
    email: (first + "." + last).toLowerCase() + (index + 1) + "@" + company.toLowerCase().replace(/[^a-z]/g, "") + ".com",
    company,
    stage: stages[(index * 5) % stages.length],
  };
});

const Demo = () => (
  <VirtualListBox aria-label="CRM leads" items={leads} selectionMode="multiple" height={384}>
    {(lead) => (
      <VirtualListBoxItem id={lead.id} textValue={lead.name}>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate font-medium">{lead.name}</span>
          <span className="truncate text-xs text-muted-foreground">{lead.email}</span>
        </div>
        <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">{lead.company}</span>
        <span className="shrink-0 rounded-full bg-background px-2.5 py-1 text-xs">{lead.stage}</span>
      </VirtualListBoxItem>
    )}
  </VirtualListBox>
);

export default Demo;
