export const moveToField = (id: string) => {
  const el = document.getElementById(id);
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ block: "center", behavior: "smooth" });
}
