
const languages = {
  en: ["English", "Features", "Downloads", "Setup", "Support", "All devices. One control.", "Explore AllRemoter"],
  tr: ["Türkçe", "Özellikler", "İndirmeler", "Kurulum", "Destek", "Tüm cihazlar. Tek kontrol.", "AllRemoter'ı keşfet"],
  de: ["Deutsch", "Funktionen", "Downloads", "Einrichtung", "Support", "Alle Geräte. Eine Steuerung.", "AllRemoter entdecken"],
  fr: ["Français", "Fonctionnalités", "Téléchargements", "Installation", "Assistance", "Tous vos appareils. Un seul contrôle.", "Découvrir AllRemoter"],
  es: ["Español", "Funciones", "Descargas", "Configuración", "Soporte", "Todos los dispositivos. Un solo control.", "Descubre AllRemoter"],
  it: ["Italiano", "Funzioni", "Download", "Configurazione", "Supporto", "Tutti i dispositivi. Un solo controllo.", "Scopri AllRemoter"],
  ru: ["Русский", "Возможности", "Загрузки", "Настройка", "Поддержка", "Все устройства. Одно управление.", "Откройте AllRemoter"],
  ar: ["العربية", "الميزات", "التنزيلات", "الإعداد", "الدعم", "جميع الأجهزة. تحكم واحد.", "اكتشف AllRemoter"]
};

document.addEventListener("DOMContentLoaded", () => {
  const select = document.createElement("select");

  select.setAttribute("aria-label", "Language");
  select.style.cssText = `
    background: #071320;
    color: #00cfff;
    border: 1px solid #16405c;
    border-radius: 8px;
    padding: 9px 14px;
    font-size: 14px;
    cursor: pointer;
  `;

  Object.entries(languages).forEach(([code, data]) => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = data[0];
    select.appendChild(option);
  });

  function applyLanguage(code) {
    if (!languages[code]) code = "en";

    const data = languages[code];

    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("nav a").forEach((link, i) => {
      if (i < 4) link.textContent = data[i + 1];
    });

    document.querySelector(".hero h2").textContent = data[5];
    document.querySelector(".hero .button").textContent = data[6];

    select.value = code;
    localStorage.setItem("allremoter-language", code);
  }

  document.querySelector("nav div").appendChild(select);

  select.addEventListener("change", () => {
    applyLanguage(select.value);
  });

  const preferred =
    localStorage.getItem("allremoter-language") ||
    navigator.language.split("-")[0];

  applyLanguage(preferred);
});
