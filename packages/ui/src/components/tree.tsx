"use client";

import { ChevronRight } from "lucide-react";
import {
  Button,
  Tree as AriaTree,
  TreeItem as AriaTreeItem,
  TreeItemContent as AriaTreeItemContent,
  composeRenderProps,
  type TreeItemProps,
  type TreeProps,
} from "react-aria-components";
import type { ReactNode } from "react";
import { focusRing, tv } from "../lib";

const tree = tv({
  extend: focusRing,
  base: "flex w-full flex-col gap-0.5 rounded-2xl bg-field p-2",
});

const item = tv({
  extend: focusRing,
  base: "group flex cursor-default items-center rounded-xl px-2 py-1.5 text-sm outline-offset-0 hover:bg-foreground/8 pressed:bg-foreground/12 selected:bg-primary/10 selected:text-primary disabled:opacity-50",
});

export const Tree = <T extends object>({ className, ...props }: TreeProps<T>) => (
  <AriaTree
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      tree({ ...renderProps, className }),
    )}
  />
);

export interface TreeNodeProps extends Omit<TreeItemProps, "children"> {
  title: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
}

export const TreeItem = ({
  className,
  title,
  icon,
  children,
  ...props
}: TreeNodeProps) => (
  <AriaTreeItem
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      item({ ...renderProps, className }),
    )}
  >
    <AriaTreeItemContent>
      {({ hasChildItems, level }) => (
        <div
          className="flex min-w-0 flex-1 items-center gap-2"
          style={{ paddingLeft: `${(level - 1) * 1.25}rem` }}
        >
          {hasChildItems ? (
            <Button
              slot="chevron"
              className="flex size-5 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-0 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ChevronRight
                aria-hidden
                className="size-4 transition-transform group-expanded:rotate-90 motion-reduce:transition-none"
              />
            </Button>
          ) : (
            <span className="size-5 shrink-0" />
          )}
          {icon && <span className="shrink-0 text-muted-foreground">{icon}</span>}
          <span className="truncate">{title}</span>
        </div>
      )}
    </AriaTreeItemContent>
    {children}
  </AriaTreeItem>
);
