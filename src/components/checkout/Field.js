/** Labelled input, or a select when `options` ([value, label]) are given. */
export default function Field({
  name,
  label,
  value,
  error,
  required,
  options,
  onChange,
  onBlur,
  className = "",
  ...props
}) {
  const id = `checkout-${name}`;
  const control = {
    id,
    name,
    value,
    required,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    onChange: (event) => onChange(name, event.target.value),
    onBlur: () => onBlur(name),
    className:
      "mt-1 block h-14 w-full border border-forest/50 px-4 text-lg transition-colors duration-300 hover:border-forest focus:border-forest focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest aria-invalid:border-clay aria-invalid:focus-visible:outline-clay",
    ...props,
  };

  return (
    <div className={className}>
      <label htmlFor={id}>
        {label}
        {required ? (
          <span aria-hidden className="text-clay">
            {" "}
            *
          </span>
        ) : (
          " (optional)"
        )}
      </label>
      {options ? (
        <select
          {...control}
          className={`select-arrow cursor-pointer pr-12 ${control.className}`}
        >
          {options.map(([id, text]) => (
            <option key={id} value={id}>
              {text}
            </option>
          ))}
        </select>
      ) : (
        <input type="text" {...control} />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-clay">
          {error}
        </p>
      )}
    </div>
  );
}
