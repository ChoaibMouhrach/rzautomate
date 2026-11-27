import { Autocomplete } from "@rzautomate/ui/autocomplete";
import { ListBox, ListBoxItem } from "@rzautomate/ui/list-box";
import { Menu, MenuItem, MenuSection } from "@rzautomate/ui/menu";
import { FileText, Inbox, Mail, Receipt, Users, Workflow } from "lucide-react";
import { useState } from "react";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "autocomplete",
  title: "Autocomplete",
  group: "Collections",
  description: "A search field that filters an inline menu or list as you type, like a command palette.",
};

const workflows = [
  { id: "lead-intake", name: "Lead intake and enrichment", detail: "Runs every 15 minutes" },
  { id: "invoice-match", name: "Invoice matching", detail: "Runs on every new email" },
  { id: "contract-review", name: "Contract review summary", detail: "Triggered by Drive upload" },
  { id: "support-triage", name: "Support ticket triage", detail: "Runs in real time" },
  { id: "weekly-report", name: "Weekly client report", detail: "Fridays at 9:00" },
];

const Demo = () => {
  const [query, setQuery] = useState("");

  return (
    <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
      <Autocomplete label="Search actions" placeholder="Search actions">
        <Menu inline aria-label="Actions" renderEmptyState={() => <div className="px-3 py-3 text-sm text-muted-foreground">No actions found</div>}>
          <MenuSection title="Create">
            <MenuItem icon={<Users />} shortcut="N">New client</MenuItem>
            <MenuItem icon={<Receipt />}>New invoice</MenuItem>
            <MenuItem icon={<Workflow />}>New workflow</MenuItem>
          </MenuSection>
          <MenuSection title="Go to">
            <MenuItem icon={<Inbox />}>Inbox</MenuItem>
            <MenuItem icon={<Mail />}>Email templates</MenuItem>
            <MenuItem icon={<FileText />}>Documents</MenuItem>
          </MenuSection>
        </Menu>
      </Autocomplete>

      <Autocomplete
        label="Search workflows"
        placeholder="Search workflows"
        inputValue={query}
        onInputChange={setQuery}
      >
        <ListBox
          aria-label="Workflows"
          selectionMode="single"
          renderEmptyState={() => (
            <div className="px-3 py-3 text-sm text-muted-foreground">
              No workflow matches &ldquo;{query}&rdquo;
            </div>
          )}
        >
          {workflows.map((workflow) => (
            <ListBoxItem key={workflow.id} id={workflow.id} description={workflow.detail}>
              {workflow.name}
            </ListBoxItem>
          ))}
        </ListBox>
      </Autocomplete>
    </div>
  );
};

export default Demo;
