export type AppRoute = 'landing' | 'login' | 'register' | 'dashboard';

/**
 * Returns the logical application route based on current URL path
 */
export const getRouteFromPath = (path: string): AppRoute => {
  const clean = path.toLowerCase().replace(/\/$/, '') || '/';
  if (clean === '/login') return 'login';
  if (clean === '/register') return 'register';
  if (clean === '/dashboard' || clean === '/app') return 'dashboard';
  return 'landing';
};

/**
 * Navigates to a specific path using HTML5 History API without page reload
 */
export const navigateTo = (path: string): void => {
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  if (!path.includes('#')) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

/**
 * Smoothly scrolls to a section by element ID with a navbar offset
 */
export const scrollToSection = (sectionId: string): void => {
  const id = sectionId.replace(/^#/, '');
  const element = document.getElementById(id);
  if (element) {
    const navOffset = 76;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }
};
