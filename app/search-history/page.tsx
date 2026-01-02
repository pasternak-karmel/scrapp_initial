"use client";
import React, { useEffect, useState } from "react";
import { JSX } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import * as XLSX from "xlsx";

const socialIcons: { [key: string]: JSX.Element } = {
    mail: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-yellow-600"><path d="M2 4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4zm2 0v.01L12 13l8-8.99V4H4zm16 2.41l-8 8-8-8V20h16V6.41z"/></svg>
    ),
    email: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-yellow-600"><path d="M2 4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4zm2 0v.01L12 13l8-8.99V4H4zm16 2.41l-8 8-8-8V20h16V6.41z"/></svg>
    ),
    phone: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-green-600"><path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C7.61 22 2 16.39 2 9.5a1 1 0 0 1 1-1H6.5a1 1 0 0 1 1 1c0 1.35.27 2.67.76 3.88a1 1 0 0 1-.21 1.11l-2.2 2.2z"/></svg>
    ),
    telephone: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-green-600"><path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.21c1.21.49 2.53.76 3.88.76a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C7.61 22 2 16.39 2 9.5a1 1 0 0 1 1-1H6.5a1 1 0 0 1 1 1c0 1.35.27 2.67.76 3.88a1 1 0 0 1-.21 1.11l-2.2 2.2z"/></svg>
    ),
    website: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-gray-700"><circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0zm4-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>
    ),
    site: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-gray-700"><circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0zm4-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>
    ),
    facebook: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-blue-600"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/></svg>
    ),
    instagram: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-pink-500"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608C4.515 2.497 5.782 2.225 7.148 2.163 8.414 2.105 8.794 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.346 3.678 1.327c-.98.98-1.196 2.093-1.255 3.374C2.013 5.668 2 6.077 2 12c0 5.923.013 6.332.072 7.613.059 1.281.275 2.394 1.255 3.374.981.981 2.093 1.196 3.374 1.255C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.281-.059 2.394-.274 3.374-1.255.981-.98 1.196-2.093 1.255-3.374.059-1.281.072-1.69.072-7.613 0-5.923-.013-6.332-.072-7.613-.059-1.281-.274-2.394-1.255-3.374-.98-.981-2.093-1.196-3.374-1.255C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
    ),
    linkedin: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-blue-700"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.868-3.063-1.868 0-2.156 1.459-2.156 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 1.381-1.563 2.845-1.563 3.043 0 3.604 2.004 3.604 4.609v5.587z"/></svg>
    ),
    twitter: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-blue-400"><path d="M24 4.557a9.93 9.93 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.555-2.005.959-3.127 1.184a4.916 4.916 0 0 0-8.38 4.482C7.691 8.094 4.066 6.13 1.64 3.161c-.427.733-.666 1.581-.666 2.475 0 1.708.87 3.216 2.188 4.099a4.904 4.904 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.936 4.936 0 0 1-2.224.084c.627 1.956 2.444 3.377 4.6 3.418A9.867 9.867 0 0 1 0 21.543a13.94 13.94 0 0 0 7.548 2.212c9.058 0 14.009-7.513 14.009-14.009 0-.213-.005-.425-.014-.636A10.025 10.025 0 0 0 24 4.557z"/></svg>
    ),
    youtube: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-red-600"><path d="M23.498 6.186a2.994 2.994 0 0 0-2.112-2.112C19.425 3.5 12 3.5 12 3.5s-7.425 0-9.386.574a2.994 2.994 0 0 0-2.112 2.112C0 8.147 0 12 0 12s0 3.853.502 5.814a2.994 2.994 0 0 0 2.112 2.112C4.575 20.5 12 20.5 12 20.5s7.425 0 9.386-.574a2.994 2.994 0 0 0 2.112-2.112C24 15.853 24 12 24 12s0-3.853-.502-5.814zM9.545 15.568V8.432l6.545 3.568-6.545 3.568z"/></svg>
    ),
};

function getSocialIcon(type: string): JSX.Element | null {
  if (!type) return null;
  const key = type.toLowerCase();
  if (key in socialIcons) return socialIcons[key];
  return (
    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-gray-400"><circle cx="12" cy="12" r="10"/></svg>
  );
}

type Social = {
  type: string;
  url: string;
  title?: string;
};
type ResultItem = {
  name: string;
  socials: Social[];
};
type SearchHistoryItem = {
  id: string;
  keyword: string;
  resultCount: number;
  createdAt: string;
  results?: ResultItem[];
};

export default function SearchHistoryPage() {
  const { data: session, status } = useSession();
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const [selected, setSelected] = useState<SearchHistoryItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

   const [search, setSearch] = useState("");
   const [dateFilter, setDateFilter] = useState("");
   const [minResults, setMinResults] = useState("");
   const [maxResults, setMaxResults] = useState("");
 
  const userId = (session?.user as any)?.id || session?.user?.email || "anonymous";

  useEffect(() => {
    if (!userId) return;
    fetch(`/api/search-history?userId=${encodeURIComponent(userId)}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) setError(data.error);
        else setHistory(data.history || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Erreur lors du chargement de l'historique.");
        setLoading(false);
      });
  }, [userId]);

  if (status === "loading" || loading) {
    return <div className="p-8 text-center">Chargement de l'historique...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-600">{error}</div>;
  }

  const filtered: SearchHistoryItem[] = history.filter((item: SearchHistoryItem) => {
    const keywordMatch = item.keyword.toLowerCase().includes(search.toLowerCase());
    const dateMatch = dateFilter ? item.createdAt.startsWith(dateFilter) : true;
    const minMatch = minResults ? item.resultCount >= parseInt(minResults) : true;
    const maxMatch = maxResults ? item.resultCount <= parseInt(maxResults) : true;
    return keywordMatch && dateMatch && minMatch && maxMatch;
  });
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleExportHistoryCSV = () => {
    const baseKeys = ["keyword", "resultCount", "createdAt"];
    const socialTypes = [
      "facebook", "instagram", "linkedin", "twitter", "youtube", "email", "mail", "phone", "telephone", "website", "site"
    ];
    const allKeys = [...baseKeys, "name", ...socialTypes];
    const csvRows = [
      allKeys.join(","),
      ...filtered.flatMap((h: SearchHistoryItem) => {
        if (!h.results || h.results.length === 0) {
          return [baseKeys.map(k => h[k as keyof SearchHistoryItem] !== undefined ? `"${String(h[k as keyof SearchHistoryItem]).replace(/"/g, '""')}"` : "").join(",") + ',,,,,,,,,,,,'];
        }
        return h.results.map((r) => {
          const socialsMap: { [key: string]: string } = {};
          for (const type of socialTypes) {
            const found = r.socials.find(s => s.type && s.type.toLowerCase() === type);
            socialsMap[type] = found ? found.url : "";
          }
          return [
            ...baseKeys.map(k => h[k as keyof SearchHistoryItem] !== undefined ? `"${String(h[k as keyof SearchHistoryItem]).replace(/"/g, '""')}"` : ""),
            r.name,
            ...socialTypes.map(type => socialsMap[type] ? `"${String(socialsMap[type]).replace(/"/g, '""')}"` : "")
          ].join(",");
        });
      })
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `historique_recherches_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportHistoryXLSX = () => {
    const worksheet = XLSX.utils.json_to_sheet(filtered.map(({ id, results, ...rest }: SearchHistoryItem) => rest));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Historique");
    XLSX.writeFile(workbook, `historique_recherches_${Date.now()}.xlsx`);
  };

  const handleExportResultsCSV = (results: ResultItem[] | undefined) => {
    if (!results || results.length === 0) return;
    const socialTypes = [
      "facebook", "instagram", "linkedin", "twitter", "youtube", "email", "mail", "phone", "telephone", "website", "site"
    ];
    const allKeys = ["name", ...socialTypes];
    const csvRows = [
      allKeys.join(","),
      ...results.map((r) => {
        const socialsMap: { [key: string]: string } = {};
        for (const type of socialTypes) {
          const found = r.socials.find(s => s.type && s.type.toLowerCase() === type);
          socialsMap[type] = found ? found.url : "";
        }
        return [r.name, ...socialTypes.map(type => socialsMap[type] ? `"${String(socialsMap[type]).replace(/"/g, '""')}"` : "")].join(",");
      })
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resultats_recherche_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportResultsXLSX = (results: ResultItem[] | undefined) => {
    if (!results || results.length === 0) return;
    const socialTypes = [
      "facebook", "instagram", "linkedin", "twitter", "youtube", "email", "mail", "phone", "telephone", "website", "site"
    ];
    const allKeys = ["name", ...socialTypes];
    const data = results.map((r) => {
            const row: { [key: string]: string } = { name: r.name };
      for (const type of socialTypes) {
        const found = r.socials.find(s => s.type && s.type.toLowerCase() === type);
        row[type] = found ? found.url : "";
      }
      return row;
    });
    const worksheet = XLSX.utils.json_to_sheet(data, { header: allKeys });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Résultats");
    XLSX.writeFile(workbook, `resultats_recherche_${Date.now()}.xlsx`);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Historique de recherches</h1>
        <div className="mb-6 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex gap-2 mb-2">
            <button
              onClick={handleExportHistoryCSV}
              className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
            >
              Exporter CSV
            </button>
            <button
              onClick={handleExportHistoryXLSX}
              className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
            >
              Exporter XLSX
            </button>
          </div>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par mot-clé..."
            title="Filtrer par mot-clé"
            className="px-4 py-2 rounded border border-gray-300 w-full md:w-1/3"
          />
          <input
            type="date"
            value={dateFilter}
            onChange={e => setDateFilter(e.target.value)}
            placeholder="Filtrer par date"
            title="Filtrer par date"
            className="px-4 py-2 rounded border border-gray-300 w-full md:w-1/4"
          />
          <input
            type="number"
            min={0}
            value={minResults}
            onChange={e => setMinResults(e.target.value)}
            placeholder="Résultats min"
            title="Nombre de résultats minimum"
            className="px-4 py-2 rounded border border-gray-300 w-full md:w-1/6"
          />
          <input
            type="number"
            min={0}
            value={maxResults}
            onChange={e => setMaxResults(e.target.value)}
            placeholder="Résultats max"
            title="Nombre de résultats maximum"
            className="px-4 py-2 rounded border border-gray-300 w-full md:w-1/6"
          />
        </div>
      {history.length === 0 ? (
        <div className="text-gray-500">Aucune recherche enregistrée.</div>
      ) : (
        <>
          <table className="min-w-full divide-y divide-gray-200 bg-white rounded-lg shadow">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700 uppercase">Mot-clé</th>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700 uppercase">Résultats</th>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-700 uppercase">Date</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50 cursor-pointer" onClick={() => setSelected(item)}>
                  <td className="px-4 py-2">{item.keyword}</td>
                  <td className="px-4 py-2">{item.resultCount}</td>
                  <td className="px-4 py-2">{new Date(item.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-col md:flex-row justify-between items-center mt-4 gap-2">
            <div className="text-sm text-gray-600">
              {filtered.length} recherche{filtered.length > 1 ? "s" : ""} au total
            </div>
            <div className="flex gap-2 items-center">
              <button
                className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              >
                Précédent
              </button>
              <span className="text-sm text-gray-600">Page {currentPage} sur {totalPages}</span>
              <input
                type="number"
                min={1}
                max={totalPages}
                value={currentPage}
                onChange={e => setCurrentPage(Math.max(1, Math.min(totalPages, Number(e.target.value))))}
                className="w-16 px-2 py-1 border rounded text-center"
                title="Aller à la page"
                placeholder="N° page"
              />
              <button
                className="px-4 py-2 rounded bg-gray-200 text-gray-700 disabled:opacity-50"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              >
                Suivant
              </button>
            </div>
          </div>
        </>
      )}
      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl"
              onClick={() => setSelected(null)}
            >
              &times;
            </button>
            <h2 className="text-lg font-bold mb-4">Détail de la recherche</h2>
            {selected && (
              <>
                <div className="mb-2"><span className="font-semibold">Mot-clé :</span> {selected.keyword}</div>
                <div className="mb-2"><span className="font-semibold">Nombre de résultats :</span> {selected.resultCount}</div>
                <div className="mb-2"><span className="font-semibold">Date :</span> {new Date(selected.createdAt).toLocaleString()}</div>
                <div className="flex gap-2 mt-4">
                  <button
                    className="px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                    onClick={async () => {
                      if (!window.confirm('Confirmer la suppression de cette recherche ?')) return;
                      const userId = (session?.user as any)?.id || session?.user?.email || "anonymous";
                      const res = await fetch('/api/search-history/delete', {
                        method: 'DELETE',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ id: selected.id, userId }),
                      });
                      if (res.ok) {
                        setHistory(h => h.filter(item => item.id !== selected.id));
                        setSelected(null);
                      } else {
                        window.alert('Erreur lors de la suppression.');
                      }
                    }}
                  >
                    Supprimer
                  </button>
                  <button
                    className="px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm"
                    onClick={() => {
                      if (selected) {
                        window.location.href = `/dashboard?keyword=${encodeURIComponent(selected.keyword)}`;
                      }
                    }}
                  >
                    Relancer
                  </button>
                </div>
                {selected && selected.results && selected.results.length > 0 && (
                  <div className="mt-4">
                    <div className="flex gap-2 mb-2">
                      <button
                        onClick={() => handleExportResultsCSV(selected.results)}
                        className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                      >
                        Exporter résultats CSV
                      </button>
                      <button
                        onClick={() => handleExportResultsXLSX(selected.results)}
                        className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                      >
                        Exporter résultats XLSX
                      </button>
                    </div>
                    <h3 className="font-semibold mb-2">Établissements extraits :</h3>
                    <div className="max-h-64 overflow-y-auto border rounded p-2 bg-gray-50">
                      {selected.results.map((r, idx) => (
                        <div key={idx} className="mb-3 pb-2 border-b last:border-b-0">
                          <div className="font-medium text-gray-800">{r.name || <span className="italic text-gray-400">Sans nom</span>}</div>
                          <div className="flex flex-row gap-2 mt-1">
                            {r.socials.map((s, i) => (
                              <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" title={s.title || s.type} className="inline-block">
                                {getSocialIcon(s.type)}
                              </a>
                            ))}
                            {r.socials.filter(s => s.type === 'website' || s.type === 'site').map((s, i) => (
                              <a key={`site-${i}`} href={s.url} target="_blank" rel="noopener noreferrer" title={s.title || 'Site web'} className="inline-block">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="text-gray-700"><circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0zm4-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
