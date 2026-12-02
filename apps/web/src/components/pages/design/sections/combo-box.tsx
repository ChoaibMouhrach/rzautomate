import { useAsyncList } from "react-aria-components";
import { ComboBox, ComboBoxItem } from "@rizonllc/rzds/combo-box";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "combo-box",
  title: "ComboBox",
  group: "Collections",
  description: "A text input with a filtered list of suggestions, including a server-backed async search.",
};

const clients = [
  { id: "northwind", name: "Northwind Logistics", contact: "elena.ruiz@northwind.co" },
  { id: "brightpath", name: "Brightpath Dental", contact: "office@brightpathdental.com" },
  { id: "halcyon", name: "Halcyon Legal Group", contact: "j.whitfield@halcyonlegal.com" },
  { id: "meridian", name: "Meridian Property Management", contact: "ops@meridianpm.com" },
  { id: "verdant", name: "Verdant Home Services", contact: "sam@verdanthome.io" },
  { id: "kestrel", name: "Kestrel Insurance Brokers", contact: "claims@kestrelins.com" },
];

const searchClients = (query: string, signal: AbortSignal) =>
  new Promise<typeof clients>((resolve, reject) => {
    const timer = setTimeout(
      () =>
        resolve(
          clients.filter((client) =>
            client.name.toLowerCase().includes(query.toLowerCase()),
          ),
        ),
      450,
    );
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });

const AsyncClientSearch = () => {
  const list = useAsyncList<(typeof clients)[number]>({
    getKey: (client) => client.id,
    load: async ({ signal, filterText }) => ({
      items: await searchClients(filterText ?? "", signal),
    }),
  });

  return (
    <ComboBox
      label="Search clients (async)"
      description="Results load from the server as you type."
      placeholder="Type a company name"
      items={list.items}
      inputValue={list.filterText}
      onInputChange={list.setFilterText}
      emptyState={list.isLoading ? "Searching..." : "No clients match that name"}
    >
      {(client) => (
        <ComboBoxItem id={client.id} description={client.contact}>
          {client.name}
        </ComboBoxItem>
      )}
    </ComboBox>
  );
};

const Demo = () => (
  <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
    <ComboBox
      label="Client"
      description="Start typing to filter."
      placeholder="Pick a client"
      defaultItems={clients}
      defaultValue="halcyon"
    >
      {(client) => (
        <ComboBoxItem id={client.id} description={client.contact}>
          {client.name}
        </ComboBoxItem>
      )}
    </ComboBox>

    <AsyncClientSearch />

    <ComboBox
      label="Invoice owner"
      placeholder="Pick a client"
      defaultItems={clients}
      isInvalid
      errorMessage="Every invoice needs an owner."
    >
      {(client) => <ComboBoxItem id={client.id}>{client.name}</ComboBoxItem>}
    </ComboBox>

    <ComboBox
      label="Referral partner"
      isDisabled
      placeholder="Unavailable on the Starter plan"
      defaultItems={clients}
    >
      {(client) => <ComboBoxItem id={client.id}>{client.name}</ComboBoxItem>}
    </ComboBox>
  </div>
);

export default Demo;
