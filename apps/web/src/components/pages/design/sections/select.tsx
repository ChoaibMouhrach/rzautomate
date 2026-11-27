import { useState } from "react";
import type { Key } from "react-aria-components";
import { Select, SelectItem, SelectSection } from "@rzautomate/ui/select";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "select",
  title: "Select",
  group: "Collections",
  description: "A dropdown for choosing one option from a list, with descriptions, sections and validation.",
};

const stages = [
  { id: "new", name: "New lead", description: "Came in from the website form" },
  { id: "qualified", name: "Qualified", description: "Budget and timeline confirmed" },
  { id: "proposal", name: "Proposal sent", description: "Waiting on client review" },
  { id: "won", name: "Closed won", description: "Contract signed" },
];

const Demo = () => {
  const [stage, setStage] = useState<Key | null>("qualified");

  return (
    <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
      <Select
        label="Pipeline stage"
        description="Moves the deal to a new column in the CRM."
        items={stages}
        value={stage}
        onChange={setStage}
      >
        {(item) => (
          <SelectItem id={item.id} description={item.description}>
            {item.name}
          </SelectItem>
        )}
      </Select>

      <Select label="Service" placeholder="Choose a service" isRequired>
        <SelectSection title="Automation">
          <SelectItem id="lead-gen">Lead generation</SelectItem>
          <SelectItem id="doc-processing">Document processing</SelectItem>
          <SelectItem id="invoice-matching">Invoice matching</SelectItem>
        </SelectSection>
        <SelectSection title="Support">
          <SelectItem id="retainer">Monthly retainer</SelectItem>
          <SelectItem id="audit">Workflow audit</SelectItem>
        </SelectSection>
      </Select>

      <Select
        label="Billing plan"
        placeholder="Select a plan"
        isInvalid
        errorMessage="Choose a plan before sending the invoice."
      >
        <SelectItem id="starter">Starter, $1,500 / month</SelectItem>
        <SelectItem id="growth">Growth, $3,500 / month</SelectItem>
      </Select>

      <Select
        label="Account manager"
        isDisabled
        defaultValue="amira"
        description="Assigned by the onboarding team."
      >
        <SelectItem id="amira">Amira Benali</SelectItem>
        <SelectItem id="daniel">Daniel Okafor</SelectItem>
      </Select>
    </div>
  );
};

export default Demo;
