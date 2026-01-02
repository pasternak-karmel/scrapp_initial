"use client";
import Container from "@/components/Container";
import PasswordInput from "@/components/PasswordInput";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = e.currentTarget;
    const email = (form.email as HTMLInputElement).value;
    const password = (form.password as HTMLInputElement).value;
    const remember = (form.remember as HTMLInputElement).checked;
    if (!email || !password) {
      setError("Tous les champs sont obligatoires.");
      setLoading(false);
      return;
    }
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
        ...(remember ? { maxAge: 30 * 24 * 60 * 60 } : {}),
      });
      if (res?.error) {
        setError("Identifiants invalides ou utilisateur inexistant.");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("Erreur réseau ou serveur.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-transparent">
      <div
        aria-hidden="true"
        className="-space-x-52 absolute inset-0 grid grid-cols-2 opacity-40 dark:opacity-20"
      >
        <div className="h-56 bg-linear-to-br from-primary to-purple-400 blur-[106px] dark:from-blue-700"></div>
        <div className="h-32 bg-linear-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"></div>
      </div>
      <Container>
        <div className="mx-auto w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 relative">
          <h1 className="text-3xl font-bold text-center text-primary dark:text-white mb-6">
            Connexion
          </h1>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="mt-1 block w-full rounded-md border-2 border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-primary focus:ring-primary px-4 py-3 text-base"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Mot de passe
              </label>
              <PasswordInput
                id="password"
                name="password"
                placeholder="Mot de passe"
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                name="remember"
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <label
                htmlFor="remember"
                className="ml-2 block text-sm text-gray-700 dark:text-gray-300"
              >
                Se souvenir de moi
              </label>
            </div>
            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-full bg-primary text-white font-semibold hover:bg-purple-600 transition"
              disabled={loading}
            >
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>
          <div className="mt-6 text-center text-gray-700 dark:text-gray-300">
            <Link
              href="/forgot-password"
              className="text-primary hover:underline"
            >
              Mot de passe oublié ?
            </Link>
          </div>
          <div className="mt-2 text-center text-gray-700 dark:text-gray-300">
            Vous n'avez pas encore de compte ?{" "}
            <Link
              href="/register"
              className="text-primary hover:underline"
            >
              Inscription
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
