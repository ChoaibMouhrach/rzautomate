"use client";

import { X } from "lucide-react";
import {
  Button,
  Text,
  UNSTABLE_Toast as AriaToast,
  UNSTABLE_ToastContent as ToastContent,
  UNSTABLE_ToastQueue as ToastQueue,
  UNSTABLE_ToastRegion as AriaToastRegion,
  composeRenderProps,
  type ToastRegionProps as AriaToastRegionProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

export interface ToastData {
  title: string;
  description?: string;
  variant?: "default" | "success" | "danger";
}

export const toastQueue = new ToastQueue<ToastData>({ maxVisibleToasts: 5 });

export const toast = tv({
  base: "flex w-80 items-start gap-3 rounded-2xl bg-background p-4 text-foreground shadow-xl outline-none",
  variants: {
    variant: {
      default: "",
      success: "bg-success text-success-foreground",
      danger: "bg-danger text-danger-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

export const ToastRegion = ({
  queue = toastQueue,
  className,
  ...props
}: Omit<AriaToastRegionProps<ToastData>, "queue" | "children"> & {
  queue?: typeof toastQueue;
}) => (
  <AriaToastRegion
    queue={queue}
    {...props}
    className={composeRenderProps(className, (className) =>
      ["fixed right-4 bottom-4 z-50 flex flex-col gap-2 outline-none", className].filter(Boolean).join(" "),
    )}
  >
    {({ toast: t }) => (
      <AriaToast toast={t} className={focusRing({ className: toast({ variant: t.content.variant }) })}>
        <ToastContent className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Text slot="title" className="text-sm font-semibold">
            {t.content.title}
          </Text>
          {t.content.description && (
            <Text slot="description" className="text-sm opacity-80">
              {t.content.description}
            </Text>
          )}
        </ToastContent>
        <Button
          slot="close"
          aria-label="Dismiss"
          className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none hover:bg-muted/30 focus-visible:outline-2 focus-visible:outline-ring pressed:bg-muted/50"
        >
          <X className="size-4" />
        </Button>
      </AriaToast>
    )}
  </AriaToastRegion>
);
