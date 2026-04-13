import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname, state } = useLocation();

  useEffect(() => {
    if (state?.scrollTo) {
      window.scrollTo(0, 0);
      const timer = setTimeout(() => {
        const el = document.getElementById(state.scrollTo);
        if (el) {
          const header = document.querySelector('.site-header');
          const offset = header ? header.offsetHeight : 0;
          window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - offset);
        }
      }, 50);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, state]);

  return null;
}

export default ScrollToTop;
