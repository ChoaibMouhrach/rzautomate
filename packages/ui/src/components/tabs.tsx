"use client";

import {
  Tab as AriaTab,
  TabList as AriaTabList,
  TabPanel as AriaTabPanel,
  Tabs as AriaTabs,
  composeRenderProps,
  type TabListProps,
  type TabPanelProps,
  type TabProps,
  type TabsProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const tabs = tv({
  base: "flex flex-col gap-4",
  variants: {
    orientation: {
      horizontal: "flex-col",
      vertical: "flex-row",
    },
  },
});

const tabList = tv({
  base: "flex gap-1 rounded-full bg-field p-1",
  variants: {
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col rounded-3xl",
    },
  },
});

const tab = tv({
  extend: focusRing,
  base: "flex cursor-default items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground selected:bg-foreground selected:text-background disabled:pointer-events-none disabled:opacity-50",
});

export const Tabs = ({ className, ...props }: TabsProps) => (
  <AriaTabs
    {...props}
    className={composeRenderProps(className, (className, { orientation }) =>
      tabs({ orientation, className }),
    )}
  />
);

export const TabList = <T extends object>({
  className,
  ...props
}: TabListProps<T>) => (
  <AriaTabList
    {...props}
    className={composeRenderProps(className, (className, { orientation }) =>
      tabList({ orientation, className }),
    )}
  />
);

export const Tab = ({ className, ...props }: TabProps) => (
  <AriaTab
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      tab({ ...renderProps, className }),
    )}
  />
);

export const TabPanel = ({ className, ...props }: TabPanelProps) => (
  <AriaTabPanel
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      focusRing({ ...renderProps, className: ["rounded-2xl", className] }),
    )}
  />
);
