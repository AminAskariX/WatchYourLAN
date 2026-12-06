import { t, locale, selectLocale } from "../functions/i18n";
import { createSignal, Show } from "solid-js";
import { appConfig, setAppConfig } from "../functions/exports";
import { apiGetConfig } from "../functions/api";

function Header() {

  const [themePath, setThemePath] = createSignal('');
  const [iconsPath, setIconsPath] = createSignal('');
  
  const setCurrentTheme = async () => {
    setAppConfig(await apiGetConfig());

    const theme = appConfig().Theme?appConfig().Theme:"sand";
    const color = appConfig().Color?appConfig().Color:"dark";
    
    if (appConfig().NodePath == '') {
      setThemePath("https://cdn.jsdelivr.net/npm/aceberg-bootswatch-fork@v5.3.3-2/dist/"+theme+"/bootstrap.min.css");
      setIconsPath("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css");
    } else {
      setThemePath(appConfig().NodePath+"/node_modules/bootswatch/dist/"+theme+"/bootstrap.min.css");
      setIconsPath(appConfig().NodePath+"/node_modules/bootstrap-icons/font/bootstrap-icons.css");
    }

    document.documentElement.setAttribute("data-bs-theme", color);
    color === "dark"
      ? document.documentElement.style.setProperty('--transparent-light', '#ffffff15')
      : document.documentElement.style.setProperty('--transparent-light', '#00000015');
  }
  document.documentElement.dataset.wylTheme = "fallback";
  void setCurrentTheme().catch(() => { /* Keep local fallback if configuration is unavailable. */ });

  return (
    <>
    <Show when={iconsPath()}><link rel="stylesheet" href={iconsPath()} /></Show>
    <Show when={themePath()}>
      <link rel="stylesheet" href={themePath()}
        onLoad={() => { document.documentElement.dataset.wylTheme = "ready"; }}
        onError={() => { document.documentElement.dataset.wylTheme = "fallback"; }} />
    </Show>
    <header class="wyl-header">
      <nav class="wyl-nav" aria-label="WatchYourLAN">
        <a class="wyl-brand" href="/" aria-label="WatchYourLAN">
          <img src="/fs/public/favicon.png" alt="" width="30" height="30" />
          <span dir="ltr">WatchYourLAN</span>
        </a>
        <div class="wyl-nav-links">
          <a href="/">{t("Home")}</a>
          <a href="/config/">{t("Config")}</a>
          <a href="/history/">{t("History")}</a>
        </div>
        <div class="wyl-nav-actions">
          <select id="wyl-language" class="form-select form-select-sm w-auto" aria-label={t("Language")} value={locale}
            onChange={e => selectLocale(e.currentTarget.value === "en" ? "en" : "fa")}>
            <option value="fa">فارسی</option>
            <option value="en">English</option>
          </select>
          <a href="https://github.com/aceberg/WatchYourLAN" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="wyl-github">
            <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="currentColor">
              <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.1-2.98 0 0 .95-.3 3.1 1.15a10.7 10.7 0 0 1 5.65 0c2.15-1.46 3.1-1.15 3.1-1.15.6 1.55.22 2.7.1 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.28-5.14 5.56.41.35.77 1.03.77 2.08v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/>
            </svg>
          </a>
        </div>
      </nav>
    </header>
    </>
  )
};

export default Header
