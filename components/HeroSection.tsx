
import Container from "@/components/Container";
import Typing from "@/components/Typing";
import Link from "next/link";


export default function HeroSection() {
  return (
    <div className="relative" id="home">
      <div
        aria-hidden="true"
        className="-space-x-52 absolute inset-0 grid grid-cols-2 opacity-40 dark:opacity-20"
      >
        <div className="h-56 bg-linear-to-br from-primary to-purple-400 blur-[106px] dark:from-blue-700"></div>
        <div className="h-32 bg-linear-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"></div>
      </div>
      <Container>
        <div className="relative ml-auto pt-36">
          <div className="mx-auto text-center lg:w-2/3">
            <h1 className="text-balance font-bold text-5xl text-gray-900 md:text-6xl xl:text-7xl dark:text-white">
              <span className="text-primary dark:text-white">Optimisez votre prospection avec MapScrap.</span>
            </h1>
            <p className="mt-8 text-gray-700 dark:text-gray-300">
              <Typing
                texts={["Trouvez en quelques secondes les réseaux sociaux des entreprises sur Google Maps. Saisissez un mot-clé, lancez la recherche, et MapScrap collecte automatiquement tous les liens utiles pour votre prospection."]}
                speed={50}
                pause={1200}
              />
            </p>
            <div className="mt-16 flex flex-wrap justify-center gap-x-6 gap-y-4">
              <Link
                href="/register"
                className="relative flex h-11 w-full items-center justify-center px-6 before:absolute before:inset-0 before:rounded-full before:bg-primary before:transition before:duration-300 hover:before:scale-105 active:duration-75 active:before:scale-95 sm:w-max"
              >
                <span className="relative font-semibold text-base text-white">Inscription</span>
              </Link>
              <Link
                href="/login"
                className="relative flex h-11 w-full items-center justify-center px-6 before:absolute before:inset-0 before:rounded-full before:border before:border-transparent before:bg-linear-to-b before:bg-primary/10 before:transition before:duration-300 hover:before:scale-105 active:duration-75 active:before:scale-95 sm:w-max dark:before:border-gray-700 dark:before:bg-gray-800"
              >
                <span className="relative font-semibold text-base text-primary dark:text-white">
                  Connexion
                </span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
