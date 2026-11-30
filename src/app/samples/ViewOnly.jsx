"use client";

import { useEffect } from "react";

/**
 * Makes sample pages view-only: links, buttons, forms and inputs do nothing,
 * so people can only look and scroll. (Only adds listeners; never changes the DOM.)
 */
export default function ViewOnly() {
  useEffect(() => {
    const blockClick = (e) => {
      if (e.target.closest("a, button, [role=button], input[type=submit], label")) e.preventDefault();
    };
    const blockFocus = (e) => {
      if (e.target.closest("input, textarea, select")) e.preventDefault();
    };
    const blockSubmit = (e) => e.preventDefault();

    document.addEventListener("click", blockClick, true);
    document.addEventListener("mousedown", blockFocus, true);
    document.addEventListener("submit", blockSubmit, true);
    return () => {
      document.removeEventListener("click", blockClick, true);
      document.removeEventListener("mousedown", blockFocus, true);
      document.removeEventListener("submit", blockSubmit, true);
    };
  }, []);

  return null;
}
