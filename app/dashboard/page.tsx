"use client";
import React, { JSX } from "react";
import { useSession, signOut } from "next-auth/react";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import { QuotaDisplay } from "@/components/QuotaDisplay";

const socialIcons: { [key: string]: JSX.Element } = {
  facebook: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-blue-600"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0" /></svg>
  ),
  instagram: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-pink-500"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608C4.515 2.497 5.782 2.225 7.148 2.163 8.414 2.105 8.794 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.346 3.678 1.327c-.98.98-1.196 2.093-1.255 3.374C2.013 5.668 2 6.077 2 12c0 5.923.013 6.332.072 7.613.059 1.281.275 2.394 1.255 3.374.981.981 2.093 1.196 3.374 1.255C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.281-.059 2.394-.274 3.374-1.255.981-.98 1.196-2.093 1.255-3.374.059-1.281.072-1.69.072-7.613 0-5.923-.013-6.332-.072-7.613-.059-1.281-.274-2.394-1.255-3.374-.98-.981-2.093-1.196-3.374-1.255C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>
  ),
  linkedin: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-blue-700"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.156 1.459-2.156 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.845-1.563 3.043 0 3.604 2.004 3.604 4.609v5.587z" /></svg>
  ),
  twitter: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-blue-400"><path d="M24 4.557a9.93 9.93 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.555-2.005.959-3.127 1.184a4.916 4.916 0 0 0-8.38 4.482C7.691 8.094 4.066 6.13 1.64 3.161c-.427.733-.666 1.581-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.418A9.867 9.867 0 0 1 0 21.543a13.94 13.94 0 0 0 7.548 2.212c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.025 10.025 0 0 0 24 4.557z" /></svg>
  ),
  youtube: (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-red-600"><path d="M23.498 6.186a2.994 2.994 0 0 0-2.112-2.112C19.425 3.5 12 3.5 12 3.5s-7.425 0-9.386.574a2.994 2.994 0 0 0-2.112 2.112C0 8.147 0 12 0 12s0 3.853.502 5.814a2.994 2.994 0 0 0 2.112 2.112C4.575 20.5 12 20.5 12 20.5s7.425 0 9.386-.574a2.994 2.994 0 0 0 2.112-2.112C24 15.853 24 12 24 12s0-3.853-.502-5.814zM9.545 15.568V8.432l6.545 3.568-6.545 3.568z" /></svg>
  ),
};

function getSocialIcon(type: string): JSX.Element | null {
  if (!type) return null;
  const key = type.toLowerCase();
  if (key in socialIcons) return socialIcons[key];
  return (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-gray-400"><circle cx="12" cy="12" r="10" /></svg>
  );
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const avatarRef = useRef(null);
  const router = useRouter();
  const username = session?.user?.name || session?.user?.email || "?";
  const initial = username.charAt(0).toUpperCase();

  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0); // 0 à 100
  const [progressText, setProgressText] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [quota, setQuota] = useState({ remaining: 1000, limit: 1000, resetDate: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  // Nouvelle fonction de polling pour la progression
  const pollProgress = async () => {
    try {
      const res = await fetch("/api/scrapio-progress");
      if (!res.ok) return;
      const data = await res.json();
      if (data.progress !== undefined) setProgress(data.progress);
      if (data.text) setProgressText(data.text);
    } catch { }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResults([]);
    setCurrentPage(1);
    setProgress(0);
    setProgressText("Recherche lancée...");

    let polling = true;
    const interval = setInterval(() => {
      if (polling) pollProgress();
    }, 1000);

    try {
      const res = await fetch("/api/scrapio-maps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword })
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Erreur lors de la recherche");
      }

      setResults(data.results);
      setProgress(100);
      setProgressText("Extraction terminée !");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erreur inconnue");
      }
      setProgressText("");
    } finally {
      polling = false;
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleExportXLSX = () => {
    const socialTypes = [
      "facebook", "instagram", "linkedin", "twitter", "youtube", "email", "mail", "phone", "telephone", "website", "site"
    ];

    const data = results.map((r: any) => {
      const row: { [key: string]: string } = { name: r.name || "" };

      // Create a map for each social type
      for (const type of socialTypes) {
        const found = r.socials?.find((s: any) => s.type && s.type.toLowerCase() === type);
        row[type] = found ? found.url : "";
      }

      return row;
    });

    const allKeys = ["name", ...socialTypes];
    const worksheet = XLSX.utils.json_to_sheet(data, { header: allKeys });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Résultats");
    XLSX.writeFile(workbook, `scrapio_export_${Date.now()}.xlsx`);
  };

  const handleClearResults = () => {
    setResults([]);
    setError("");
    setCurrentPage(1);
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400">Chargement...</p>
        </div>
      </div>
    );
  }

  const totalPages = Math.ceil(results.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentResults = results.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-sm">
        <div className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          MapScrap
        </div>

        <div className="flex items-center gap-6">


          <div className="relative">
            <button
              ref={avatarRef}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center font-bold text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-transform hover:scale-105"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu utilisateur"
            >
              {initial}
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl py-2 z-50 border border-gray-200 dark:border-gray-700">
                <div className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 border-b border-gray-100 dark:border-gray-700">
                  {username}
                </div>
                <div className="md:hidden px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quota mensuel</div>
                  <QuotaDisplay remaining={quota.remaining} limit={quota.limit} />
                </div>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    window.location.href = '/search-history';
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                  Historique de recherches
                </button>
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  Déconnexion
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Rechercher des établissements
          </h2>

          <form onSubmit={handleSearch} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Recherche Google Maps <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="ex: cabinet dentaire paris"
                  required
                  className="w-full px-4 py-4 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all text-lg"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading || quota.remaining <= 0}
                className="flex-1 relative flex h-14 items-center justify-center px-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-lg shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <span className="relative flex items-center gap-3 w-full justify-center">
                  {loading ? (
                    <div className="w-full flex flex-col items-center">
                      <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-2">
                        <div
                          className="h-3 bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-white font-medium animate-pulse">{progressText || "Extraction en cours..."}</span>
                    </div>
                  ) : (
                    "Lancer la recherche"
                  )}
                </span>
              </button>

              {results.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearResults}
                  className="px-6 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
                >
                  Effacer
                </button>
              )}
            </div>
          </form>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-red-800 dark:text-red-200">Erreur</h3>
                <p className="text-sm text-red-700 dark:text-red-300 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Résultats de recherche
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {results.length} établissement{results.length > 1 ? "s" : ""} trouvé{results.length > 1 ? "s" : ""}
                </p>
              </div>

              <button
                onClick={handleExportXLSX}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Exporter XLSX
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-900">
                  <tr>
                    {currentResults.length > 0 && Object.keys(currentResults[0]).map((key) => (
                      <th key={key} className="px-6 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wider whitespace-nowrap">
                        {key === "name" ? "NOM" : key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                  {currentResults.map((r: any, idx: number) => (
                    <tr key={r.id || idx} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      {Object.entries(r).map(([key, val]) => (
                        <td key={key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">
                          {key === "socials" && Array.isArray(val) ? (
                            <div className="flex flex-row gap-2 items-center">
                              {val.map((s: any, idx: number) => (
                                <a
                                  key={idx}
                                  href={s.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title={s.title || s.type}
                                  className="hover:scale-110 transition-transform"
                                >
                                  {getSocialIcon(s.type)}
                                </a>
                              ))}
                            </div>
                          ) : (
                            typeof val === "string" && val.startsWith("http") ? (
                              <a
                                href={val}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                              >
                                Lien
                              </a>
                            ) : (
                              <span className="block max-w-xs truncate" title={String(val ?? "-")}>
                                {String(val ?? "-")}
                              </span>
                            )
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Affichage de {startIndex + 1} à {Math.min(endIndex, results.length)} sur {results.length} résultats
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium text-sm"
                  >
                    Précédent
                  </button>

                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Page {currentPage} sur {totalPages}
                  </span>

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium text-sm"
                  >
                    Suivant
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
