import { useId, useRef, useState } from "react";
import { motion } from "motion/react";

const LABEL_TRANSITION = {
  duration: 0.24,
  ease: [0.4, 0, 0.2, 1] as const,
};

export interface AnimatedInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  icon?: React.ReactNode;
  autoComplete?: string;
}

export default function AnimatedInput({
  value,
  defaultValue = "",
  onChange,
  label,
  placeholder = "",
  disabled = false,
  className = "",
  inputClassName = "",
  labelClassName = "",
  icon,
  autoComplete,
}: AnimatedInputProps) {
  const inputId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const val = isControlled ? value : internalValue;
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const isFloating = !!val || isFocused;

  return (
    <div className={`relative flex items-center ${className}`}>
      {icon && (
        <span className="absolute top-1/2 left-3 -translate-y-1/2">{icon}</span>
      )}
      <input
        id={inputId}
        ref={inputRef}
        type="text"
        value={val}
        onChange={(e) => {
          if (!isControlled) setInternalValue(e.target.value);
          onChange?.(e.target.value);
        }}
        placeholder={isFloating ? placeholder : ""}
        disabled={disabled}
        autoComplete={autoComplete}
        className={`peer min-h-[44px] bg-secondary/40 text-foreground border-input focus:border-primary focus:ring-2 focus:ring-primary w-full rounded-md border px-3 py-2 text-sm transition outline-none ${
          icon ? "pl-10" : ""
        } ${inputClassName}`}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <motion.label
        htmlFor={inputId}
        className={`bg-card pointer-events-none absolute left-2 origin-left rounded-sm px-1 text-sm transition-colors ${
          isFloating ? "text-primary" : "text-muted-foreground"
        } ${labelClassName}`}
        animate={
          isFloating
            ? { y: -22, scale: 0.85 }
            : { y: 0, scale: 1 }
        }
        transition={LABEL_TRANSITION}
        style={{ zIndex: 2 }}
      >
        {label}
      </motion.label>
    </div>
  );
}
