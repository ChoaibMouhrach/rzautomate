import { Button } from "@rzautomate/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@rzautomate/ui/dialog";
import { Modal } from "@rzautomate/ui/modal";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "dialog-modal",
  title: "Dialog and Modal",
  group: "Overlays",
  description: "Modal dialogs for confirmations and forms, including an alert dialog for destructive actions.",
};


const Demo = () => (
  <div className="flex flex-wrap items-start gap-3">
    <DialogTrigger>
      <Button >Schedule discovery call</Button>
      <Modal>
        <Dialog>
          {({ close }) => (
            <>
              <DialogHeader>
                <DialogTitle>Schedule a discovery call</DialogTitle>
                <DialogDescription>
                  30 minutes with Amelia Hart to scope the lead qualification workflow for Northwind Logistics.
                </DialogDescription>
              </DialogHeader>
              <div className="rounded-2xl bg-muted p-4 text-sm">
                <p className="font-medium">Thursday, 4 December, 10:30 AM CET</p>
                <p className="text-muted-foreground">Google Meet, link sent to amelia@northwindlogistics.com</p>
              </div>
              <DialogFooter>
                <Button variant="secondary" onPress={close}>Cancel</Button>
                <Button onPress={close}>Confirm booking</Button>
              </DialogFooter>
            </>
          )}
        </Dialog>
      </Modal>
    </DialogTrigger>

    <DialogTrigger>
      <Button variant="secondary">Archive workflow</Button>
      <Modal isDismissable>
        <Dialog role="alertdialog">
          {({ close }) => (
            <>
              <DialogHeader>
                <DialogTitle>Archive "Invoice Intake - Brightwell Dental"?</DialogTitle>
                <DialogDescription>
                  The workflow stops processing the 214 invoices waiting in the inbox. You can restore it from the archive within 30 days.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="secondary" onPress={close}>Keep running</Button>
                <Button variant="danger" onPress={close}>Archive workflow</Button>
              </DialogFooter>
            </>
          )}
        </Dialog>
      </Modal>
    </DialogTrigger>
  </div>
);

export default Demo;
