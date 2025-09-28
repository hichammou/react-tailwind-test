import { cn } from "../lib/utils";

type ButtonProps = {
  className?: string;
  children?: React.ReactNode;
};

function Button({ children, className }: ButtonProps) {
  return (
    <button
      className={cn(
        "bg-blue-400 p-2 text-white font-medium rounded-lg hover:bg-blue-500 transition",
        className
      )}
    >
      {children}
    </button>
  );
}

export default Button;
