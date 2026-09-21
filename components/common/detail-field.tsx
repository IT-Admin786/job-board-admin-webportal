interface DetailFieldProps {
  label: string;
  value: React.ReactNode;
  className?: string;
}

export function DetailField({ label, value, className }: DetailFieldProps) {
  const renderedValue =
    typeof value === "string" && value.includes("\n") ? (
      <ul className="list-disc pl-4">
        {value
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line, index) => (
            <li key={index}>{line}</li>
          ))}
      </ul>
    ) : (
      value
    );

  return (
    <div className={className}>
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="font-medium">{renderedValue}</div>
    </div>
  );
}
