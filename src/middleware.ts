import { defineMiddleware } from "astro:middleware";

const locales = ["en", "es"];
const defaultLocale = "es";

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, request, redirect } = context;
  const { pathname } = url;

  // Ignore API routes and static files
  if (pathname.startsWith("/api/") || pathname.includes(".")) {
    return next();
  }

  const langFromUrl = locales.find((lang) => pathname.startsWith(`/${lang}`));

  if (langFromUrl) {
    context.locals.locale = langFromUrl;
    return next();
  }

  // Redirect to default locale if no lang is present
  const cookieLocale = cookies.get("locale")?.value;
  if (cookieLocale && locales.includes(cookieLocale)) {
    return redirect(`/${cookieLocale}${pathname}`);
  }

  const headerLang = request.headers.get("accept-language")?.split(",")[0].split("-")[0];
  if (headerLang && locales.includes(headerLang)) {
    return redirect(`/${headerLang}${pathname}`);
  }

  return redirect(`/${defaultLocale}${pathname}`);
});
