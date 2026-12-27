import { formatPrice } from "@/lib/utils";

/** A set of options, as full-width rows. Each: { id, label, detail, price }. */
export default function RadioCards({ name, legend, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="border-b border-forest/20">
        {options.map((option) => (
          <label
            key={option.id}
            className="flex cursor-pointer items-center gap-4 border-t border-forest/20 px-1 py-5 transition-colors duration-300 hover:bg-beige/60 has-focus-visible:outline-2 has-focus-visible:outline-forest"
          >
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="size-5 accent-forest focus-visible:outline-none"
            />
            <span className="grow">
              <span className="block text-lg">{option.label}</span>
              {option.detail && <span className="block">{option.detail}</span>}
            </span>
            {option.price !== undefined && (
              <span className="tabular-nums">{formatPrice(option.price)}</span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
