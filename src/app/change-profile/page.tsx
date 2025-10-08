
        "use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // Pour redirection

export default function ChangeProfile() {
  const router = useRouter();

  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [utilisateur, setUtilisateur] = useState("");
  const [adresse, setAdresse] = useState("");
  const [surf, setSurf] = useState("");
  const [email, setEmail] = useState("");
  const [password] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  // Fonction pour récupérer le token ou rediriger
  const getTokenOrRedirect = () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login"); // Redirige vers login si pas de token
      return null;
    }
    return token;
  };

  useEffect(() => {
    async function fetchProfile() {
      const token = getTokenOrRedirect();
      if (!token) return;

      try {
        const response = await fetch(`${API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        // Vérifie que la réponse est bien du JSON
        const isJSON = response.headers.get("content-type")?.includes("application/json");
        const data = isJSON ? await response.json() : null;

        if (!response.ok) {
          // Si token expiré ou autre erreur, redirige vers login
          if (data?.error?.toLowerCase().includes("token")) {
            localStorage.removeItem("accessToken");
            router.push("/login");
            return;
          }
          setError(data?.error || "Erreur lors de la récupération du profil.");
          return;
        }

        setPrenom(data.prenom || "");
        setNom(data.nom || "");
        setUtilisateur(data.utilisateur || "");
        setAdresse(data.adresse || "");
        setSurf(data.surf || "");
        setEmail(data.email || "");
      } catch (err) {
        console.error("Erreur lors de la récupération du profil :", err);
        setError("Impossible de récupérer le profil. Vérifiez votre connexion.");
      }
    }

    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const token = getTokenOrRedirect();
    if (!token) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/change-profile`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prenom, nom, utilisateur, adresse, surf, email, password }),
      });

      const isJSON = response.headers.get("content-type")?.includes("application/json");
      const data = isJSON ? await response.json() : null;

      if (!response.ok) {
        if (data?.error?.toLowerCase().includes("token")) {
          localStorage.removeItem("accessToken");
          router.push("/login");
          return;
        }
        setError(data?.message || "Échec de la mise à jour du profil.");
        return;
      }

      // Succès : redirection vers la page profil
      router.push("/profil");
    } catch (err) {
      console.error("Erreur lors de la sauvegarde du profil:", err);
      setError("Impossible de sauvegarder le profil. Vérifiez votre connexion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[url('/surfbg.jpg')] bg-cover bg-center">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-lg w-full border-2 border-gray-100">
        <h2 className="text-3xl font-bold mb-6 text-center text-[#0096C7]">
          Modification du compte
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 border border-red-400 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-4 gap-y-4">
            <div>
              <label className="block mb-2 font-medium text-[#2D3A40]" htmlFor="prenom">
                Prénom :
              </label>
              <input
                id="prenom"
                type="text"
                onChange={(e) => setPrenom(e.target.value)}
                placeholder="Entrez votre prénom"
                value={prenom}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B4D8] placeholder:text-gray-400"
              />
            </div>
            <div>
              <label className="block mb-2 font-medium text-[#2D3A40]" htmlFor="nom">
                Nom :
              </label>
              <input
                id="nom"
                type="text"
                onChange={(e) => setNom(e.target.value)}
                placeholder="Entrez votre nom"
                value={nom}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B4D8] placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-4 gap-y-4">
            <div>
              <label className="block mb-2 font-medium text-[#2D3A40]" htmlFor="adresse">
                Adresse :
              </label>
              <input
                id="adresse"
                type="text"
                onChange={(e) => setAdresse(e.target.value)}
                placeholder="Entrez votre adresse"
                value={adresse}
                required
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B4D8] placeholder:text-gray-400"
              />
            </div>
            <div>
              <label className="block mb-2 font-medium text-[#2D3A40]" htmlFor="surf">
                Niveau du surf
              </label>
              <select
                value={surf}
                onChange={(e) => setSurf(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B4D8] text-gray-700"
              >
                <option value="" disabled hidden>
                  Sélectionnez votre niveau
                </option>
                <option value="Débutant">Débutant</option>
                <option value="Intermédiaire">Intermédiaire</option>
                <option value="Avancé">Avancé</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium text-[#2D3A40]" htmlFor="utilisateur">
              Utilisateur
            </label>
            <input
              id="utilisateur"
              type="text"
              value={utilisateur}
              onChange={(e) => setUtilisateur(e.target.value)}
              placeholder="Votre utilisateur"
              required
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B4D8] placeholder:text-gray-400"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-[#2D3A40]" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre email"
              required
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B4D8] placeholder:text-gray-400"
            />
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0077B6] text-white font-bold py-3 rounded-full flex items-center justify-center gap-2 text-lg shadow-lg hover:bg-[#005F99] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Chargement..." : "Envoyer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
