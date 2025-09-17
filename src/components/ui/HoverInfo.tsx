import { type PropsWithChildren, useState } from "react";

type HoverInfoProps = PropsWithChildren<{
  label: string | React.ReactNode;
}>;

export function HoverInfo({ label, children }: HoverInfoProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={() => setIsOpen(false)}
    >
      {children}
      {isOpen && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 z-50 bg-neutral-900 text-xs rounded-md px-2 py-1 text-white shadow-md whitespace-nowrap">
          {label}
        </div>
      )}
    </div>
  );
}

export default HoverInfo;
