import { cn } from "@/lib/utils";

interface BrassDividerProps {
  className?: string;
  width?: "sm" | "md" | "lg" | "full";
}

const widthMap = {
  sm: "w-12",
  md: "w-20",
  lg: "w-32",
  full: "w-full",
};

export function BrassDivider({ className, width = "md" }: BrassDividerProps) {
  return (
    <div
      className={cn(
        "h-[1px] brass-gradient",
        widthMap[width],
        className
      )}
    />
  );
}
