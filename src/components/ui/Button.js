import AppLink from "./AppLink";

/**
 * Solid button, or a link when given an href. A sage layer rises behind the
 * label on hover and focus.
 */
export default function Button({ className = "", children, ...props }) {
  const Tag = props.href ? AppLink : "button";

  return (
    <Tag
      className={`group/button relative isolate inline-flex min-h-14 cursor-pointer items-center justify-center overflow-clip bg-forest px-8 text-center text-ivory transition-colors duration-500 hover:text-forest focus-visible:text-forest disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none ${className}`}
      {...props}
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 translate-y-full bg-sage transition-transform duration-500 ease-settle group-hover/button:translate-y-0 group-focus-visible/button:translate-y-0 motion-reduce:transition-none"
      />
      {children}
    </Tag>
  );
}
