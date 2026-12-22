export const themes = [
  { id: "forest", label: "Forest and sage", swatch: ["#0B3B2A", "#A9C8A0"] },
  { id: "carbon", label: "Carbon", swatch: ["#0A0A0A", "#FFFFFF"] },
  { id: "violet", label: "Violet and pink", swatch: ["#2A0F5E", "#FF6FB5"] },
] as const;

export type ThemeId = (typeof themes)[number]["id"];
export type Mode = "light" | "dark";

export const defaultTheme: ThemeId = "forest";
export const defaultMode: Mode = "light";

/**
 * Runs in <head> before first paint so the right look shows with no flash.
 * Order: URL (?theme=violet&mode=dark), then the saved choice, then the default.
 */
export const themeScript = `(function(){
var d=document.documentElement,q=new URLSearchParams(location.search),
T=${JSON.stringify(themes.map((t) => t.id))},M=["light","dark"];
function get(k){try{return localStorage.getItem("sf-"+k)}catch(e){return null}}
function pick(k,list,def){var u=q.get(k),s=get(k);return list.indexOf(u)>-1?u:list.indexOf(s)>-1?s:def}
d.dataset.theme=pick("theme",T,"${defaultTheme}");
d.dataset.mode=pick("mode",M,"${defaultMode}");
d.classList.add("js");
setTimeout(function(){if(!window.__sfReady)d.classList.remove("js")},5000);
})();`;
