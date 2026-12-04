/**
 * Runs in <head> before first paint:
 *  - `js`          scripts are running
 *  - `dark`        saved theme, or the system preference
 *  - `motion-ok`   the visitor has not asked for reduced motion
 *  - `show-preloader` first page of a visit (once per browser session)
 */
export const HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');
try{var t=localStorage.getItem('zrj-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')}catch(e){}
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!calm)d.classList.add('motion-ok');
try{if(!calm&&!sessionStorage.getItem('zrj-visited')){d.classList.add('show-preloader')}sessionStorage.setItem('zrj-visited','1')}catch(e){}})();`;
