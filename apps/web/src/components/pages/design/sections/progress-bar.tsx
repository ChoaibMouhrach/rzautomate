import { ProgressBar } from "@rzautomate/ui/progress-bar";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "progress-bar",
  title: "Progress bar",
  group: "Navigation and data",
  description: "Task progress for long-running jobs, determinate or indeterminate.",
};

const Demo = () => (
  <div className="flex max-w-md flex-col gap-6">
    <ProgressBar label="Enriching 2,400 leads" value={62} />
    <ProgressBar label="Extracting invoice batch 14 of 20" value={14} maxValue={20} valueLabel="14 of 20" />
    <ProgressBar label="Syncing contacts to HubSpot" isIndeterminate />
  </div>
);

export default Demo;
