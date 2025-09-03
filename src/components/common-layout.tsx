import React from "react";
import { FaGlobe } from "react-icons/fa/index.js";
import { IntlShape } from "react-intl";

interface CommonLayoutProps {
  children: React.ReactNode;
  locale: "en" | "es";
  asPath: string;
  intl: IntlShape;
}

export function CommonLayoutPage({
  children,
  locale,
  asPath,
  intl,
}: CommonLayoutProps) {
  return (
    <main>
      <header className="flex justify-center">
        <nav className="md:p-6 pt-4 pl-4 pr-4 md:flex flex-row justify-between items-center w-full max-w-4xl">
          <a
            href="/"
            className="md:mr-24 mr-4 border-white border-2 pl-2 pr-10  text-white font-semibold text-2xl h-12 flex items-center
        
        w-fit
        "
          >
            Isaac
          </a>

          <ul className="md:space-x-8 h-14 flex justify-around items-center gap-2">
            <li className="text-white text-sm md:text-base hover:text-gray-300">
              <a href="/#about">
                {intl.formatMessage({
                  defaultMessage: "Sobre mi",
                  id: "uqJyuM",
                })}
              </a>
            </li>

            <li className="text-white text-sm md:text-base   hover:text-gray-300">
              <a href="/#contact  ">
                {intl.formatMessage({
                  defaultMessage: "Contacto",
                  id: "Z9WYEx",
                })}
              </a>
            </li>
            <li className="text-white text-sm md:text-base  hover:text-gray-300">
              <a href="/blog">Blog</a>
            </li>

            {/* lang toggle */}
            <li className="text-white text-sm md:text-base  hover:text-gray-300">
              <a
                href={asPath}
                lang={locale === "en" ? "es" : "en"}
                className="flex items-center gap-2"
              >
                <FaGlobe />
                {locale === "es"
                  ? intl.formatMessage({
                      defaultMessage: "English",
                      id: "WkrNSk",
                    })
                  : intl.formatMessage({
                      defaultMessage: "Español",
                      id: "dX8jTq",
                    })}
              </a>
            </li>
          </ul>
        </nav>
      </header>
      {children}
    </main>
  );
}
