import AppLink from "./AppLink";

/**
 * `trail` is a list of { label, href }; the current page has no href. On phones
 * it is only announced, since the page title follows directly below.
 */
export default function Breadcrumbs({ trail }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-x-2 py-5">
        {trail.map(({ label, href }, index) => (
          <li
            key={label}
            className={`flex gap-x-2 py-1 ${href ? "" : "max-sm:sr-only"}`}
          >
            {index > 0 && <span aria-hidden>/</span>}
            {href ? (
              <AppLink
                href={href}
                className="decoration-gold decoration-2 underline-offset-4 hover:underline"
              >
                {label}
              </AppLink>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
