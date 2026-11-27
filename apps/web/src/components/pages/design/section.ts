import type { ComponentType } from "react";

export interface SectionMeta {
  id: string;
  title: string;
  group: string;
  description: string;
}

export interface SectionModule {
  meta: SectionMeta;
  default: ComponentType;
}
