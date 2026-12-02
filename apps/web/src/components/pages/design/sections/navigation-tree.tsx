import { NavigationTree, NavigationTreeItem } from "@rizonllc/rzds/navigation-tree";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "navigation-tree",
  title: "Navigation tree",
  group: "Navigation and data",
  description: "Nested site navigation that marks the current route and its ancestors.",
};

const Demo = () => (
  <NavigationTree
    aria-label="Services"
    selectedRoute="/services/lead-generation/enrichment"
    defaultExpandedKeys={["services"]}
  >
    <NavigationTreeItem id="services" textValue="Services" title="Services" href="/services">
      <NavigationTreeItem id="lead-generation" textValue="Lead generation" title="Lead generation" href="/services/lead-generation">
        <NavigationTreeItem id="enrichment" textValue="Outbound enrichment" title="Outbound enrichment" href="/services/lead-generation/enrichment" />
        <NavigationTreeItem id="scoring" textValue="Lead scoring" title="Lead scoring" href="/services/lead-generation/scoring" />
      </NavigationTreeItem>
      <NavigationTreeItem id="documents" textValue="Document processing" title="Document processing" href="/services/document-processing" />
    </NavigationTreeItem>
    <NavigationTreeItem id="blog" textValue="Blog" title="Blog" href="/blog" />
  </NavigationTree>
);

export default Demo;
