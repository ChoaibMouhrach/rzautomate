import { Button } from "@rizonllc/rzds/button";
import { ToastRegion, toastQueue } from "@rizonllc/rzds/toast";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "toast",
  title: "Toast",
  group: "Overlays",
  description: "Transient notifications queued from anywhere, with default, success and danger variants.",
};


const Demo = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button
      variant="secondary"
      onPress={() =>
        toastQueue.add({ title: "Sync started", description: "Importing 312 leads from Typeform." }, { timeout: 5000 })
      }
    >
      Default
    </Button>
    <Button
      onPress={() =>
        toastQueue.add(
          { title: "Invoice processed", description: "INV-2041 from Brightwell Dental was matched and posted.", variant: "success" },
          { timeout: 5000 },
        )
      }
    >
      Success
    </Button>
    <Button
      variant="danger"
      onPress={() =>
        toastQueue.add(
          { title: "Workflow failed", description: "Gmail connection for ops@harbourlaw.co.uk expired.", variant: "danger" },
          { timeout: 8000 },
        )
      }
    >
      Danger
    </Button>
    <ToastRegion />
  </div>
);

export default Demo;
