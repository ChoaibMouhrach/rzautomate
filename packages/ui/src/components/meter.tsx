"use client";

import type { ReactNode } from "react";
import {
  Label,
  Meter as AriaMeter,
  composeRenderProps,
  type MeterProps as AriaMeterProps,
} from "react-aria-components";
import { tv } from "../lib";

const meter = tv({ base: "flex w-full flex-col gap-2" });

const fill = tv({
  base: "h-full rounded-full transition-all",
  variants: {
    tone: {
      primary: "bg-primary",
      success: "bg-success",
      warning: "bg-warning",
      danger: "bg-danger",
    },
  },
  defaultVariants: { tone: "primary" },
});

export interface MeterProps extends Omit<AriaMeterProps, "children"> {
  label?: ReactNode;
  showValue?: boolean;
  tone?: "primary" | "success" | "warning" | "danger";
}

export const Meter = ({
  label,
  showValue = true,
  tone,
  className,
  ...props
}: MeterProps) => (
  <AriaMeter
    {...props}
    className={composeRenderProps(className, (className) =>
      meter({ className }),
    )}
  >
    {({ percentage, valueText }) => (
      <>
        <div className="flex items-baseline justify-between gap-4 text-sm">
          {label && <Label className="font-medium">{label}</Label>}
          {showValue && (
            <span className="text-muted-foreground tabular-nums">
              {valueText}
            </span>
          )}
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-field">
          <div className={fill({ tone })} style={{ width: `${percentage}%` }} />
        </div>
      </>
    )}
  </AriaMeter>
);
