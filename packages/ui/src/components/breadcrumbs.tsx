"use client";

import { ChevronRight } from "lucide-react";
import {
  Breadcrumb as AriaBreadcrumb,
  Breadcrumbs as AriaBreadcrumbs,
  Link as AriaLink,
  composeRenderProps,
  type BreadcrumbProps,
  type BreadcrumbsProps,
  type LinkProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const link = tv({
  extend: focusRing,
  base: "rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground",
  variants: {
    isCurrent: { true: "font-medium text-foreground" },
    isDisabled: { true: "pointer-events-none" },
  },
});

export const Breadcrumbs = <T extends object>({
  className,
  ...props
}: BreadcrumbsProps<T>) => (
  <AriaBreadcrumbs
    {...props}
    className={tv({ base: "flex flex-wrap items-center gap-1.5" })({
      className,
    })}
  />
);

export const Breadcrumb = ({
  className,
  children,
  ...props
}: BreadcrumbProps) => (
  <AriaBreadcrumb
    {...props}
    className={composeRenderProps(className, (className) =>
      tv({ base: "flex items-center gap-1.5" })({ className }),
    )}
  >
    {composeRenderProps(children, (children, { isCurrent }) => (
      <>
        {children}
        {!isCurrent && (
          <ChevronRight aria-hidden className="size-4 text-muted-foreground" />
        )}
      </>
    ))}
  </AriaBreadcrumb>
);

export const BreadcrumbLink = ({ className, ...props }: LinkProps) => (
  <AriaLink
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      link({ ...renderProps, className }),
    )}
  />
);
