// Visitor counts with Google Analytics, on the home page only.
// Wishlist pages are never tracked: their address, title and WhatsApp link name the couple,
// and guests did not come here to be counted.
import { isDemo } from "./backend.js";

const ID = "G-PEJC1FKK2H";
const on = !isDemo && !new URLSearchParams(location.search).get("w");

window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

if (on) {
  // Coming back from a wishlist, the referrer would carry its private link, so cut it to the site.
  let ref = document.referrer;
  if (ref.indexOf(location.origin + "/") === 0) ref = location.origin + "/";
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", ID, { page_referrer: ref, allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(s);
}

// name only: never pass names, UPI IDs, amounts or wishlist links.
export function track(name) { if (on) gtag("event", name, { transport_type: "beacon" }); }
