type ToggleControlProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
};

export function ToggleControl({
  checked,
  onCheckedChange,
  disabled,
  id,
  className,
}: ToggleControlProps) {
  const baseClasses =
    "relative inline-flex h-5 w-9 items-center rounded-full focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:ring-offset-white";
  const enabledClasses = checked ? "bg-neutral-900" : "bg-neutral-200";
  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed"
    : "cursor-pointer";

  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled}
      disabled={disabled}
      onClick={() => !disabled && onCheckedChange(!checked)}
      className={[baseClasses, enabledClasses, disabledClasses, className]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        className={[
          "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow",
          checked ? "translate-x-4.5" : "translate-x-0.5",
        ].join(" ")}
      />
    </button>
  );
}

export default ToggleControl;
