import Image from "next/image";

import Container from "@/components/Container";

import Clock from "@/public/images/clock.webp";
import Compas from "@/public/images/compas.webp";
import Hat from "@/public/images/hat.webp";
import Recorder from "@/public/images/recorder.webp";

export async function Features() {
  return (
    <div id="features" className="-mt-28 pt-28">
      <Container>
        <div className="md:w-2/3 lg:w-1/2">
         

          <h2 className="my-8 font-bold text-2xl text-gray-700 md:text-4xl dark:text-white">
            Optimisez votre prospection sur Google Maps
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            MapScrap automatise la collecte des réseaux sociaux des entreprises sur Google Maps. Gagnez du temps et accédez à toutes les informations utiles en un clic.
          </p>
        </div>
        <div className="mt-16 grid divide-x divide-y divide-gray-100 overflow-hidden rounded-3xl border border-gray-100 text-gray-600 sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0 xl:grid-cols-4 dark:divide-gray-700 dark:border-gray-700">
          <div className="group relative bg-white transition hover:z-[1] hover:shadow-2xl hover:shadow-gray-600/10 dark:bg-gray-800">
            <div className="relative space-y-8 p-8 py-12">
              <Image
                src={Compas}
                className="w-12"
                width="512"
                height="512"
                alt="burger illustration"
              />

              <div className="space-y-2">
                <h5 className="font-semibold text-gray-700 text-xl transition group-hover:text-secondary dark:text-white">
                  Recherche automatisée
                </h5>
                <p className="text-gray-600 dark:text-gray-300">
                  Lancez une recherche sur Google Maps et récupérez instantanément tous les résultats pertinents.
                </p>
              </div>
              <a href="#" className="flex items-center justify-between group-hover:text-secondary">
              </a>
            </div>
          </div>
          <div className="group relative bg-white transition hover:z-[1] hover:shadow-2xl hover:shadow-gray-600/10 dark:bg-gray-800">
            <div className="relative space-y-8 p-8 py-12">
              <Image
                src={Recorder}
                className="w-12"
                width="512"
                height="512"
                alt="burger illustration"
              />

              <div className="space-y-2">
                <h5 className="font-semibold text-gray-700 text-xl transition group-hover:text-secondary dark:text-white">
                  Extraction des réseaux sociaux
                </h5>
                <p className="text-gray-600 dark:text-gray-300">
                  MapScrap collecte pour vous les liens Facebook, Instagram, LinkedIn, et plus encore.
                </p>
              </div>
              <a href="#" className="flex items-center justify-between group-hover:text-secondary">
                
              </a>
            </div>
          </div>
          <div className="group relative bg-white transition hover:z-[1] hover:shadow-2xl hover:shadow-gray-600/10 dark:bg-gray-800">
            <div className="relative space-y-8 p-8 py-12">
              <Image
                src={Hat}
                className="w-12"
                width="512"
                height="512"
                alt="burger illustration"
              />

              <div className="space-y-2">
                <h5 className="font-semibold text-gray-700 text-xl transition group-hover:text-secondary dark:text-white">
                  Tableaux exportables
                </h5>
                <p className="text-gray-600 dark:text-gray-300">
                  Exportez facilement les données collectées pour vos campagnes de prospection.
                </p>
              </div>
              <a href="#" className="flex items-center justify-between group-hover:text-secondary">
              </a>
            </div>
          </div>
          <div className="group relative bg-gray-50 transition hover:z-[1] hover:shadow-2xl hover:shadow-gray-600/10 dark:bg-gray-900">
            <div className="relative space-y-8 p-8 py-12 transition duration-300 group-hover:bg-white dark:group-hover:bg-gray-800">
              <Image
                src={Clock}
                className="w-12"
                width="512"
                height="512"
                alt="burger illustration"
              />

              <div className="space-y-2">
                <h5 className="font-semibold text-gray-700 text-xl transition group-hover:text-secondary dark:text-white">
                  Gain de temps
                </h5>
                <p className="text-gray-600 dark:text-gray-300">
                  Fini la saisie manuelle : tout est automatisé pour vous, en quelques secondes.
                </p>
              </div>
              <a href="#" className="flex items-center justify-between group-hover:text-secondary">
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
