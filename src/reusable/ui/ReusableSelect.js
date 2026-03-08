export const ReusableSelect = ({
  label,
  value,
  onChange,
  options,
  style = {},
  ...props
}) => (
  <div>
    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
      {label}
    </label>
    <select
      value={value}
      onChange={onChange}
      className="w-full border p-2 rounded"
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);
