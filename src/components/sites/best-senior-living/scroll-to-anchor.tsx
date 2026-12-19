"use client";

import { useEffect } from "react";

// Scrolls to a section on load, e.g. /communities?key=all-care-types → #care-types.
export function ScrollToAnchor({ id }: { id: string }) {
  useEffect(() => {
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 50);
    return () => clearTimeout(t);
  }, [id]);
  return null;
}
