import { cn } from "../lib/utils";

type LabelProps = {
  showIcon?: boolean;
  className?: string;
  children: React.ReactNode;
};

function Label({ showIcon = false, className = "", children }: LabelProps) {
  return (
    <div className="flex items-center gap-1.5">
      {showIcon && <span className="size-4 bg-blue-900 rounded-full" />}
      {/* Content */}
      <h4 className={cn("font-medium", className)}>{children}</h4>
    </div>
  );
}

export default Label;
