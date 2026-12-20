export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before the page paints, so the right theme is applied from the
 * first frame, with no light flash on dark devices (rendering-hydration-no-flicker).
 * A saved choice wins; otherwise it follows the system setting, live.
 */
export const themeScript = `(function(){try{var k="${THEME_STORAGE_KEY}",d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)"),s=localStorage.getItem(k);d.dataset.theme=s||(m.matches?"dark":"light");m.addEventListener("change",function(e){if(!localStorage.getItem(k))d.dataset.theme=e.matches?"dark":"light"})}catch(e){}})()`;
