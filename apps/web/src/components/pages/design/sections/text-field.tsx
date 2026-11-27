import { SearchField } from "@rzautomate/ui/search-field";
import { TextField } from "@rzautomate/ui/text-field";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "text-field",
  title: "Text field and search",
  group: "Forms",
  description: "Single-line, multi-line and search inputs with label, description and error states.",
};

const Demo = () => (
  <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
    <TextField label="Work email" type="email" placeholder="amelia@northwindlogistics.com" description="We send the call invite here." isRequired />
    <TextField label="Company" defaultValue="Northwind Logistics" />
    <TextField label="Work email" type="email" defaultValue="amelia@northwind" isInvalid errorMessage="Enter a complete email address, like amelia@northwindlogistics.com." />
    <TextField label="Referral code" defaultValue="LEADGEN-2026" isDisabled />
    <TextField
      className="sm:col-span-2"
      label="What should we automate first?"
      multiline
      placeholder="Our team re-keys about 400 supplier invoices a month into NetSuite..."
      description="Two or three sentences is plenty."
    />
    <SearchField label="Search clients" placeholder="Search clients, invoices or workflows" defaultValue="Northwind" />
    <SearchField label="Search workflows" placeholder="Search workflows" isDisabled />
  </div>
);

export default Demo;
