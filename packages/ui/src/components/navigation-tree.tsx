"use client";

import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  NavigationTree as AriaNavigationTree,
  NavigationTreeItem as AriaNavigationTreeItem,
  NavigationTreeItemContent as AriaNavigationTreeItemContent,
  composeRenderProps,
  type NavigationTreeItemProps,
  type NavigationTreeProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const tree = tv({
  extend: focusRing,
  base: "flex w-full flex-col gap-0.5 rounded-2xl bg-field p-2",
});

const item = tv({
  extend: focusRing,
  base: "group flex cursor-default items-center rounded-xl px-2 py-1.5 text-sm text-muted-foreground outline-offset-0 hover:bg-foreground/8 pressed:bg-foreground/12 hover:text-foreground",
  variants: {
    isCurrent: { true: "bg-primary/10 font-medium text-primary hover:bg-primary/10 hover:text-primary" },
    isCurrentAncestor: { true: "text-foreground" },
  },
});

export const NavigationTree = <T extends object>({
  className,
  ...props
}: NavigationTreeProps<T>) => (
  <AriaNavigationTree
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      tree({ ...renderProps, className }),
    )}
  />
);

export interface NavigationTreeNodeProps
  extends Omit<NavigationTreeItemProps, "children"> {
  title: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
}

export const NavigationTreeItem = ({
  className,
  title,
  icon,
  children,
  ...props
}: NavigationTreeNodeProps) => (
  <AriaNavigationTreeItem
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      item({ ...renderProps, className }),
    )}
  >
    <AriaNavigationTreeItemContent>
      {({ hasChildItems, level }) => (
        <div
          className="flex min-w-0 flex-1 items-center gap-2"
          style={{ paddingLeft: `${(level - 1) * 1.25}rem` }}
        >
          {hasChildItems ? (
            <Button
              slot="chevron"
              className="flex size-5 shrink-0 items-center justify-center rounded-md outline-0 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ChevronRight
                aria-hidden
                className="size-4 transition-transform group-expanded:rotate-90 motion-reduce:transition-none"
              />
            </Button>
          ) : (
            <span className="size-5 shrink-0" />
          )}
          {icon && <span className="shrink-0">{icon}</span>}
          <span className="truncate">{title}</span>
        </div>
      )}
    </AriaNavigationTreeItemContent>
    {children}
  </AriaNavigationTreeItem>
);
