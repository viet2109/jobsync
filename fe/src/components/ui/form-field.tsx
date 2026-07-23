import { FormMessage, Label } from "@/components/ui";
import type { ReactNode } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  error,
  hint,
  required,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children}
      {error ? (
        <FormMessage variant="error" role="alert">
          {error}
        </FormMessage>
      ) : hint ? (
        <FormMessage variant="muted">{hint}</FormMessage>
      ) : null}
    </div>
  );
}
