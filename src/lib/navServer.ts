import { createServerFn } from "@tanstack/react-start";
import { getCookie, getRequestUrl } from "@tanstack/react-start/server";

export const getInitialNavState = createServerFn().handler(async () => {
  const CURRENT_USERNAME = "LauBenix";
  const NAV_VIEW_STORAGE_KEY = `roblox_user_nav_view_${CURRENT_USERNAME}`;

  let initialView: "home" | "transactions" = "home";
  let initialTransType = "Resumen";
  let initialTransNumItems = "10 por página";
  let initialTransDate = "El año pasado";

  try {
    const navCookie = getCookie(NAV_VIEW_STORAGE_KEY);
    if (navCookie === "transactions" || navCookie === "home") {
      initialView = navCookie;
    }

    const typeKey = `roblox_user_trans_type_${CURRENT_USERNAME}`;
    const typeCookie = getCookie(typeKey);
    if (typeCookie) {
      initialTransType = decodeURIComponent(typeCookie);
    }

    const numItemsKey = `roblox_user_trans_num_items_${CURRENT_USERNAME}`;
    const numItemsCookie = getCookie(numItemsKey);
    if (numItemsCookie) {
      initialTransNumItems = decodeURIComponent(numItemsCookie);
    }

    const dateKey = `roblox_user_trans_date_${CURRENT_USERNAME}`;
    const dateCookie = getCookie(dateKey);
    if (dateCookie) {
      initialTransDate = decodeURIComponent(dateCookie);
    }

    const reqUrl = getRequestUrl();
    if (reqUrl) {
      const viewParam = reqUrl.searchParams.get("view");
      if (viewParam === "transactions" || viewParam === "home") {
        initialView = viewParam;
      }
    }
  } catch (e) {
    console.error("Error in getInitialNavState:", e);
  }

  return {
    initialView,
    initialTransType,
    initialTransNumItems,
    initialTransDate,
  };
});
