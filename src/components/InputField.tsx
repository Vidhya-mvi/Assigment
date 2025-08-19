import React, { useState, useEffect } from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  loading?: boolean;
  clearable?: boolean;
}

const sizeClasses = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-lg",
  lg: "px-4 py-3 text-lg",
};

const variantClasses = {
  filled:
    "bg-gray-100 border border-gray-300 focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600",
  outlined:
    "border border-gray-400 focus:ring-2 focus:ring-blue-500 dark:border-gray-500",
  ghost:
    "bg-transparent border-b border-gray-400 focus:border-blue-500 dark:border-gray-500",
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
  type = "text",
  loading = false,
  clearable = false,
}) => {
  const [internalValue, setInternalValue] = useState(value ?? "");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (value !== undefined) setInternalValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    setInternalValue("");
    onChange?.({
      target: { value: "" },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <input
          value={internalValue}
          onChange={handleChange}
          type={inputType}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          className={`rounded-md w-full focus:outline-none pr-10
            ${sizeClasses[size]} 
            ${variantClasses[variant]} 
            ${disabled ? "bg-gray-200 cursor-not-allowed dark:bg-gray-600" : ""}
            ${invalid ? "border-red-500 focus:ring-red-500" : ""}
          `}
        />

   
        {loading && (
          <div className="absolute right-2 animate-spin border-2 border-gray-400 border-t-transparent rounded-full w-4 h-4"></div>
        )}

      
        {clearable && internalValue && !loading && type !== "password" && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            ✕
          </button>
        )}

        {type === "password" && !loading && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            {showPassword ? "*" : "^"}
          </button>
        )}
      </div>

      {invalid && errorMessage ? (
        <p className="text-sm text-red-600">{errorMessage}</p>
      ) : (
        helperText && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )
      )}
    </div>
  );
};
