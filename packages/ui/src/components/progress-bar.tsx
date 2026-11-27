"use client";

import type { ReactNode } from "react";
import {
  Label,
  ProgressBar as AriaProgressBar,
  composeRenderProps,
  type ProgressBarProps as AriaProgressBarProps,
} from "react-aria-components";
import { tv } from "../lib";

const progressBar = tv({ base: "flex w-full flex-col gap-2" });

export interface ProgressBarProps
  extends Omit<AriaProgressBarProps, "children"> {
  label?: ReactNode;
  showValue?: boolean;
}

export const ProgressBar = ({
  label,
  showValue = true,
  className,
  ...props
}: ProgressBarProps) => (
  <AriaProgressBar
    {...props}
    className={composeRenderProps(className, (className) =>
      progressBar({ className }),
    )}
  >
    {({ percentage, valueText, isIndeterminate }) => (
      <>
        <div className="flex items-baseline justify-between gap-4 text-sm">
          {label && <Label className="font-medium">{label}</Label>}
          {showValue && !isIndeterminate && (
            <span className="text-muted-foreground tabular-nums">
              {valueText}
            </span>
          )}
        </div>
        <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-field">
          <div
            className={
              isIndeterminate
                ? "absolute inset-y-0 left-0 w-2/5 animate-indeterminate rounded-full bg-primary motion-reduce:animate-none"
                : "h-full rounded-full bg-primary transition-all"
            }
            style={isIndeterminate ? undefined : { width: `${percentage}%` }}
          />
        </div>
      </>
    )}
  </AriaProgressBar>
);
