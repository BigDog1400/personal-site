import React from "react";
import { SocialLinks } from "./social-links";
import { ContactMe } from "./contact-me";
import { GraveyardProjects } from "./graveyard-projects";
import { QueryProvider } from "./QueryProvider";
import { CommonLayoutPage } from "./common-layout";
import { IntlShape } from "react-intl";

interface HomeProps {
  locale: "en" | "es";
  asPath: string;
  intl: IntlShape;
}

export default function HomePage({ locale, asPath, intl }: HomeProps) {
  return (
    <CommonLayoutPage locale={locale} asPath={asPath} intl={intl}>
      <section
        className="min-h-[calc(100vh-114px)] max-w-5xl mx-auto flex flex-col"
        id="about"
      >
        <div className="flex flex-col md:flex-row items-center  justify-between flex-1 p-4">
          <div className="flex flex-col md:pt-[calc(15vh)] max-w-md">
            <span className="text-4xl mb-3">👋</span>
            <h1 className="text-7xl text-white font-bold">Isaac</h1>
            <h2 className="text-2xl font-bold pt-5 text-teal-600">
              Web developer
            </h2>
            <p className="text-gray-300 pt-5 text-lg">
              {intl.formatMessage({
                defaultMessage:
                  "Soy un desarrollador web con +2 años de experiencia. Me gusta realizar proyectos personales para experimentar con nuevas tecnologías y aprender nuevas cosas.",
                id: "o5g2fJ",
              })}
            </p>
            <p className="text-gray-300 pt-5 text-lg">
              {intl.formatMessage({
                defaultMessage:
                  "Bienvenido a mi sitio web, aquí podrás encontrar información sobre mi, mis proyectos, y mi blog.",
                id: "wR/6gp",
              })}
            </p>
          </div>
          <div
            className="flex items-center mt-10 md:mt-[calc(15vh)]
         md:h-[300px] md:w-[300px]
           lg:h-[400px] lg:w-[400px]
           h-[200px] w-[200px]
          relative"
          >
            <img
              src={"/images/isaac.jpg"}
              alt="Picture of the author"
              className="rounded-full"
            />
          </div>
        </div>
        <div className="flex flex-row justify-between flex-1">
          <div className="flex flex-col pt-[calc(15vh)] mx-auto">
            <SocialLinks />
          </div>
        </div>
      </section>
      <GraveyardProjects
        className="flex flex-col justify-between items-center min-h-screen p-4 md:p-0 md:pt-10"
        intl={intl}
      />
      <QueryProvider>
        <ContactMe intl={intl} />
      </QueryProvider>
    </CommonLayoutPage>
  );
}
