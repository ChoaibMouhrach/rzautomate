import { Menu, MenuItem, MenuSection, MenuSeparator, MenuTrigger, SubmenuTrigger } from "@rizonllc/rzds/menu";
import { Copy, Download, MoreHorizontal, Pause, Pencil, Play, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@rizonllc/rzds/button";
import type { Selection } from "react-aria-components";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "menu",
  title: "Menu",
  group: "Collections",
  description: "A dropdown of actions with icons, shortcuts, sections, submenus, checkable items and destructive actions.",
};


const Demo = () => {
  const [view, setView] = useState<Selection>(new Set(["list"]));

  return (
    <div className="flex flex-wrap items-start gap-4">
      <MenuTrigger>
        <Button variant="secondary">
          <MoreHorizontal aria-hidden className="size-4" />
          Invoice INV-2048
        </Button>
        <Menu aria-label="Invoice actions" onAction={() => undefined}>
          <MenuSection title="Invoice">
            <MenuItem id="send" icon={<Send />}>Send reminder</MenuItem>
            <MenuItem id="edit" icon={<Pencil />} shortcut="E">Edit</MenuItem>
            <MenuItem id="duplicate" icon={<Copy />} shortcut="D">Duplicate</MenuItem>
            <SubmenuTrigger>
              <MenuItem id="export" icon={<Download />}>Export as</MenuItem>
              <Menu aria-label="Export formats">
                <MenuItem id="pdf">PDF</MenuItem>
                <MenuItem id="csv">CSV</MenuItem>
                <MenuItem id="xero">Xero</MenuItem>
              </Menu>
            </SubmenuTrigger>
          </MenuSection>
          <MenuSeparator />
          <MenuItem id="delete" icon={<Trash2 />} variant="danger">Delete invoice</MenuItem>
        </Menu>
      </MenuTrigger>

      <MenuTrigger>
        <Button variant="secondary">View</Button>
        <Menu
          aria-label="View options"
          selectionMode="single"
          selectedKeys={view}
          onSelectionChange={setView}
        >
          <MenuItem id="list">List</MenuItem>
          <MenuItem id="board">Board</MenuItem>
          <MenuItem id="calendar">Calendar</MenuItem>
        </Menu>
      </MenuTrigger>

      <MenuTrigger>
        <Button variant="secondary">Lead enrichment workflow</Button>
        <Menu aria-label="Workflow controls" disabledKeys={["resume"]}>
          <MenuItem id="pause" icon={<Pause />}>Pause</MenuItem>
          <MenuItem id="resume" icon={<Play />}>Resume</MenuItem>
          <MenuItem id="delete" icon={<Trash2 />} variant="danger">Delete</MenuItem>
        </Menu>
      </MenuTrigger>
    </div>
  );
};

export default Demo;
