import { cn } from "~/lib/utils";

type Props = {
  className?: string;
  children: string;
};

export default function Button({ className, children }: Props) {
  return (
    <button
      className={cn(
        "cursor-pointer text-[#85a1ff] text-xs font-bold hover:text-[#a3bcff] hover:underline",
        className
      )}
    >
      {children}
    </button>
  );
}
