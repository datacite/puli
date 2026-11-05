"use client";

import { useState } from "react";
import { useFieldArray } from "react-hook-form";
import { DocLink } from "@/components/datacite/DocLink";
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
        description="Size or duration of the resource."
        count={sizes.fields.length}
        max={REPEATABLE_CAPS.sizes}
        emptyLabel="Add Size"
        addLabel="Add another size"
        onAdd={() => sizes.append({ size: "" })}
        showItems={showSizes}
        onToggleShow={() => setShowSizes((v) => !v)}
      >
        {sizes.fields.map((field, index) => (
          <RepeatableItem
            key={field.id}
            className="p-3"
            onRemove={() => sizes.remove(index)}
          >
            <Input
              {...register(`sizes.${index}.size`)}
              placeholder="Size"
              aria-label="Size"
            />
          </RepeatableItem>
        ))}
      </RepeatableList>

      <RepeatableList
        title="Formats"
        description={
          <>
            Technical format (
            <DocLink href={DOC_LINKS.ianaMediaTypes}>IANA</DocLink>).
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
          <RepeatableItem
            key={field.id}
            className="p-3"
            onRemove={() => formats.remove(index)}
          >
            <Input
              {...register(`formats.${index}.format`)}
              placeholder="Format"
              aria-label="Format"
            />
          </RepeatableItem>
        ))}
      </RepeatableList>
    </div>
  );
}
