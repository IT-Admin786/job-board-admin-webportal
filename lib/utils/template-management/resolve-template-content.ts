type ReplaceFieldsInTemplateOptions<DataType extends object> = {
  html: string;
  data: DataType;
  getFormattedValue: (key: keyof DataType, data: DataType) => string;
};
/**
 * Resolves `FieldChip` placeholder nodes (e.g. the "Job Title" chip inserted
 * for the `title` field path) inside template HTML against real job data,
 * replacing each chip with its resolved value (or a bracketed fallback using
 * the chip's label, when the data isn't available).
 */
export function replaceFieldsInTemplate<DataType extends object>({
  html,
  data,
  getFormattedValue,
}: ReplaceFieldsInTemplateOptions<DataType>): string {
  if (typeof window === "undefined" || !html) {
    return html;
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  doc.querySelectorAll("span[data-field-path]").forEach((chip) => {
    const fieldKey = chip.getAttribute("data-field-path");

    const isFieldKeyInData = fieldKey !== null && fieldKey in data;
    let text = `[${chip.textContent}]`;

    if (isFieldKeyInData) {
      const value = isFieldKeyInData
        ? getFormattedValue(fieldKey as keyof DataType, data)
        : undefined;

      if (value) {
        text = value;
      }
    }

    chip.replaceWith(doc.createTextNode(text));
  });

  return doc.body.innerHTML;
}
