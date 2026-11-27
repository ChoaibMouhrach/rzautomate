"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  Disclosure as AriaDisclosure,
  DisclosureGroup as AriaDisclosureGroup,
  DisclosurePanel as AriaDisclosurePanel,
  Heading,
  composeRenderProps,
  type DisclosureGroupProps,
  type DisclosurePanelProps,
  type DisclosureProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const disclosure = tv({
  base: "group rounded-3xl bg-field transition-colors expanded:bg-primary/10",
});

const trigger = tv({
  extend: focusRing,
  base: "flex w-full cursor-default items-center justify-between gap-6 rounded-3xl p-5 text-left transition-colors hover:bg-foreground/5 pressed:bg-foreground/8 text-base font-semibold tracking-tight disabled:opacity-50",
});

export interface DisclosureItemProps extends Omit<DisclosureProps, "children"> {
  title: ReactNode;
  children: ReactNode;
  panelClassName?: DisclosurePanelProps["className"];
}

export const Disclosure = ({
  className,
  title,
  children,
  panelClassName,
  ...props
}: DisclosureItemProps) => (
  <AriaDisclosure
    {...props}
    className={composeRenderProps(className, (className) =>
      disclosure({ className }),
    )}
  >
    <Heading className="m-0">
      <Button slot="trigger" className={trigger}>
        {title}
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-background text-primary transition-colors group-expanded:bg-primary group-expanded:text-primary-foreground">
          <ChevronDown
            aria-hidden
            className="size-4 transition-transform duration-200 group-expanded:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Button>
    </Heading>
    <DisclosurePanel className={panelClassName}>{children}</DisclosurePanel>
  </AriaDisclosure>
);

export const DisclosurePanel = ({
  className,
  children,
  ...props
}: DisclosurePanelProps) => (
  <AriaDisclosurePanel {...props} className={className}>
    <div className="px-5 pb-5 pr-16 text-base leading-7 text-muted-foreground">
      {children}
    </div>
  </AriaDisclosurePanel>
);

export const DisclosureGroup = ({
  className,
  ...props
}: DisclosureGroupProps) => (
  <AriaDisclosureGroup
    {...props}
    className={composeRenderProps(className, (className) =>
      tv({ base: "flex w-full flex-col gap-2" })({ className }),
    )}
  />
);
