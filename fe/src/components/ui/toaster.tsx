import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
  XCircle,
} from "lucide-react";
import { Toaster as SonnerToaster, type ToasterProps } from "sonner";

function Toaster(props: ToasterProps) {
  return (
    <SonnerToaster
      position="top-right"
      richColors={false}
      closeButton
      gap={10}
      icons={{
        success: <CheckCircle2 className="size-5 text-success" />,
        error: <XCircle className="size-5 text-error" />,
        warning: <AlertTriangle className="size-5 text-warning" />,
        info: <Info className="size-5 text-info" />,
        loading: <Loader2 className="size-5 animate-spin text-primary" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            "!font-sans rounded-xl border border-border-default bg-surface shadow-lg p-4 flex items-start !gap-3 [&>*]:!m-0",
          title: "text-sm font-semibold !text-text-primary",
          description: "text-sm !text-text-secondary mt-0.5",
          actionButton:
            "!rounded-lg !bg-primary !text-on-primary !text-xs !font-medium !px-3 !py-1.5 hover:!bg-primary-hover transition-colors",
          cancelButton:
            "!rounded-lg !bg-surface-muted !text-text-secondary !text-xs !font-medium !px-3 !py-1.5 hover:!bg-surface-hover transition-colors",
          closeButton:
            "!border-border-default !bg-surface !text-text-tertiary hover:!text-text-primary",
          success: "!border-success/30 !bg-success-subtle",
          error: "!border-error/30 !bg-error-subtle",
          warning: "!border-warning/30 !bg-warning-subtle",
          info: "!border-info/30 !bg-info-subtle",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
