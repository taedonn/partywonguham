export const useTheme = () => {
  const theme = useCookie<"light" | "dark" | undefined>("theme", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  const isDark = ref(false);
  onMounted(() => {
    isDark.value = document.documentElement.classList.contains("dark");
  });

  const toggleTheme = () => {
    isDark.value = document.documentElement.classList.toggle("dark");
    theme.value = isDark.value ? "dark" : "light";
  }

  return { isDark, toggleTheme };
}
