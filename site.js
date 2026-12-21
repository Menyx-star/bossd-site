/* BossD site settings. Edit the addresses here and every page updates.
   Leave an address empty ("") to show "Coming soon" instead of a link. */
var BOSSD = {
  appStoreUrl: "",      // e.g. "https://apps.apple.com/ca/app/bossd/id0000000000"
  googlePlayUrl: "",    // e.g. "https://play.google.com/store/apps/details?id=ca.bossd"
  social: {
    instagram: "https://www.instagram.com/bossd7908/",
    tiktok: "https://www.tiktok.com/@bossd7908",
    facebook: "https://www.facebook.com/profile.php?id=61596994244587",
    threads: "https://www.threads.com/@bossd7908"
  }
};
(function () {
  function setLink(el, url) {
    var s = el.querySelector("small[data-live]");
    if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; el.classList.remove("soon"); if (s) s.textContent = s.getAttribute("data-live"); }
    else { el.removeAttribute("href"); el.classList.add("soon"); el.setAttribute("aria-disabled", "true"); if (s) s.textContent = s.getAttribute("data-soon"); }
  }
  document.querySelectorAll("[data-store]").forEach(function (el) {
    setLink(el, el.getAttribute("data-store") === "apple" ? BOSSD.appStoreUrl : BOSSD.googlePlayUrl);
  });
  document.querySelectorAll("[data-social]").forEach(function (el) { setLink(el, BOSSD.social[el.getAttribute("data-social")]); });
  /* Videos: shown open, paused and muted; the first play sound-on */
  document.querySelectorAll("video[data-unmute]").forEach(function (v) {
    v.muted = true;
    v.addEventListener("play", function () { if (!v.dataset.heard) { v.dataset.heard = "1"; v.muted = false; v.volume = 1; } });
  });
})();
