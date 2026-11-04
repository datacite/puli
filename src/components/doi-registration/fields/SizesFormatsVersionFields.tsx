"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { DocLink } from "@/components/datacite/DocLink";
import { FormField } from "@/components/datacite/FormField";
import { Input } from "@/components/ui/input";
import { DOC_LINKS, REPEATABLE_CAPS } from "../constants";
import { useDoiForm } from "../form-context";
import { RepeatableItem, RepeatableList } from "../RepeatableList";

export function SizesFormatsVersionFields() {
  const form = useDoiForm();
  const { register } = form;
  const sizes = useFieldArray({ control: form.control, name: "sizes" });
  const formats = useFieldArray({ control: form.control, name: "formats" });
  const [showSizes, setShowSizes] = useState(true);
  const [showFormats, setShowFormats] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <RepeatableList
        title="Sizes"
        description="Size (e.g. bytes, pages, inches, etc.) or duration (extent), e.g. hours, minutes, days, etc., of the resource."
        count={sizes.fields.length}
        max={REPEATABLE_CAPS.sizes}
        emptyLabel="Add Size"
        addLabel="Add another size"
        onAdd={() => sizes.append({ size: "" })}
        showItems={showSizes}
        onToggleShow={() => setShowSizes((v) => !v)}
      >
        {sizes.fields.map((field, index) => (
          <RepeatableItem key={field.id} onRemove={() => sizes.remove(index)}>
            <FormField label="Size">
              <Input {...register(`sizes.${index}.size`)} placeholder="Size" />
            </FormField>
          </RepeatableItem>
        ))}
      </RepeatableList>

      <RepeatableList
        title="Formats"
        description={
          <>
            Technical format of the resource. The default format scheme is
            provided by the{" "}
            <DocLink href={DOC_LINKS.ianaMediaTypes}>IANA Media Types</DocLink>.
            Enter plain text in this demo.
          </>
        }
        count={formats.fields.length}
        max={REPEATABLE_CAPS.formats}
        emptyLabel="Add Format"
        addLabel="Add another format"
        onAdd={() => formats.append({ format: "" })}
        showItems={showFormats}
        onToggleShow={() => setShowFormats((v) => !v)}
      >
        {formats.fields.map((field, index) => (
          <RepeatableItem key={field.id} onRemove={() => formats.remove(index)}>
            <FormField label="Format">
              <Input
                {...register(`formats.${index}.format`)}
                placeholder="Format"
              />
            </FormField>
          </RepeatableItem>
        ))}
      </RepeatableList>

      <FormField
        id="version"
        label="Version"
        description="The version number of the resource."
      >
        <Input id="version" {...register("version")} placeholder="Version" />
      </FormField>
    </div>
  );
}
