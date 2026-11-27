import { Button } from "@rzautomate/ui/button";
import { DialogTrigger } from "react-aria-components";
import { PreviewTrigger } from "@rzautomate/ui/preview-trigger";
import { Popover } from "@rzautomate/ui/popover";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "preview-trigger",
  title: "Preview trigger",
  group: "Overlays",
  description: "Opens a popover preview on hover or focus, and on press for touch.",
};


const Demo = () => (
  <PreviewTrigger delay={400} closeDelay={200}>
    <DialogTrigger>
      <Button variant="secondary">INV-2041</Button>
      <Popover placement="bottom start">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">Brightwell Dental</p>
          <p className="text-sm text-muted-foreground">1,240.00 EUR, due 12 December, matched to PO-8812.</p>
        </div>
      </Popover>
    </DialogTrigger>
  </PreviewTrigger>
);

export default Demo;
