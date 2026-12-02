import { GridList, GridListItem } from "@rizonllc/rzds/grid-list";
import { Building2, FileText } from "lucide-react";
import { useListData } from "react-aria-components";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "grid-list",
  title: "GridList",
  group: "Collections",
  description: "An interactive list of rich rows with checkbox selection and keyboard navigation.",
};

const tasks = [
  { id: "t1", title: "Review Halcyon Legal contract summaries", detail: "12 documents, due Friday", client: "Halcyon Legal" },
  { id: "t2", title: "Connect Northwind shipping inbox", detail: "Gmail and Slack alerts", client: "Northwind Logistics" },
  { id: "t3", title: "Approve Brightpath appointment reminder copy", detail: "SMS and email", client: "Brightpath Dental" },
  { id: "t4", title: "Send Kestrel claims intake demo", detail: "Thursday 2:00 PM", client: "Kestrel Insurance" },
];

const Demo = () => {
  const list = useListData({ initialItems: tasks });

  return (
    <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">Multiple selection</h3>
        <GridList
          aria-label="Onboarding tasks"
          selectionMode="multiple"
          defaultSelectedKeys={["t2"]}
          items={list.items}
          onAction={() => undefined}
          renderEmptyState={() => <p className="p-4 text-sm text-muted-foreground">All onboarding tasks are done.</p>}
        >
          {(task) => (
            <GridListItem id={task.id} description={task.detail} trailing={task.client}>
              {task.title}
            </GridListItem>
          )}
        </GridList>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">Single selection with icons</h3>
        <GridList aria-label="Recent files" selectionMode="single" defaultSelectedKeys={["a"]} disabledKeys={["c"]}>
          <GridListItem id="a" icon={<FileText />} description="Edited 2 hours ago">Q4 proposal, Meridian PM</GridListItem>
          <GridListItem id="b" icon={<FileText />} description="Edited yesterday">Invoice template v3</GridListItem>
          <GridListItem id="c" icon={<Building2 />} description="Archived">Verdant Home Services SOW</GridListItem>
        </GridList>
      </div>
    </div>
  );
};

export default Demo;
