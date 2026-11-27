"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  Calendar as AriaCalendar,
  CalendarCell as AriaCalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  Heading,
  RangeCalendar as AriaRangeCalendar,
  Text,
  composeRenderProps,
  type CalendarCellProps,
  type CalendarProps as AriaCalendarProps,
  type DateValue,
  type RangeCalendarProps as AriaRangeCalendarProps,
} from "react-aria-components";
import { focusRing, tv } from "../lib";

const calendar = tv({ base: "flex w-fit max-w-full flex-col gap-3 text-foreground" });

const navButton = tv({
  extend: focusRing,
  base: "inline-flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-foreground/8 pressed:bg-foreground/12 disabled:cursor-default disabled:opacity-50",
});

const cell = tv({
  extend: focusRing,
  base: "flex size-10 cursor-pointer items-center justify-center rounded-full text-sm tabular-nums transition-colors outline-offset-0",
  variants: {
    isHovered: { true: "bg-foreground/8" },
    isPressed: { true: "bg-foreground/12" },
    isSelected: { true: "bg-primary text-primary-foreground" },
    isOutsideMonth: { true: "hidden" },
    isDisabled: { true: "cursor-default opacity-30" },
    isUnavailable: {
      true: "cursor-default text-muted-foreground/60 line-through",
    },
    isToday: { true: "bg-primary/10 font-semibold text-primary" },
    isInvalid: { true: "bg-danger text-danger-foreground" },
  },
  compoundVariants: [
    { isSelected: true, isToday: true, className: "text-primary-foreground" },
    { isUnavailable: true, isSelected: true, className: "bg-danger text-danger-foreground" },
  ],
});

const CalendarHeader = () => <header className="flex items-center justify-between gap-2">
      <Button slot="previous" className={({ isFocusVisible }) => navButton({ isFocusVisible })}>
        <ChevronLeft aria-hidden className="size-4" />
      </Button>
      <Heading className="text-sm font-semibold" />
      <Button slot="next" className={({ isFocusVisible }) => navButton({ isFocusVisible })}>
        <ChevronRight aria-hidden className="size-4" />
      </Button>
    </header>;

export const CalendarCell = ({ className, ...props }: CalendarCellProps) => <AriaCalendarCell
      {...props}
      className={composeRenderProps(className, (className, renderProps) =>
        cell({
          isHovered: renderProps.isHovered && !renderProps.isSelected,
          isPressed: renderProps.isPressed && !renderProps.isSelected,
          isSelected: renderProps.isSelected && !renderProps.isSelectionStart && !renderProps.isSelectionEnd,
          isOutsideMonth: renderProps.isOutsideMonth,
          isDisabled: renderProps.isDisabled,
          isUnavailable: renderProps.isUnavailable,
          isToday: renderProps.isToday,
          isInvalid: renderProps.isInvalid && renderProps.isSelected,
          isFocusVisible: renderProps.isFocusVisible,
          className,
        }),
      )}
    />;

const CalendarBody = () => <CalendarGrid className="border-separate border-spacing-y-1">
      <CalendarGridHeader>
        {(day) => (
          <CalendarHeaderCell className="size-10 text-xs font-medium text-muted-foreground">
            {day}
          </CalendarHeaderCell>
        )}
      </CalendarGridHeader>
      <CalendarGridBody>
        {(date) => <CalendarCell date={date} />}
      </CalendarGridBody>
    </CalendarGrid>;

export interface CalendarProps<T extends DateValue>
  extends Omit<AriaCalendarProps<T>, "children"> {
  description?: ReactNode;
  errorMessage?: ReactNode;
}

export const Calendar = <T extends DateValue>({
  className,
  description,
  errorMessage,
  ...props
}: CalendarProps<T>) => <AriaCalendar
      {...props}
      className={composeRenderProps(className, (className) => calendar({ className }))}
    >
      <CalendarHeader />
      <CalendarBody />
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {errorMessage && (
        <Text slot="errorMessage" className="text-sm text-danger">
          {errorMessage}
        </Text>
      )}
    </AriaCalendar>;

export interface RangeCalendarProps<T extends DateValue>
  extends Omit<AriaRangeCalendarProps<T>, "children"> {
  description?: ReactNode;
  errorMessage?: ReactNode;
}

export const RangeCalendar = <T extends DateValue>({
  className,
  description,
  errorMessage,
  ...props
}: RangeCalendarProps<T>) => <AriaRangeCalendar
      {...props}
      className={composeRenderProps(className, (className) => calendar({ className }))}
    >
      <CalendarHeader />
      <CalendarGrid className="border-separate border-spacing-y-1">
        <CalendarGridHeader>
          {(day) => (
            <CalendarHeaderCell className="size-10 text-xs font-medium text-muted-foreground">
              {day}
            </CalendarHeaderCell>
          )}
        </CalendarGridHeader>
        <CalendarGridBody>
          {(date) => <RangeCalendarCell date={date} />}
        </CalendarGridBody>
      </CalendarGrid>
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {errorMessage && (
        <Text slot="errorMessage" className="text-sm text-danger">
          {errorMessage}
        </Text>
      )}
    </AriaRangeCalendar>;

const rangeCell = tv({
  base: "group flex size-10 items-center justify-center outline-0",
  variants: {
    isOutsideMonth: { true: "hidden" },
    band: {
      none: "",
      middle: "bg-primary/15",
      start: "bg-[linear-gradient(to_right,transparent_50%,color-mix(in_oklab,var(--primary)_15%,transparent)_50%)]",
      end: "bg-[linear-gradient(to_left,transparent_50%,color-mix(in_oklab,var(--primary)_15%,transparent)_50%)]",
    },
  },
});

const rangeDay = tv({
  base: "flex size-10 cursor-pointer items-center justify-center rounded-full text-sm tabular-nums transition-colors group-data-[focus-visible]:outline-2 group-data-[focus-visible]:outline-ring",
  variants: {
    isHovered: { true: "bg-foreground/8" },
    isPressed: { true: "bg-foreground/12" },
    isEdge: { true: "bg-primary text-primary-foreground" },
    isDisabled: { true: "cursor-default opacity-30" },
    isUnavailable: {
      true: "cursor-default text-muted-foreground/60 line-through",
    },
    isToday: { true: "bg-primary/10 font-semibold text-primary" },
  },
  compoundVariants: [
    { isEdge: true, isToday: true, className: "text-primary-foreground" },
    { isEdge: true, isUnavailable: true, className: "bg-danger text-danger-foreground" },
  ],
});

const RangeCalendarCell = ({ className, ...props }: CalendarCellProps) => <AriaCalendarCell
      {...props}
      className={composeRenderProps(className, (className, renderProps) => {
        const { isSelected, isSelectionStart, isSelectionEnd } = renderProps;
        const band = !isSelected
          ? "none"
          : isSelectionStart && isSelectionEnd
            ? "none"
            : isSelectionStart
              ? "start"
              : isSelectionEnd
                ? "end"
                : "middle";
        return rangeCell({ band, isOutsideMonth: renderProps.isOutsideMonth, className });
      })}
    >
      {(renderProps) => (
        <span
          className={rangeDay({
            isHovered: renderProps.isHovered && !renderProps.isSelected,
            isPressed: renderProps.isPressed && !renderProps.isSelected,
            isEdge: renderProps.isSelectionStart || renderProps.isSelectionEnd,
            isDisabled: renderProps.isDisabled,
            isUnavailable: renderProps.isUnavailable,
            isToday: renderProps.isToday,
          })}
        >
          {renderProps.formattedDate}
        </span>
      )}
    </AriaCalendarCell>;

export { CalendarBody, CalendarHeader, RangeCalendarCell };
