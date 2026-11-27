import { useState } from "react";
import type { Selection, SortDescriptor } from "react-aria-components";
import { Cell, Column, Row, Table, TableBody, TableHeader } from "@rzautomate/ui/table";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "table",
  title: "Table",
  group: "Navigation and data",
  description: "Sortable, selectable invoices table.",
};

interface Invoice {
  id: string;
  client: string;
  service: string;
  issued: string;
  amount: number;
  status: string;
}

const invoices: Invoice[] = [
  { id: "INV-2041", client: "Northwind Logistics", service: "Lead qualification", issued: "2026-10-28", amount: 2400, status: "Sent" },
  { id: "INV-2040", client: "Harbor & Pine Dental", service: "Patient intake automation", issued: "2026-10-21", amount: 3200, status: "Paid" },
  { id: "INV-2039", client: "Brightwell Accounting", service: "Invoice extraction", issued: "2026-10-14", amount: 1850, status: "Paid" },
  { id: "INV-2038", client: "Kestrel Solar", service: "Outbound enrichment", issued: "2026-10-07", amount: 2750, status: "Overdue" },
  { id: "INV-2037", client: "Maple & Co. Realty", service: "Weekly reporting", issued: "2026-09-30", amount: 900, status: "Paid" },
  { id: "INV-2036", client: "Atlas Freight", service: "Support triage", issued: "2026-09-23", amount: 4100, status: "Paid" },
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" });

const Demo = () => {
  const [selected, setSelected] = useState<Selection>(new Set(["INV-2040"]));
  const [sort, setSort] = useState<SortDescriptor>({ column: "issued", direction: "descending" });

  const rows = [...invoices].sort((a, b) => {
    const key = sort.column as keyof Invoice;
    const result = a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0;
    return sort.direction === "descending" ? -result : result;
  });

  return (
    <Table
      aria-label="Invoices"
      selectionMode="multiple"
      selectedKeys={selected}
      onSelectionChange={setSelected}
      sortDescriptor={sort}
      onSortChange={setSort}
      disabledKeys={["INV-2037"]}
    >
      <TableHeader>
        <Column id="id" isRowHeader allowsSorting>Invoice</Column>
        <Column id="client" allowsSorting>Client</Column>
        <Column id="service">Service</Column>
        <Column id="issued" allowsSorting>Issued</Column>
        <Column id="amount" allowsSorting>Amount</Column>
        <Column id="status">Status</Column>
      </TableHeader>
      <TableBody items={rows}>
        {(item) => (
          <Row id={item.id}>
            <Cell>{item.id}</Cell>
            <Cell>{item.client}</Cell>
            <Cell>{item.service}</Cell>
            <Cell>{item.issued}</Cell>
            <Cell>{money.format(item.amount)}</Cell>
            <Cell>{item.status}</Cell>
          </Row>
        )}
      </TableBody>
    </Table>
  );
};

export default Demo;
