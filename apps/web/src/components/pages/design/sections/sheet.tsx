import { Button } from "@rizonllc/rzds/button";
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@rizonllc/rzds/dialog";
import { Sheet, SheetTrigger } from "@rizonllc/rzds/sheet";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "sheet",
  title: "Sheet",
  group: "Overlays",
  description: "Swipeable panel anchored to a screen edge, for details and mobile-style actions.",
};


const Demo = () => (
  <div className="flex flex-wrap items-start gap-3">
    <SheetTrigger>
      <Button variant="secondary">Open lead details</Button>
      <Sheet position="right" swipeDirection="right">
        <DialogHeader>
          <DialogTitle>Priya Raman</DialogTitle>
          <DialogDescription>Operations Director, Corvid Freight. Score 87, last active 2 hours ago.</DialogDescription>
        </DialogHeader>
        <ul className="flex flex-col gap-2 text-sm">
          <li className="rounded-2xl bg-muted p-3">Requested a demo of the invoice automation, 24 November</li>
          <li className="rounded-2xl bg-muted p-3">Opened the pricing page 3 times</li>
          <li className="rounded-2xl bg-muted p-3">Budget: 2,500 to 4,000 EUR per month</li>
        </ul>
        <DialogFooter>
          <Button slot="close" >Assign to Daniel</Button>
        </DialogFooter>
      </Sheet>
    </SheetTrigger>

    <SheetTrigger>
      <Button variant="secondary">Quick actions</Button>
      <Sheet position="bottom" swipeDirection="bottom">
        <DialogHeader>
          <DialogTitle>Workflow actions</DialogTitle>
          <DialogDescription>Document Intake - Harbour Law</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <Button slot="close" variant="secondary">Pause workflow</Button>
          <Button slot="close" variant="secondary">Duplicate</Button>
          <Button slot="close" variant="danger">Delete</Button>
        </div>
      </Sheet>
    </SheetTrigger>
  </div>
);

export default Demo;
