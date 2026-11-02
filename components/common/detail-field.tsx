import parse from "html-react-parser";
import DOMPurify from "isomorphic-dompurify";

interface DetailFieldProps {
  label: string;
  value: React.ReactNode;
  className?: string;
}

export function DetailField({ label, value, className }: DetailFieldProps) {
  return (
    <div className={className}>
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="font-medium">
        {typeof value === "string" ? parse(DOMPurify.sanitize(value)) : value}
      </div>
    </div>
  );
}
