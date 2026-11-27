import { Tab, TabList, TabPanel, Tabs } from "@rzautomate/ui/tabs";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "tabs",
  title: "Tabs",
  group: "Navigation and data",
  description: "Switch between views of a client account without leaving the page.",
};

const Demo = () => (
  <div className="flex flex-col gap-8">
    <Tabs>
      <TabList aria-label="Client account">
        <Tab id="overview">Overview</Tab>
        <Tab id="automations">Automations</Tab>
        <Tab id="invoices">Invoices</Tab>
        <Tab id="archive" isDisabled>
          Archive
        </Tab>
      </TabList>
      <TabPanel id="overview" className="text-sm text-muted-foreground">
        Northwind Logistics has 4 live automations and saved an estimated 112 hours in October.
      </TabPanel>
      <TabPanel id="automations" className="text-sm text-muted-foreground">
        Lead qualification, invoice extraction, support triage and weekly reporting.
      </TabPanel>
      <TabPanel id="invoices" className="text-sm text-muted-foreground">
        3 invoices this quarter, 1 awaiting payment (INV-2041, 2,400 EUR).
      </TabPanel>
    </Tabs>
    <Tabs orientation="vertical" defaultSelectedKey="leads">
      <TabList aria-label="Workflow stage">
        <Tab id="leads">Lead generation</Tab>
        <Tab id="docs">Document processing</Tab>
        <Tab id="support">Support automation</Tab>
      </TabList>
      <TabPanel id="leads" className="text-sm text-muted-foreground">
        Scrape, enrich and score inbound leads, then push them to HubSpot.
      </TabPanel>
      <TabPanel id="docs" className="text-sm text-muted-foreground">
        Extract fields from invoices and contracts and sync them to your accounting tool.
      </TabPanel>
      <TabPanel id="support" className="text-sm text-muted-foreground">
        Classify tickets and draft replies for review in Zendesk.
      </TabPanel>
    </Tabs>
  </div>
);

export default Demo;
