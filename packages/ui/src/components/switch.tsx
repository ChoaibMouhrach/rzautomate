"use client";

import { Switch as AriaSwitch, composeRenderProps, type SwitchProps as AriaSwitchProps } from "react-aria-components";
import { focusRing, tv } from "../lib";

const track = tv({
  extend: focusRing,
  base: "flex h-6 w-10 shrink-0 items-center rounded-full border-2 border-foreground/30 bg-field transition-colors",
  variants: { isSelected: { true: "border-primary bg-primary", false: "group-hover:border-foreground/50" } },
});

const thumb = tv({
  base: "size-5 rounded-full bg-foreground shadow-sm transition-transform",
  variants: { isSelected: { true: "translate-x-4 bg-primary-foreground" } },
});

export interface SwitchProps extends Omit<AriaSwitchProps, "children"> {
  children?: React.ReactNode;
}

export const Switch = ({ children, className, ...props }: SwitchProps) => (
  <AriaSwitch
    {...props}
    className={composeRenderProps(className, (className) => `group flex items-center gap-3 text-sm data-[disabled]:opacity-50 ${className ?? ""}`)}
  >
    {({ isSelected, isFocusVisible }) => (
      <>
        <span className={track({ isSelected, isFocusVisible })}>
          <span className={thumb({ isSelected })} />
        </span>
        {children}
      </>
    )}
  </AriaSwitch>
);
