import { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

export default function ProfilePage({ onNavigate }) {
  const { user, authFetch } = useAuth();
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    phone: user?.phone || "",
    specialty: user?.specialty || "",
    bio: user?.bio || "",
  });

  const [avatar, setAvatar] = useState(user?.avatar || null);
  const [avatarFile, setAvatarFile] = useState(null);

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const isTech = user?.role === "TECHNICIAN";

  const handleChange = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  /* ================= PHOTO ACTIONS ================= */

  const addOrChangePhoto = () => {
    fileRef.current.click();
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAvatarFile(file);
    setAvatar(URL.createObjectURL(file));
  };

  const removePhoto = () => {
    setAvatar(null);
    setAvatarFile(null);
    fileRef.current.value = null;
  };

  /* ================= SAVE ================= */

  const saveProfile = async () => {
    setLoading(true);

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([k, v]) => {
        formData.append(k, v);
      });

      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }

      const res = await authFetch("/users/me", {
        method: "PATCH",
        body: formData,
      });

      setMsg(res.ok ? "Profil mis à jour" : "Erreur de mise à jour");
    } catch {
      setMsg("Erreur réseau");
    }

    setLoading(false);
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <Layout onNavigate={onNavigate} activePage="profile">

      {/*  FULL SCREEN BACKGROUND */}
      <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-blue-100 flex justify-center p-6">

        <div className="w-full max-w-3xl">

          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900">
              Mon profil
            </h1>
            <p className="text-gray-500 mt-2">
              Gérez vos informations personnelles et votre photo
            </p>
          </div>

          {/* ================= AVATAR CARD ================= */}
          <div className="bg-white border border-blue-100 rounded-2xl p-6 flex items-center gap-5 mb-6 shadow-sm">

            {/* Avatar */}
            <div className="relative group">

              <div className="w-24 h-24 rounded-full bg-blue-600 overflow-hidden flex items-center justify-center text-white text-2xl font-bold">
                {avatar ? (
                  <img
                    src={avatar}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  user?.firstName?.[0] || "U"
                )}
              </div>

              {/* Hover actions */}
              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition">

                <button
                  onClick={addOrChangePhoto}
                  className="text-xs bg-blue-600 text-white px-2 py-1 rounded"
                >
                  Modifier
                </button>

                {avatar && (
                  <button
                    onClick={removePhoto}
                    className="text-xs bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Supprimer
                  </button>
                )}
              </div>

              <input
                type="file"
                ref={fileRef}
                hidden
                accept="image/*"
                onChange={handlePhoto}
              />
            </div>

            {/* USER INFO */}
            <div>
              <h2 className="font-bold text-blue-900">
                {user?.firstName} {user?.lastName}
              </h2>
              <p className="text-sm text-gray-300">{user?.email}</p>

              <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-600 font-semibold">
                {isTech ? "Technicien" : "Utilisateur"}
              </span>

              <p className="text-xs text-gray-400 mt-2">
                Passe la souris sur la photo pour modifier
              </p>
            </div>
          </div>

          {/* ================= FORM ================= */}
          <div className="bg-white border border-blue-100 rounded-2xl p-6 text-gray-500 space-y-4 shadow-sm">

            {msg && (
              <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-xl text-sm">
                {msg}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <Input label="Prénom" value={form.firstName} onChange={handleChange("firstName")} />
              <Input label="Nom" value={form.lastName} onChange={handleChange("lastName")} />
            </div>

            <Input label="Téléphone" value={form.phone} onChange={handleChange("phone")} />

            {isTech && (
              <>
                <Input label="Spécialité" value={form.specialty} onChange={handleChange("specialty")} />
                <Textarea label="Bio" value={form.bio} onChange={handleChange("bio")} />
              </>
            )}

            <button
              onClick={saveProfile}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              {loading ? "Enregistrement..." : "Enregistrer les modifications"}
            </button>
          </div>

        </div>
      </div>
    </Layout>
  );
}

/* ================= INPUT ================= */

function Input({ label, value, onChange }) {
  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 uppercase">
        {label}
      </label>
      <input
        value={value}
        onChange={onChange}
        className="w-full mt-1 px-3 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />
    </div>
  );
}

/* ================= TEXTAREA ================= */

function Textarea({ label, value, onChange }) {
  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 uppercase">
        {label}
      </label>
      <textarea
        value={value}
        onChange={onChange}
        rows={3}
        className="w-full mt-1 px-3 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />
    </div>
  );
}