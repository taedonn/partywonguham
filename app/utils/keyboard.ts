export const isSubmitKey = (e: KeyboardEvent) =>
  e.key === "Enter"
  && !e.repeat
  && !e.defaultPrevented
  && !(e.target instanceof Element && e.target.closest("a, button, textarea"));
