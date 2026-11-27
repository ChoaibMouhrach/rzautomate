import { FileText, Folder } from "lucide-react";
import { Tree, TreeItem } from "@rzautomate/ui/tree";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "tree",
  title: "Tree",
  group: "Navigation and data",
  description: "Hierarchical client deliverables with expansion and multiple selection.",
};

const folder = <Folder aria-hidden className="size-4" />;
const file = <FileText aria-hidden className="size-4" />;

const Demo = () => (
  <Tree
    aria-label="Client deliverables"
    selectionMode="multiple"
    defaultExpandedKeys={["northwind", "northwind-docs"]}
    defaultSelectedKeys={["sow"]}
    disabledKeys={["nda"]}
  >
    <TreeItem id="northwind" textValue="Northwind Logistics" title="Northwind Logistics" icon={folder}>
      <TreeItem id="northwind-docs" textValue="Contracts" title="Contracts" icon={folder}>
        <TreeItem id="sow" textValue="Statement of work.pdf" title="Statement of work.pdf" icon={file} />
        <TreeItem id="nda" textValue="NDA signed.pdf" title="NDA signed.pdf" icon={file} />
      </TreeItem>
      <TreeItem id="northwind-reports" textValue="Reports" title="Reports" icon={folder}>
        <TreeItem id="oct" textValue="October savings report.pdf" title="October savings report.pdf" icon={file} />
      </TreeItem>
    </TreeItem>
    <TreeItem id="harbor" textValue="Harbor & Pine Dental" title="Harbor & Pine Dental" icon={folder}>
      <TreeItem id="intake" textValue="Patient intake workflow.json" title="Patient intake workflow.json" icon={file} />
    </TreeItem>
  </Tree>
);

export default Demo;
