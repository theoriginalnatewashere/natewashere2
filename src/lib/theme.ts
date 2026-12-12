export const THEME_KEY = "natewashere-theme";

// Runs in the document head before styles or page content can paint.
export const themeBootstrap = `(function(){var t='light';try{if(localStorage.getItem('${THEME_KEY}')==='dark')t='dark'}catch(e){}document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=t})();`;
