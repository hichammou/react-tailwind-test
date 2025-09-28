import { cn } from "../lib/utils";

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg p-2 shadow-sm space-y-3">
      {children}
    </div>
  );
}

type CardElementProps = {
  children: React.ReactNode;
  className?: string;
};

export function CardHeader({ className, children }: CardElementProps) {
  return (
    <div className={cn("flex justify-between items-center", className)}>
      {children}
    </div>
  );
}
export function CardTitle({ className, children }: CardElementProps) {
  return (
    <div className={cn("text-neutral-600 text-xs font-medium", className)}>
      {children}
    </div>
  );
}

export function CardContent({ className, children }: CardElementProps) {
  return (
    <div className={cn("grid grid-cols-4 gap-x-2 *:w-full", className)}>
      {children}
    </div>
  );
}

export default Card;
