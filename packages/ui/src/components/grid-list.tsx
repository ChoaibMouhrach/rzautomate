"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import {
  Checkbox,
  GridList as AriaGridList,
  GridListItem as AriaGridListItem,
  Text,
  composeRenderProps,
  type GridListItemProps as AriaGridListItemProps,
  type GridListProps as AriaGridListProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const gridList = tv({
  extend: focusRing,
  base: "flex flex-col gap-2 outline-0",
});

const gridListItem = tv({
  extend: focusRing,
  base: "flex cursor-pointer items-center gap-3 rounded-2xl bg-field px-4 py-3 text-sm text-foreground outline-0 transition-colors",
  variants: {
    isHovered: { true: "bg-foreground/8" },
    isPressed: { true: "bg-foreground/12" },
    isSelected: { true: "bg-primary/10" },
    isDisabled: { true: "cursor-default opacity-50" },
  },
});

export const GridList = <T extends object>({
  className,
  ...props
}: AriaGridListProps<T>) => <AriaGridList
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        gridList({ ...renderProps, className }),
      )}
    />;

export interface GridListItemProps
  extends Omit<AriaGridListItemProps, "children"> {
  children: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  trailing?: ReactNode;
}

export const GridListItem = ({
  children,
  description,
  icon,
  trailing,
  className,
  textValue,
  ...props
}: GridListItemProps) => <AriaGridListItem
      {...props}
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      className={composeRenderProps(className, (className, renderProps) =>
        gridListItem({ ...renderProps, className }),
      )}
    >
      {({ selectionMode, selectionBehavior }) => (
        <>
          {selectionMode !== "none" && selectionBehavior === "toggle" && (
            <Checkbox slot="selection" className="group flex shrink-0 outline-0">
              {({ isSelected, isFocusVisible }) => (
                <span
                  className={`flex size-5 items-center justify-center rounded-md border-2 transition-colors ${
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-foreground/30 bg-field"
                  } ${isFocusVisible ? "outline-2 outline-offset-2 outline-ring" : ""}`}
                >
                  {isSelected && <Check aria-hidden className="size-3.5" strokeWidth={3} />}
                </span>
              )}
            </Checkbox>
          )}
          {icon && (
            <span aria-hidden className="shrink-0 text-muted-foreground [&_svg]:size-5">
              {icon}
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium">{children}</span>
            {description && (
              <Text slot="description" className="truncate text-xs text-muted-foreground">
                {description}
              </Text>
            )}
          </span>
          {trailing && <span className="shrink-0 text-xs text-muted-foreground">{trailing}</span>}
        </>
      )}
    </AriaGridListItem>;
