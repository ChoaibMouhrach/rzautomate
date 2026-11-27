import { Button } from "@rzautomate/ui/button";
import { Checkbox } from "@rzautomate/ui/checkbox";
import { Form } from "@rzautomate/ui/form";
import { NumberField } from "@rzautomate/ui/number-field";
import { Radio, RadioGroup } from "@rzautomate/ui/radio-group";
import { Slider } from "@rzautomate/ui/slider";
import { Switch } from "@rzautomate/ui/switch";
import { TextField } from "@rzautomate/ui/text-field";
import { useState } from "react";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "booking-form",
  title: "Discovery call booking form",
  group: "Forms",
  description: "A composed form using Form, TextField, NumberField, RadioGroup, Slider, Switch and Checkbox with native validation.",
};

const Demo = () => {
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <Form
      className="max-w-xl"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted(String(data.get("email")));
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="name" label="Full name" placeholder="Amelia Brooks" isRequired />
        <TextField name="email" type="email" label="Work email" placeholder="amelia@northwindlogistics.com" isRequired />
      </div>
      <TextField name="company" label="Company" placeholder="Northwind Logistics" />
      <NumberField name="invoices" label="Invoices processed per month" defaultValue={400} minValue={0} suffix="invoices" />
      <RadioGroup name="service" label="What do you want to automate?" defaultValue="documents" isRequired>
        <Radio value="leads">Lead generation and outreach</Radio>
        <Radio value="documents">Document and invoice processing</Radio>
        <Radio value="support">Customer support triage</Radio>
      </RadioGroup>
      <Slider label="Budget" name="budget" defaultValue={8000} minValue={2000} maxValue={30000} step={500} formatValue={(value) => `$${value.toLocaleString("en-US")}`} />
      <Switch name="recording">Allow us to record the call for notes</Switch>
      <Checkbox name="terms" isRequired>
        I agree to be contacted about this request
      </Checkbox>
      <div className="flex items-center gap-4">
        <Button type="submit" size="lg">
          Book discovery call
        </Button>
        {submitted && <p className="text-sm text-muted-foreground">Confirmation sent to {submitted}.</p>}
      </div>
    </Form>
  );
};

export default Demo;
