import { Checkbox, CheckboxGroup } from "@rizonllc/rzds/checkbox";
import { Radio, RadioGroup } from "@rizonllc/rzds/radio-group";
import { Switch } from "@rizonllc/rzds/switch";
import { useState } from "react";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "selection-controls",
  title: "Checkbox, radio and switch",
  group: "Forms",
  description: "Checkbox groups, radio groups and switches in default, selected, invalid and disabled states.",
};

const services = ["Lead generation", "Document processing", "CRM sync", "Support triage"];

const Demo = () => {
  const [all, setAll] = useState<string[]>(["Lead generation", "CRM sync"]);
  const allSelected = all.length === services.length;
  const someSelected = all.length > 0 && !allSelected;

  return (
    <div className="grid max-w-3xl gap-10 sm:grid-cols-2">
      <div className="flex flex-col gap-4">
        <Checkbox isIndeterminate={someSelected} isSelected={allSelected} onChange={(checked) => setAll(checked ? services : [])}>
          Select all services
        </Checkbox>
        <CheckboxGroup label="Services of interest" description="Choose everything you want scoped." value={all} onChange={setAll}>
          {services.map((service) => (
            <Checkbox key={service} value={service}>
              {service}
            </Checkbox>
          ))}
        </CheckboxGroup>
      </div>
      <CheckboxGroup label="Agreements" isInvalid errorMessage="Accept the data processing terms to continue.">
        <Checkbox value="dpa" isInvalid>
          I accept the data processing agreement
        </Checkbox>
        <Checkbox value="newsletter" isDisabled>
          Monthly automation digest (unavailable)
        </Checkbox>
      </CheckboxGroup>
      <RadioGroup label="Engagement model" defaultValue="retainer" description="You can switch after the first month.">
        <Radio value="project" description="Fixed scope, one-time build. From $4,500.">
          Project
        </Radio>
        <Radio value="retainer" description="Ongoing builds and support. $2,400 per month.">
          Retainer
        </Radio>
        <Radio value="audit" isDisabled description="Booked out until January.">
          Process audit
        </Radio>
      </RadioGroup>
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium">Notifications</p>
        <Switch defaultSelected>Email me when a workflow fails</Switch>
        <Switch>Weekly usage summary</Switch>
        <Switch isDisabled isSelected>
          Billing alerts (required)
        </Switch>
      </div>
      <RadioGroup label="Preferred contact" orientation="horizontal" defaultValue="email">
        <Radio value="email">Email</Radio>
        <Radio value="phone">Phone</Radio>
        <Radio value="slack">Slack</Radio>
      </RadioGroup>
    </div>
  );
};

export default Demo;
