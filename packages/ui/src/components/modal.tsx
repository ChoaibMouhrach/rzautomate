"use client";

import {
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  composeRenderProps,
  type ModalOverlayProps as AriaModalOverlayProps,
} from "react-aria-components";
import { tv } from "../lib";

export const modalOverlay = tv({
  base: "fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center bg-black/40 p-4 text-center backdrop-blur-sm transition-opacity duration-200 ease-out entering:opacity-0 exiting:opacity-0 motion-reduce:transition-none",
});

export const modal = tv({
  base: "w-full max-w-md overflow-hidden rounded-3xl bg-background text-left align-middle text-foreground shadow-2xl transition-[opacity,scale] duration-200 ease-out entering:scale-95 entering:opacity-0 exiting:scale-95 exiting:opacity-0 motion-reduce:transition-none",
});

export interface ModalProps extends AriaModalOverlayProps {
  modalClassName?: string;
}

export const Modal = ({ className, modalClassName, children, ...props }: ModalProps) => (
  <AriaModalOverlay
    {...props}
    className={composeRenderProps(className, (className) =>
      modalOverlay({ className }),
    )}
  >
    <AriaModal
      className={composeRenderProps(modalClassName, (className) =>
        modal({ className }),
      )}
    >
      {children}
    </AriaModal>
  </AriaModalOverlay>
);
