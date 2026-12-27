"use client";

import Link from "next/link";
import { scrollToId } from "@/lib/scroll";

/**
 * next/link, plus smooth scrolling when the target is on the current page.
 * Other websites open in a new tab.
 */
export default function AppLink({ href, onClick, ...props }) {
  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        {...props}
      />
    );
  }

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        const [path, id] = href.split("#");
        const plainClick =
          !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
        if (
          id &&
          plainClick &&
          (path === "" || path === window.location.pathname)
        ) {
          event.preventDefault();
          window.history.pushState(null, "", `#${id}`);
          scrollToId(id);
        }
      }}
      {...props}
    />
  );
}
