import { useEffect, useState } from "react";
import { CV, Experience, emptyCV } from "./types";
import { loadDraft, saveDraft } from "./services/storage";
import { Preview } from "./Preview";

const fields = [
  ["name", "Nom et prénom"], ["title", "Poste recherché"], ["email", "E-mail"],
  ["phone", "Téléphone"], ["city", "Ville (facultatif)"],
] as const;

export default function App() {
  const [cv, setCv] = useState<CV>(loadDraft);
  const [view, setView] = useState<"edit" | "preview">("edit");
  const [saved, setSaved] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setSaved(saveDraft(cv)), [cv]);

  const set = (key: keyof CV, value: string) => setCv((c) => ({ ...c, [key]: value }));
  const setExp = (id: string, key: keyof Experience, value: string) =>
    setCv((c) => ({ ...c, experiences: c.experiences.map((e) => (e.id === id ? { ...e, [key]: value } : e)) }));
  const addExp = () =>
    setCv((c) => ({ ...c, experiences: [...c.experiences, { id: String(Date.now()), role: "", company: "", period: "", details: "" }] }));

  async function download() {
    setBusy(true);
    setError("");
    try {
      const { downloadPdf } = await import("./pdf/download");
      await downloadPdf(cv);
    } catch {
      setError("Le PDF n’a pas pu être créé. Rechargez la page puis réessayez.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <header>
        <b>Créer mon CV</b>
        <button className="primary" onClick={download} disabled={busy || !cv.name.trim()}>
          {busy ? "Préparation…" : "Télécharger le PDF"}
        </button>
      </header>
      <nav>
        <button aria-pressed={view === "edit"} onClick={() => setView("edit")}>Modifier</button>
        <button aria-pressed={view === "preview"} onClick={() => setView("preview")}>Aperçu</button>
      </nav>
      {error && <p role="alert">{error}</p>}
      <main data-view={view}>
        <div className="editor">
          <p>{saved ? "Brouillon enregistré sur cet appareil." : "Enregistrement impossible sur ce navigateur."}</p>
          {fields.map(([k, label]) => (
            <label key={k}>{label}<input value={cv[k]} onChange={(e) => set(k, e.target.value)} /></label>
          ))}
          <label>Profil ({cv.profile.length}/500)
            <textarea maxLength={500} value={cv.profile} onChange={(e) => set("profile", e.target.value)} />
          </label>
          <h2>Expériences (facultatif)</h2>
          {cv.experiences.map((x) => (
            <fieldset key={x.id}>
              {([["role", "Poste"], ["company", "Entreprise"], ["period", "Période"]] as const).map(([k, l]) => (
                <label key={k}>{l}<input value={x[k]} onChange={(e) => setExp(x.id, k, e.target.value)} /></label>
              ))}
              <label>Missions<textarea value={x.details} onChange={(e) => setExp(x.id, "details", e.target.value)} /></label>
              <button onClick={() => setCv((c) => ({ ...c, experiences: c.experiences.filter((e) => e.id !== x.id) }))}>Supprimer</button>
            </fieldset>
          ))}
          <button onClick={addExp}>Ajouter une expérience</button>
          <label>Compétences<textarea value={cv.skills} onChange={(e) => set("skills", e.target.value)} /></label>
          <button onClick={() => window.confirm("Effacer tout le brouillon ?") && setCv(emptyCV)}>Effacer mes données</button>
        </div>
        <div className="preview"><Preview cv={cv} /></div>
      </main>
    </>
  );
}
