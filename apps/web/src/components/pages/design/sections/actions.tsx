import { useState } from "react";
import type { Selection } from "react-aria-components";
import { ArrowRight, Bold, Italic, List, Underline } from "lucide-react";
import { Button } from "@rizonllc/rzds/button";
import { Group } from "@rizonllc/rzds/group";
import { Link, LinkButton } from "@rizonllc/rzds/link";
import { Separator } from "@rizonllc/rzds/separator";
import { ToggleButton, ToggleButtonGroup } from "@rizonllc/rzds/toggle-button";
import { Toolbar } from "@rizonllc/rzds/toolbar";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "actions",
  title: "Actions",
  group: "Actions",
  description:
    "Buttons, toggle buttons, links, toolbars, groups and separators.",
};

const Label = ({ children }: { children: string }) => (
  <p className="mb-3 text-sm font-medium text-muted-foreground">{children}</p>
);

const Demo = () => {
  const [view, setView] = useState<Selection>(new Set(["pipeline"]));
  const [format, setFormat] = useState<Selection>(new Set(["bold"]));
  const [urgent, setUrgent] = useState(true);

  return (
    <div className="flex flex-col gap-10">
      <div>
        <Label>Button variants</Label>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Book a discovery call</Button>
          <Button variant="secondary">View case studies</Button>
          <Button variant="ghost">Skip for now</Button>
          <Button variant="danger">Cancel retainer</Button>
          <Button isDisabled>Send proposal</Button>
        </div>
      </div>

      <div>
        <Label>Button sizes</Label>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Approve invoice</Button>
          <Button size="md">Approve invoice</Button>
          <Button size="lg">
            Start lead gen audit <ArrowRight className="size-4" />
          </Button>
          <Button size="icon" aria-label="Next step">
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>

      <div>
        <Label>Toggle button</Label>
        <div className="flex flex-wrap items-center gap-3">
          <ToggleButton isSelected={urgent} onChange={setUrgent}>
            Urgent
          </ToggleButton>
          <ToggleButton variant="outline">Follow up</ToggleButton>
          <ToggleButton variant="outline" defaultSelected>
            Qualified lead
          </ToggleButton>
          <ToggleButton isDisabled>Archived</ToggleButton>
        </div>
      </div>

      <div>
        <Label>Toggle button group (single)</Label>
        <ToggleButtonGroup
          selectionMode="single"
          disallowEmptySelection
          selectedKeys={view}
          onSelectionChange={setView}
        >
          <ToggleButton id="pipeline">Pipeline</ToggleButton>
          <ToggleButton id="invoices">Invoices</ToggleButton>
          <ToggleButton id="documents">Documents</ToggleButton>
        </ToggleButtonGroup>
      </div>

      <div>
        <Label>Toolbar with separator</Label>
        <Toolbar aria-label="Proposal formatting">
          <ToggleButtonGroup
            selectionMode="multiple"
            selectedKeys={format}
            onSelectionChange={setFormat}
            className="bg-transparent p-0"
          >
            <ToggleButton id="bold" size="icon" aria-label="Bold">
              <Bold className="size-4" />
            </ToggleButton>
            <ToggleButton id="italic" size="icon" aria-label="Italic">
              <Italic className="size-4" />
            </ToggleButton>
            <ToggleButton id="underline" size="icon" aria-label="Underline">
              <Underline className="size-4" />
            </ToggleButton>
          </ToggleButtonGroup>
          <Separator orientation="vertical" className="h-6 self-center" />
          <Button variant="ghost" size="icon" aria-label="Bulleted list">
            <List className="size-4" />
          </Button>
          <Button variant="ghost" size="sm">
            Insert pricing table
          </Button>
        </Toolbar>
      </div>

      <div>
        <Label>Group</Label>
        <Group aria-label="Invoice INV-2041 actions" className="w-fit">
          <span className="text-sm font-medium">INV-2041 · $4,800.00</span>
          <Separator orientation="vertical" className="h-4" />
          <Button variant="ghost" size="sm">
            Download PDF
          </Button>
        </Group>
      </div>

      <div>
        <Label>Link</Label>
        <div className="flex flex-wrap items-center gap-6">
          <Link href="#">Read the document processing case study</Link>
          <Link href="#" variant="muted">
            Privacy Policy
          </Link>
          <Link isDisabled>Contract pending signature</Link>
          <LinkButton href="#" variant="secondary">
            hello@rzautomate.com
          </LinkButton>
        </div>
      </div>

      <div>
        <Label>Separator</Label>
        <div className="max-w-sm">
          <p className="text-sm font-medium">Northwind Logistics</p>
          <Separator className="my-3" />
          <p className="text-sm text-muted-foreground">
            Invoice processing automation · renewal on 14 Jan 2027
          </p>
        </div>
      </div>
    </div>
  );
};

export default Demo;
