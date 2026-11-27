import { ListBox, ListBoxItem, ListBoxSection } from "@rzautomate/ui/list-box";
import { Bot, FileText, Mail, Table2 } from "lucide-react";
import { useState } from "react";
import type { Selection } from "react-aria-components";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "list-box",
  title: "ListBox",
  group: "Collections",
  description: "A keyboard-friendly list of options with single or multiple selection, sections and disabled items.",
};

const Demo = () => {
  const [selected, setSelected] = useState<Selection>(new Set(["email", "sheets"]));

  return (
    <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">Single selection</h3>
        <ListBox aria-label="Plan" selectionMode="single" defaultSelectedKeys={["growth"]}>
          <ListBoxItem id="starter" description="1 workflow, email support">
            Starter, $1,500 / month
          </ListBoxItem>
          <ListBoxItem id="growth" description="5 workflows, Slack support">
            Growth, $3,500 / month
          </ListBoxItem>
          <ListBoxItem id="scale" description="Unlimited workflows, dedicated engineer">
            Scale, $7,500 / month
          </ListBoxItem>
          <ListBoxItem id="enterprise" isDisabled description="Contact sales">
            Enterprise
          </ListBoxItem>
        </ListBox>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">Multiple selection with sections</h3>
        <ListBox
          aria-label="Report destinations"
          selectionMode="multiple"
          selectedKeys={selected}
          onSelectionChange={setSelected}
        >
          <ListBoxSection title="Deliver to">
            <ListBoxItem id="email" icon={<Mail />}>Client email</ListBoxItem>
            <ListBoxItem id="sheets" icon={<Table2 />}>Google Sheets</ListBoxItem>
            <ListBoxItem id="drive" icon={<FileText />}>Drive PDF archive</ListBoxItem>
          </ListBoxSection>
          <ListBoxSection title="Notify">
            <ListBoxItem id="bot" icon={<Bot />}>Slack bot</ListBoxItem>
          </ListBoxSection>
        </ListBox>
      </div>
    </div>
  );
};

export default Demo;
