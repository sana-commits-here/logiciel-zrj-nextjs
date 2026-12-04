/**
 * Runs in <head> before first paint:
 *  - `js`          scripts are running
 *  - `dark`        saved theme, or the system preference
 *  - `motion-ok`   the visitor has not asked for reduced motion
 *  - `show-preloader` logo curtain: first page of a visit, and every refresh
 * The browser never restores the scroll position by itself (client navigation handles its own).
 * And on a refresh: any page goes to the home page in the same language, opened at the top
 * (the current page is hidden first, so it never flashes). The redirect is a normal
 * navigation, not a reload, so it happens once.
 */
export const HEAD_SCRIPT = `(function(){var d=document.documentElement;var re=false;
try{if('scrollRestoration' in history)history.scrollRestoration='manual';
var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
re=n?n.type==='reload':performance.navigation&&performance.navigation.type===1;
if(re){
var s=location.pathname.split('/')[1];var h=['fr','ar','it','es'].indexOf(s)>-1?'/'+s:'/';
var p=location.pathname;if(p.length>1&&p.slice(-1)==='/')p=p.slice(0,-1);
if(p!==h||location.search||location.hash){d.style.visibility='hidden';try{sessionStorage.setItem('zrj-curtain','1')}catch(e){}location.replace(h);return}
scrollTo(0,0);addEventListener('load',function(){scrollTo(0,0)})}}catch(e){}
d.classList.add('js');
try{var t=localStorage.getItem('zrj-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')}catch(e){}
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!calm)d.classList.add('motion-ok');
try{var cur=sessionStorage.getItem('zrj-curtain');sessionStorage.removeItem('zrj-curtain');if(!calm&&(re||cur||!sessionStorage.getItem('zrj-visited'))){d.classList.add('show-preloader')}sessionStorage.setItem('zrj-visited','1')}catch(e){}})();`;
