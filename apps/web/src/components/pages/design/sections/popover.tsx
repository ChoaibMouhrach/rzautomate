import { Button } from "@rzautomate/ui/button";
import { DialogTrigger, Dialog } from "react-aria-components";
import { Popover } from "@rzautomate/ui/popover";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "popover",
  title: "Popover",
  group: "Overlays",
  description: "Anchored overlay for quick details, with and without an arrow.",
};


const Demo = () => (
  <div className="flex flex-wrap items-start gap-3">
    <DialogTrigger>
      <Button variant="secondary">Pipeline stage</Button>
      <Popover placement="bottom start">
        <Dialog className="flex flex-col gap-1 outline-none">
          <p className="text-sm font-semibold">Proposal sent</p>
          <p className="text-sm text-muted-foreground">
            Lumen Property Group, document processing retainer, 3,200 EUR per month. Follow up on 8 December.
          </p>
        </Dialog>
      </Popover>
    </DialogTrigger>

    <DialogTrigger>
      <Button variant="secondary">Lead owner</Button>
      <Popover placement="top" showArrow>
        <Dialog className="flex flex-col gap-1 outline-none">
          <p className="text-sm font-semibold">Daniel Okafor</p>
          <p className="text-sm text-muted-foreground">Account lead, 12 active automations. daniel@rzautomate.com</p>
        </Dialog>
      </Popover>
    </DialogTrigger>
  </div>
);

export default Demo;
