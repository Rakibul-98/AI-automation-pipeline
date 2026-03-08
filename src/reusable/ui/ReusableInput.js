export default function ReusableInput({
  label,
  value,
  onChange,
  className,
  ...props
}) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
        {label}:
      </label>
      <input
        className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        type="text"
        value={value}
        onChange={onChange}
        {...props}
      />
    </div>
  );
}
