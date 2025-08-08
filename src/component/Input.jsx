import React, { useId } from "react";

const Input = React.forwardRef(function Input(
  {
    label,
    id,
    type = "text",
    className = "",
    ...props
  },
  ref
) {
  const autoId = useId();
  const inputId = id || autoId;

  return (
    <div className="w-full">
      {label && (
        <label
          className="inline-block mb-1 pl-1 text-sm font-medium text-gray-700"
          htmlFor={inputId}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-300 w-full ${className}`}
        {...props}
      />
    </div>
  );
});

export default Input;
