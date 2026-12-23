export const useScrollTo = () => {
  const route = useRoute();
  const router = useRouter();

  const getScrollBehavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const scrollToSection = (href: string) => {
    const behavior = getScrollBehavior();

    if (href === "#") {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const element = document.querySelector(href);
    if (element) {
      // Ukur baris <nav> utama (bottom sudah mencakup safe-area top) agar drawer mobile tidak ikut terhitung
      const navBottom = document
        .querySelector("header > nav")
        ?.getBoundingClientRect().bottom;
      const offset = navBottom && navBottom > 0 ? navBottom : 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = Math.max(0, elementPosition + window.scrollY - offset);

      window.scrollTo({
        top: offsetPosition,
        behavior,
      });
    }
  };

  const handleNavClick = (href: string) => {
    if (href === "/" || href === "#") {
      if (route.path === "/") {
        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      } else {
        router.push("/");
      }
      return;
    }

    if (href.startsWith("#")) {
      if (route.path === "/") {
        scrollToSection(href);
      } else {
        router.push("/" + href);
      }
    }
  };

  return { scrollToSection, handleNavClick };
};
