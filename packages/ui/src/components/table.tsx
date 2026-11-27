"use client";

import { ArrowUp, Check, Minus } from "lucide-react";
import {
  Cell as AriaCell,
  Checkbox,
  Collection,
  Column as AriaColumn,
  Row as AriaRow,
  Table as AriaTable,
  TableBody as AriaTableBody,
  TableHeader as AriaTableHeader,
  composeRenderProps,
  useTableOptions,
  type CellProps,
  type ColumnProps,
  type RowProps,
  type TableBodyProps,
  type TableHeaderProps,
  type TableProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const table = tv({
  extend: focusRing,
  base: "w-full min-w-xl border-separate border-spacing-x-0 border-spacing-y-2 text-left text-sm",
});

const column = tv({
  extend: focusRing,
  base: "cursor-default whitespace-nowrap px-5 pb-1 pt-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground",
  variants: { isFocusVisible: { true: "-outline-offset-2" } },
});

const row = tv({
  extend: focusRing,
  base: "group cursor-default outline-offset-[-2px] disabled:opacity-50",
});

const cell = tv({
  extend: focusRing,
  base: "bg-background px-5 py-4 tabular-nums outline-offset-[-2px] transition-colors first:rounded-l-2xl first:font-semibold last:rounded-r-2xl group-hover:bg-ink group-hover:text-paper group-selected:bg-ink group-selected:text-paper",
});

const box = tv({
  extend: focusRing,
  base: "flex size-5 items-center justify-center rounded-md border-2 border-foreground/30 bg-background text-primary-foreground transition-colors",
  variants: {
    isSelected: { true: "border-primary bg-primary" },
    isIndeterminate: { true: "border-primary bg-primary" },
  },
});

export const Table = ({ className, ...props }: TableProps) => (
  <div className="w-full overflow-x-auto rounded-3xl bg-muted px-2">
    <AriaTable
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        table({ ...renderProps, className }),
      )}
    />
  </div>
);

export const TableHeader = <T extends object>({
  columns,
  children,
  ...props
}: TableHeaderProps<T>) => {
  const { selectionBehavior, selectionMode, allowsDragging } =
    useTableOptions();
  return (
    <AriaTableHeader {...props} columns={columns}>
      {allowsDragging && <AriaColumn className={column()} />}
      {selectionBehavior === "toggle" && (
        <AriaColumn width={44} minWidth={44} className={column()}>
          {selectionMode === "multiple" && (
            <SelectionCheckbox slot="selection" />
          )}
        </AriaColumn>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaTableHeader>
  );
};

export const SelectionCheckbox = ({ slot }: { slot?: string }) => (
  <Checkbox slot={slot ?? null} aria-label="Select" className="flex">
    {({ isSelected, isIndeterminate, ...renderProps }) => (
      <div className={box({ isSelected, isIndeterminate, ...renderProps })}>
        {isIndeterminate ? (
          <Minus aria-hidden className="size-3.5" />
        ) : isSelected ? (
          <Check aria-hidden className="size-3.5" />
        ) : null}
      </div>
    )}
  </Checkbox>
);

export const Column = ({
  className,
  children,
  ...props
}: Omit<ColumnProps, "children"> & { children?: ColumnProps["children"] }) => (
  <AriaColumn
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      column({ ...renderProps, className }),
    )}
  >
    {composeRenderProps(children, (children, { allowsSorting, sortDirection }) => (
      <span className="flex items-center gap-1.5">
        {children}
        {allowsSorting && (
          <ArrowUp
            aria-hidden
            className={`size-3.5 transition-transform ${
              sortDirection === "descending" ? "rotate-180" : ""
            } ${sortDirection ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </span>
    ))}
  </AriaColumn>
);

export const TableBody = <T extends object>(props: TableBodyProps<T>) => (
  <AriaTableBody {...props} />
);

export const Row = <T extends object>({
  className,
  columns,
  children,
  ...props
}: RowProps<T>) => {
  const { selectionBehavior, allowsDragging } = useTableOptions();
  return (
    <AriaRow
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        row({ ...renderProps, className }),
      )}
    >
      {allowsDragging && <AriaCell className={cell()} />}
      {selectionBehavior === "toggle" && (
        <AriaCell className={cell()}>
          <SelectionCheckbox slot="selection" />
        </AriaCell>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaRow>
  );
};

export const Cell = ({ className, ...props }: CellProps) => (
  <AriaCell
    {...props}
    className={composeRenderProps(className, (className, renderProps) =>
      cell({ ...renderProps, className }),
    )}
  />
);
