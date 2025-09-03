import React from "react";
import { CommonLayoutPage } from "./common-layout";
import CommentsSection from "./comments-section";
import { IntlShape } from "react-intl";

interface BlogLayoutProps {
  children: React.ReactNode;
  meta: {
    title: string;
    description: string;
    date: string;
    image: string;
    id: string;
  };
  locale: "en" | "es";
  asPath: string;
  intl: IntlShape;
}

export function BlogLayoutPage({
  meta,
  children,
  locale,
  asPath,
  intl,
}: BlogLayoutProps) {
  return (
    <CommonLayoutPage locale={locale} asPath={asPath} intl={intl}>
      <div className="flex flex-col justify-center items-center mb-20 px-5">
        <div className="flex flex-col justify-center items-start max-w-4xl mt-10 space-y-5">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            {meta?.title}
          </h1>
          <span className="inline-block py-1.5 px-2.5 text-sm leading-none text-center whitespace-nowrap align-baseline bg-neutral-900 text-gray-400 rounded-2xl">
            {new Date(meta?.date).toLocaleDateString(["es-US", "en-US"], {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
        {/* border top 1px */}
        <div className="border-t-gray-600 border-t w-full max-w-4xl mt-6 pt-4 prose prose-lg prose-dark dark:prose-dark">
          {children}
        </div>
        {/* comment section */}
        <div className="max-w-4xl w-full mt-10">
          <CommentsSection locale={locale} />
        </div>
      </div>
    </CommonLayoutPage>
  );
}
