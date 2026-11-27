"use client";

import { Check, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  Header,
  Keyboard,
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  MenuSection as AriaMenuSection,
  Separator,
  composeRenderProps,
  type MenuItemProps as AriaMenuItemProps,
  type MenuProps as AriaMenuProps,
  type MenuSectionProps as AriaMenuSectionProps,
  type PopoverProps,
  type SeparatorProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";
import { DropdownPopover } from "./list-box";

export { MenuTrigger, SubmenuTrigger } from "react-aria-components";

const menu = tv({
  extend: focusRing,
  base: "flex max-h-72 flex-col gap-0.5 overflow-auto p-1 outline-0",
  variants: { inline: { true: "rounded-2xl bg-field" } },
});

const menuItem = tv({
  extend: focusRing,
  base: "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground outline-0 transition-colors",
  variants: {
    isFocused: { true: "bg-foreground/8" },
    isHovered: { true: "bg-foreground/8" },
    isPressed: { true: "bg-foreground/12" },
    isOpen: { true: "bg-foreground/8" },
    isDisabled: { true: "cursor-default opacity-50" },
    variant: {
      default: "",
      danger: "text-danger",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface MenuProps<T> extends AriaMenuProps<T> {
  inline?: boolean;
  popoverProps?: Omit<PopoverProps, "children">;
}

export const Menu = <T extends object>({
  inline,
  popoverProps,
  className,
  ...props
}: MenuProps<T>) => {
  const list = (
    <AriaMenu
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        menu({ ...renderProps, inline, className }),
      )}
    />
  );

  if (inline) return list;

  return <DropdownPopover {...popoverProps}>{list}</DropdownPopover>;
};

export interface MenuItemProps extends Omit<AriaMenuItemProps, "children"> {
  children: ReactNode;
  icon?: ReactNode;
  shortcut?: string;
  variant?: "default" | "danger";
}

export const MenuItem = ({
  children,
  icon,
  shortcut,
  variant,
  className,
  textValue,
  ...props
}: MenuItemProps) => <AriaMenuItem
      {...props}
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      className={composeRenderProps(className, (className, renderProps) =>
        menuItem({ ...renderProps, variant, className }),
      )}
    >
      {({ isSelected, selectionMode, hasSubmenu }) => (
        <>
          {selectionMode !== "none" && (
            <span className="flex size-4 shrink-0 items-center justify-center">
              {isSelected && <Check aria-hidden className="size-4 text-primary" />}
            </span>
          )}
          {icon && (
            <span aria-hidden className="shrink-0 text-muted-foreground [&_svg]:size-4">
              {icon}
            </span>
          )}
          <span className="min-w-0 flex-1 truncate">{children}</span>
          {shortcut && (
            <Keyboard className="text-xs text-muted-foreground">{shortcut}</Keyboard>
          )}
          {hasSubmenu && (
            <ChevronRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />
          )}
        </>
      )}
    </AriaMenuItem>;

export interface MenuSectionProps<T>
  extends Omit<AriaMenuSectionProps<T>, "children"> {
  title?: ReactNode;
  children?: ReactNode;
}

export const MenuSection = <T extends object>({
  title,
  children,
  className,
  ...props
}: MenuSectionProps<T>) => <AriaMenuSection
      {...props}
      className={tv({ base: "flex flex-col gap-0.5" })({
        className: typeof className === "string" ? className : undefined,
      })}
    >
      {title && (
        <Header className="px-3 pt-2 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {title}
        </Header>
      )}
      {children}
    </AriaMenuSection>;

export const MenuSeparator = ({ className, ...props }: SeparatorProps) => <Separator
      {...props}
      className={tv({ base: "mx-3 my-1 h-px bg-foreground/10" })({ className })}
    />;
