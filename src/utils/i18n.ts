import { createIntl, createIntlCache } from "react-intl";
import enMessages from "../translations/compiled-messages/en.json";
import esMessages from "../translations/compiled-messages/es.json";

const messages = {
  en: enMessages,
  es: esMessages,
};

const cache = createIntlCache();

export function getIntl(locale: "en" | "es") {
  return createIntl(
    {
      locale: locale,
      messages: messages[locale],
    },
    cache
  );
}
