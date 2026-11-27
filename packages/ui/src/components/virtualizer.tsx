"use client";

import type { ReactNode } from "react";
import {
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  ListLayout,
  Virtualizer,
  composeRenderProps,
  type ListBoxItemProps,
  type ListBoxProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const listBox = tv({
  extend: focusRing,
  base: "block overflow-auto rounded-2xl bg-field p-2",
});

const listBoxItem = tv({
  extend: focusRing,
  base: "flex cursor-default items-center gap-3 rounded-xl px-3 text-sm outline-offset-0 hover:bg-foreground/8 selected:bg-primary/10 disabled:opacity-50",
});

export interface VirtualListBoxProps<T> extends ListBoxProps<T> {
  rowHeight?: number;
  gap?: number;
  height?: number | string;
}

export const VirtualListBox = <T extends object>({
  rowHeight = 56,
  gap = 2,
  height = 384,
  className,
  style,
  ...props
}: VirtualListBoxProps<T>) => (
  <Virtualizer
    layout={ListLayout}
    layoutOptions={{ rowHeight, gap, padding: 8 }}
  >
    <AriaListBox
      {...props}
      style={(renderProps) => ({
        height,
        ...(typeof style === "function" ? style(renderProps) : style),
      })}
      className={composeRenderProps(className, (className, renderProps) =>
        listBox({ ...renderProps, className }),
      )}
    />
  </Virtualizer>
);

export const VirtualListBoxItem = ({
  className,
  children,
  ...props
}: ListBoxItemProps & { children?: ReactNode }) => (
  <AriaListBoxItem
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      listBoxItem({ ...renderProps, className }),
    )}
  >
    {children}
  </AriaListBoxItem>
);

export { ListLayout, Virtualizer };
