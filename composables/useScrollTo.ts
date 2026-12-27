export const getHeaderBottomOffset = (): number => {
  const nav = document.querySelector("header > nav");
  const header = document.querySelector("header");
  const drawerOpen = Boolean(document.getElementById("mobile-nav-panel"));

  if (!drawerOpen && header) {
    const bottom = header.getBoundingClientRect().bottom;
    if (bottom > 0) return Math.ceil(bottom);
  }

  if (nav) {
    const bottom = nav.getBoundingClientRect().bottom;
    if (bottom > 0) return Math.ceil(bottom) + 1;
  }

  return window.matchMedia("(min-width: 768px)").matches ? 106 : 65;
};

export const useScrollTo = () => {
  const route = useRoute();
  const router = useRouter();

  const getScrollBehavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  const scrollToSection = (href: string) => {
    const behavior = getScrollBehavior();

    if (href === "#") {
      if (window.location.hash) {
        window.history.replaceState(window.history.state, "", route.path);
      }
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const element = document.querySelector<HTMLElement>(href);
    if (element) {
      const offset = getHeaderBottomOffset();
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = Math.max(0, elementPosition + window.scrollY - offset);

      // Pertahankan window.history.state agar Vue Router tidak mereset atau menimpa scroll
      if (window.location.hash !== href) {
        window.history.replaceState(window.history.state, "", href);
      }
      window.scrollTo({
        top: offsetPosition,
        behavior,
      });

      const hadTabIndex = element.hasAttribute("tabindex");
      if (!hadTabIndex) {
        element.setAttribute("tabindex", "-1");
        element.addEventListener("blur", () => element.removeAttribute("tabindex"), { once: true });
      }
      element.focus({ preventScroll: true });
    }
  };

  const handleNavClick = (href: string) => {
    if (href === "/" || href === "#") {
      if (route.path === "/") {
        if (window.location.hash) {
          window.history.replaceState(window.history.state, "", route.path);
        }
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
