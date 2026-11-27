"use client";

import type { HTMLAttributes } from "react";
import {
  Dialog as AriaDialog,
  DialogTrigger,
  Heading,
  Text,
  type DialogProps as AriaDialogProps,
} from "react-aria-components";
import { tv } from "../lib";

export const dialog = tv({
  base: "relative flex flex-col gap-4 p-6 outline-none",
});

export const Dialog = ({ className, ...props }: AriaDialogProps) => (
  <AriaDialog {...props} className={dialog({ className })} />
);

export const DialogHeader = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div {...props} className={["flex flex-col gap-1.5", className].filter(Boolean).join(" ")} />
);

export const DialogTitle = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
  <Heading
    slot="title"
    {...props}
    className={["text-xl font-semibold tracking-tight", className].filter(Boolean).join(" ")}
  />
);

export const DialogDescription = ({ className, ...props }: HTMLAttributes<HTMLElement>) => (
  <Text
    slot="description"
    {...props}
    className={["text-sm text-muted-foreground", className].filter(Boolean).join(" ")}
  />
);

export const DialogFooter = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    {...props}
    className={["flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end", className].filter(Boolean).join(" ")}
  />
);

export { DialogTrigger };
