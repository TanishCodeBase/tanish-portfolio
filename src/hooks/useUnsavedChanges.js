// ─── Unsaved Changes Protection Hook ───
// Warns user on page refresh and route navigation if there are unsaved changes.

import { useEffect, useCallback } from "react";
import { useBeforeUnload } from "react-router-dom";

export function useUnsavedChanges(isDirty) {
  // Browser refresh/close warning
  useBeforeUnload(
    useCallback(
      (e) => {
        if (isDirty) {
          e.preventDefault();
        }
      },
      [isDirty]
    )
  );

  // Also handle the native beforeunload for extra safety
  useEffect(() => {
    const handler = (e) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [isDirty]);
}
