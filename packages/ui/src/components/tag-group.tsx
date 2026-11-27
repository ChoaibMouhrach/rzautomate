"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  FieldError,
  Label,
  Tag as AriaTag,
  TagGroup as AriaTagGroup,
  TagList,
  Text,
  composeRenderProps,
  type TagGroupProps as AriaTagGroupProps,
  type TagProps as AriaTagProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const group = tv({ base: "flex flex-col gap-1.5" });

const tag = tv({
  extend: focusRing,
  base: "inline-flex h-8 max-w-full cursor-default items-center gap-1.5 rounded-full bg-field px-3 text-sm text-foreground outline-0 transition-colors",
  variants: {
    isSelectable: { true: "cursor-pointer hover:bg-field/70" },
    isSelected: { true: "bg-primary text-primary-foreground hover:bg-primary/90" },
    isDisabled: { true: "cursor-default opacity-50" },
  },
});

export interface TagGroupProps<T extends object>
  extends Omit<AriaTagGroupProps, "children"> {
  label?: string;
  description?: string;
  errorMessage?: string;
  items?: Iterable<T>;
  renderEmptyState?: () => ReactNode;
  children: ReactNode | ((item: T) => ReactNode);
}

export const TagGroup = <T extends object>({
  label,
  description,
  errorMessage,
  items,
  renderEmptyState,
  children,
  className,
  ...props
}: TagGroupProps<T>) => <AriaTagGroup
      {...props}
      className={group({ className })}
    >
      {label && <Label>{label}</Label>}
      <TagList
        items={items}
        renderEmptyState={renderEmptyState}
        className="flex flex-wrap gap-2"
      >
        {children}
      </TagList>
      {description && (
        <Text slot="description" className="text-sm text-muted-foreground">
          {description}
        </Text>
      )}
      {errorMessage && <FieldError className="text-sm text-danger">{errorMessage}</FieldError>}
    </AriaTagGroup>;

export interface TagProps extends Omit<AriaTagProps, "children"> {
  children: ReactNode;
}

export const Tag = ({ children, className, textValue, ...props }: TagProps) => <AriaTag
      {...props}
      textValue={textValue ?? (typeof children === "string" ? children : undefined)}
      className={composeRenderProps(className, (className, renderProps) =>
        tag({
          ...renderProps,
          isSelectable: renderProps.selectionMode !== "none",
          className,
        }),
      )}
    >
      {({ allowsRemoving }) => (
        <>
          <span className="truncate">{children}</span>
          {allowsRemoving && (
            <Button
              slot="remove"
              className="-mr-1 flex size-5 cursor-pointer items-center justify-center rounded-full outline-0 hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X aria-hidden className="size-3" />
            </Button>
          )}
        </>
      )}
    </AriaTag>;
