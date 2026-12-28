export const THEME_STORAGE_KEY = "sinjaikab-theme";
export const LIGHT_THEME_COLOR = "#004129";
export const DARK_THEME_COLOR = "#111814";
export const THEME_INIT_SCRIPT = `try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='dark'){document.documentElement.classList.add('dark');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','${DARK_THEME_COLOR}');}}catch(e){}`;

let switchRafA = 0;
let switchRafB = 0;

export const useTheme = () => {
  const isDark = useState<boolean>("theme-is-dark", () => false);

  const setDarkClass = (dark: boolean) => {
    const root = document.documentElement;
    cancelAnimationFrame(switchRafA);
    cancelAnimationFrame(switchRafB);
    root.classList.add("theme-switching");
    root.classList.toggle("dark", dark);
    // Paksa style flush sebelum mengaktifkan ulang transisi hover/fokus
    void root.offsetHeight;
    switchRafA = requestAnimationFrame(() => {
      switchRafB = requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
  };

  const applyTheme = (dark: boolean) => {
    isDark.value = dark;
    if (!import.meta.client) return;
    setDarkClass(dark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // Abaikan bila penyimpanan lokal diblokir peramban
    }
  };

  const syncFromDom = () => {
    if (!import.meta.client) return;
    isDark.value = document.documentElement.classList.contains("dark");
  };

  const toggleTheme = () => {
    applyTheme(!isDark.value);
  };

  const listenToStorage = () => {
    if (!import.meta.client) return () => {};
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const dark = event.newValue === "dark";
      isDark.value = dark;
      setDarkClass(dark);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  };

  return { isDark, applyTheme, syncFromDom, toggleTheme, listenToStorage };
};
