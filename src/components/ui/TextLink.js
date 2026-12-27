import AppLink from "./AppLink";

/**
 * Underlined link, or a button when there is no href. The gold rule is
 * decorative; the solid one underneath keeps the link recognisable, since gold
 * on ivory is too faint to carry that alone.
 */
export default function TextLink({ className = "", children, ...props }) {
  const Tag = props.href ? AppLink : "button";

  return (
    <Tag
      className={`group/link relative inline-flex cursor-pointer items-center gap-2 py-2 disabled:cursor-default disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
      <span aria-hidden className="absolute inset-x-0 bottom-1 h-px bg-current" />
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-1 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-settle group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100 motion-reduce:transition-none"
      />
    </Tag>
  );
}
