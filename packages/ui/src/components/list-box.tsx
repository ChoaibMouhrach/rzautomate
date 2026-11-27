"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import {
  Header,
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  ListBoxSection as AriaListBoxSection,
  Popover,
  Text,
  composeRenderProps,
  type ListBoxItemProps as AriaListBoxItemProps,
  type ListBoxProps as AriaListBoxProps,
  type ListBoxSectionProps as AriaListBoxSectionProps,
  type PopoverProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const listBox = tv({
  extend: focusRing,
  base: "flex flex-col gap-0.5 p-1 outline-0",
  variants: {
    variant: {
      surface: "rounded-2xl bg-field",
      plain: "",
    },
  },
  defaultVariants: { variant: "surface" },
});

export const listBoxItem = tv({
  extend: focusRing,
  base: "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground outline-0 transition-colors",
  variants: {
    isFocused: { true: "bg-foreground/8" },
    isHovered: { true: "bg-foreground/8" },
    isPressed: { true: "bg-foreground/12" },
    isDisabled: { true: "cursor-default opacity-50" },
    isFocusVisible: { true: "outline-2 -outline-offset-2" },
  },
});

const section = tv({ base: "flex flex-col gap-0.5 not-first:mt-1" });

const sectionHeader = tv({
  base: "px-3 pt-2 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase",
});

const popover = tv({
  base: "transition-[opacity,scale] duration-150 ease-out entering:scale-95 entering:opacity-0 exiting:scale-95 exiting:opacity-0 motion-reduce:transition-none z-50 min-w-36 overflow-auto rounded-2xl bg-background text-foreground shadow-xl",
});

export interface ListBoxProps<T> extends AriaListBoxProps<T> {
  variant?: "surface" | "plain";
}

export const ListBox = <T extends object>({
  variant,
  className,
  ...props
}: ListBoxProps<T>) => <AriaListBox
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        listBox({ ...renderProps, variant, className }),
      )}
    />;

export interface ListBoxItemProps
  extends Omit<AriaListBoxItemProps, "children"> {
  children: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}

export const ListBoxItem = ({
  children,
  description,
  icon,
  className,
  textValue,
  ...props
}: ListBoxItemProps) => <AriaListBoxItem
      {...props}
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      className={composeRenderProps(className, (className, renderProps) =>
        listBoxItem({ ...renderProps, className }),
      )}
    >
      {({ isSelected }) => (
        <>
          {icon && (
            <span aria-hidden className="shrink-0 text-muted-foreground [&_svg]:size-4">
              {icon}
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col">
            <Text slot="label" className="truncate font-medium">
              {children}
            </Text>
            {description && (
              <Text slot="description" className="truncate text-xs text-muted-foreground">
                {description}
              </Text>
            )}
          </span>
          {isSelected && <Check aria-hidden className="size-4 shrink-0 text-primary" />}
        </>
      )}
    </AriaListBoxItem>;

export interface ListBoxSectionProps<T>
  extends Omit<AriaListBoxSectionProps<T>, "children"> {
  title?: ReactNode;
  children?: ReactNode;
}

export const ListBoxSection = <T extends object>({
  title,
  children,
  className,
  ...props
}: ListBoxSectionProps<T>) => <AriaListBoxSection
      {...props}
      className={section({ className: typeof className === "string" ? className : undefined })}
    >
      {title && <Header className={sectionHeader()}>{title}</Header>}
      {children}
    </AriaListBoxSection>;

export const DropdownPopover = ({ className, ...props }: PopoverProps) => <Popover
      offset={8}
      {...props}
      className={composeRenderProps(className, (className) =>
        popover({ className }),
      )}
    />;
