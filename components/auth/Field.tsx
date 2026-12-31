import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";

type Props = ComponentProps<"input"> & {
  label: string;
  error?: string;
};

// One labelled input with its error message, reused by every form
export default function Field({ label, error, ...input }: Props) {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-neutral-600">{label}</span>
      <Input aria-invalid={!!error} className="h-9 rounded-none border-0 border-b border-neutral-300 bg-transparent px-0 shadow-none transition-colors focus-visible:border-b-2 focus-visible:border-neutral-950 focus-visible:ring-0 aria-invalid:border-red-600 aria-invalid:ring-0" {...input} />
      {error && <small role="alert" className="block text-red-700">{error}</small>}
    </label>
  );
}