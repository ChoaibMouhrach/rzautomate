"use client";

import { Form as AriaForm, type FormProps } from "react-aria-components";

export type { FormProps };

export const Form = ({ className, ...props }: FormProps) => <AriaForm {...props} className={`flex flex-col gap-6 ${className ?? ""}`} />;
