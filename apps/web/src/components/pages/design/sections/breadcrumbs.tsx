import { Breadcrumb, BreadcrumbLink, Breadcrumbs } from "@rzautomate/ui/breadcrumbs";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "breadcrumbs",
  title: "Breadcrumbs",
  group: "Navigation and data",
  description: "Show where a page sits in the hierarchy. Demo only: tool pages must not show breadcrumbs.",
};

const Demo = () => (
  <div className="flex flex-col gap-4">
    <Breadcrumbs>
      <Breadcrumb>
        <BreadcrumbLink href="#breadcrumbs">Services</BreadcrumbLink>
      </Breadcrumb>
      <Breadcrumb>
        <BreadcrumbLink href="#breadcrumbs">Lead generation</BreadcrumbLink>
      </Breadcrumb>
      <Breadcrumb>
        <BreadcrumbLink>Outbound enrichment pipeline</BreadcrumbLink>
      </Breadcrumb>
    </Breadcrumbs>
    <Breadcrumbs isDisabled>
      <Breadcrumb>
        <BreadcrumbLink href="#breadcrumbs">Clients</BreadcrumbLink>
      </Breadcrumb>
      <Breadcrumb>
        <BreadcrumbLink>Northwind Logistics</BreadcrumbLink>
      </Breadcrumb>
    </Breadcrumbs>
  </div>
);

export default Demo;
