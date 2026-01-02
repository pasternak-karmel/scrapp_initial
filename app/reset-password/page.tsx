"use client";
import Container from "@/components/Container";
import PasswordInput from "@/components/PasswordInput";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function ResetPasswordPage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    useEffect(() => {
        if (!token) {
            setError("Token manquant");
        }
    }, [token]);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);
        setSuccess(false);
        setLoading(true);

        const form = e.currentTarget;
        const password = (form.password as HTMLInputElement).value;
        const confirm = (form.confirm as HTMLInputElement).value;

        if (!password || !confirm) {
            setError("Tous les champs sont obligatoires");
            setLoading(false);
            return;
        }

        if (password !== confirm) {
            setError("Les mots de passe ne correspondent pas");
            setLoading(false);
            return;
        }

        if (!token) {
            setError("Token manquant");
            setLoading(false);
            return;
        }

        try {
            const res = await fetch("/api/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Erreur inconnue");
            } else {
                setSuccess(true);
                setTimeout(() => router.push("/login"), 2000);
            }
        } catch (err) {
            setError("Erreur réseau ou serveur");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-transparent">
            <div aria-hidden="true" className="-space-x-52 absolute inset-0 grid grid-cols-2 opacity-40 dark:opacity-20">
                <div className="h-56 bg-linear-to-br from-primary to-purple-400 blur-[106px] dark:from-blue-700"></div>
                <div className="h-32 bg-linear-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"></div>
            </div>
            <Container>
                <div className="mx-auto w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 relative">
                    <h1 className="text-3xl font-bold text-center text-primary dark:text-white mb-6">
                        Nouveau mot de passe
                    </h1>
                    {success ? (
                        <div className="space-y-4">
                            <div className="text-green-600 text-center">
                                Mot de passe réinitialisé avec succès ! Redirection...
                            </div>
                        </div>
                    ) : (
                        <>
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Nouveau mot de passe
                                    </label>
                                    <PasswordInput id="password" name="password" placeholder="Nouveau mot de passe" />
                                </div>
                                <div>
                                    <label htmlFor="confirm" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Confirmer le mot de passe
                                    </label>
                                    <PasswordInput id="confirm" name="confirm" placeholder="Confirmer le mot de passe" />
                                </div>
                                {error && <div className="text-red-500 text-sm text-center">{error}</div>}
                                <button
                                    type="submit"
                                    className="w-full py-3 px-4 rounded-full bg-primary text-white font-semibold hover:bg-purple-600 transition"
                                    disabled={loading || !token}
                                >
                                    {loading ? "Réinitialisation..." : "Réinitialiser"}
                                </button>
                            </form>
                            <div className="mt-6 text-center text-gray-700 dark:text-gray-300">
                                <Link href="/login" className="text-primary hover:underline">
                                    Retour à la connexion
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </Container>
        </div>
    );
}
