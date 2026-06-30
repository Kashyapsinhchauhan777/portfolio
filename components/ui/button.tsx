import { cn } from "@/lib/utils";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function Button({
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-full bg-primary px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}