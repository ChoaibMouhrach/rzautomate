import { DropZone } from "@rizonllc/rzds/drop-zone";
import { FileUp } from "lucide-react";
import { useState } from "react";
import { Button } from "@rizonllc/rzds/button";
import { FileTrigger, Text } from "react-aria-components";
import type { SectionMeta } from "../section";

export const meta: SectionMeta = {
  id: "file-upload",
  title: "File trigger and drop zone",
  group: "Forms",
  description: "Pick or drag in documents such as invoices and process maps.",
};

const Demo = () => {
  const [files, setFiles] = useState<string[]>(["Northwind-invoice-INV-2041.pdf"]);

  return (
    <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
      <div className="flex flex-col items-start gap-3">
        <FileTrigger
          acceptedFileTypes={["application/pdf", "image/png"]}
          allowsMultiple
          onSelect={(list) => setFiles(list ? Array.from(list).map((file) => file.name) : [])}
        >
          <Button variant="secondary">
            <FileUp aria-hidden className="size-4" />
            Choose invoices
          </Button>
        </FileTrigger>
        <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
          {files.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
      <DropZone onDrop={() => {}}>
        <FileUp aria-hidden className="size-6 text-primary" />
        <Text slot="label" className="font-medium">
          Drop your process map here
        </Text>
        <span className="text-muted-foreground">PDF, PNG or Miro export, up to 20 MB</span>
      </DropZone>
      <DropZone isDisabled className="sm:col-span-2">
        <Text slot="label" className="font-medium">
          Uploads are paused while the data room syncs
        </Text>
      </DropZone>
    </div>
  );
};

export default Demo;
