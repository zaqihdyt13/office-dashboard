const Input = ({
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  disabled = false,
  className = "",
  ...props
}) => {
  const baseStyles =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400";

  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={`${baseStyles} ${className}`}
      {...props}
    />
  );
};

export default Input;
