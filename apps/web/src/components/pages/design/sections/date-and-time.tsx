import { useState } from "react";
import type { DateRange, DateValue, TimeValue } from "react-aria-components";
import { Calendar, RangeCalendar } from "@rzautomate/ui/calendar";
import { DateField, TimeField } from "@rzautomate/ui/date-field";
import { DatePicker } from "@rzautomate/ui/date-picker";
import { DateRangePicker } from "@rzautomate/ui/date-range-picker";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "date-and-time",
  title: "Dates and times",
  group: "Date and time",
  description:
    "Calendar, RangeCalendar, DateField, TimeField, DatePicker and DateRangePicker for booking calls, invoice due dates and campaign windows.",
};

const isWeekend = (date: DateValue) => {
  const day = date.toDate("UTC").getUTCDay();
  return day === 0 || day === 6;
};

const isHoliday = (date: DateValue) =>
  isWeekend(date) || (date.month === 12 && (date.day === 25 || date.day === 26));

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => <div className="flex flex-col gap-3">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      {children}
    </div>;

const formatDate = (value: DateValue | null) =>
  value ? value.toDate("UTC").toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" }) : "none yet";

const formatRange = (value: DateRange | null) =>
  value ? `${formatDate(value.start)} to ${formatDate(value.end)}` : "none yet";

const formatTime = (value: TimeValue | null) =>
  value ? `${String(value.hour).padStart(2, "0")}:${String(value.minute).padStart(2, "0")}` : "none yet";

const CallBooking = () => {
  const [date, setDate] = useState<DateValue | null>(null);
  const [time, setTime] = useState<TimeValue | null>(null);
  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-muted/40 p-6 sm:flex-row">
      <Calendar
        aria-label="Discovery call date"
        value={date}
        onChange={setDate}
        isDateUnavailable={isWeekend}
        description="Weekends are unavailable."
      />
      <div className="flex flex-1 flex-col gap-4">
        <TimeField
          label="Call time (CET)"
          value={time}
          onChange={setTime}
          hourCycle={24}
          description="30-minute discovery call with Sarah Whitfield."
        />
        <p className="text-sm">
          Booking: <span className="font-medium">{formatDate(date)}</span> at{" "}
          <span className="font-medium">{formatTime(time)}</span>
        </p>
      </div>
    </div>
  );
};

const CampaignWindow = () => {
  const [range, setRange] = useState<DateRange | null>(null);
  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-muted/40 p-6 sm:flex-row">
      <RangeCalendar
        aria-label="Outbound campaign window"
        value={range}
        onChange={setRange}
        isDateUnavailable={isHoliday}
      />
      <p className="text-sm sm:self-center">
        Q1 lead gen campaign for Northwind Logistics:{" "}
        <span className="font-medium">{formatRange(range)}</span>
      </p>
    </div>
  );
};

const Demo = () => <div className="flex flex-col gap-10">
      <Block title="Calendar: booking a discovery call">
        <CallBooking />
      </Block>
      <Block title="RangeCalendar: campaign window">
        <CampaignWindow />
      </Block>
      <Block title="DateField">
        <div className="grid gap-4 sm:grid-cols-2">
          <DateField label="Invoice due date" description="Invoice INV-2041, Brightpath Dental, $2,400" isRequired />
          <DateField label="Contract start" isDisabled description="Locked after signature" />
          <DateField
            label="Go-live date"
            isInvalid
            errorMessage="Go-live must fall on a weekday."
          />
          <DateField label="Kickoff with date and time" granularity="minute" />
        </div>
      </Block>
      <Block title="TimeField">
        <div className="grid gap-4 sm:grid-cols-2">
          <TimeField label="Workflow run time" description="Daily lead enrichment job" />
          <TimeField label="Support hours end" hourCycle={24} isDisabled />
          <TimeField label="Standup time" isInvalid errorMessage="Pick a time between 09:00 and 17:00." />
        </div>
      </Block>
      <Block title="DatePicker">
        <div className="grid gap-4 sm:grid-cols-2">
          <DatePicker label="Invoice due date" isRequired description="Net 30 terms apply" />
          <DatePicker label="Delivery date" isDateUnavailable={isWeekend} description="Weekends are unavailable" />
          <DatePicker label="Renewal date" isDisabled />
          <DatePicker label="Review meeting" isInvalid errorMessage="Choose a date after the kickoff." />
        </div>
      </Block>
      <Block title="DateRangePicker">
        <div className="grid gap-4 sm:grid-cols-2">
          <DateRangePicker label="Campaign dates" description="Spring outreach for Harbor and Pine Realty" />
          <DateRangePicker label="Billing period" isDateUnavailable={isHoliday} />
          <DateRangePicker label="Retainer term" isDisabled />
          <DateRangePicker label="Pilot window" isInvalid errorMessage="Pilots cannot exceed 30 days." />
        </div>
      </Block>
    </div>;

export default Demo;
