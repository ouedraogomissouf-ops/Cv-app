import { CV } from "./types";

export function Preview({ cv }: { cv: CV }) {
  return (
    <article className="sheet">
      <h1>{cv.name || "Votre nom"}</h1>
      <p className="job">{cv.title || "Poste recherché"}</p>
      <p>{[cv.email, cv.phone, cv.city].filter(Boolean).join("  |  ")}</p>
      {cv.profile && (<><h2>Profil</h2><p>{cv.profile}</p></>)}
      {cv.experiences.length > 0 && <h2>Expériences</h2>}
      {cv.experiences.map((e) => (
        <section key={e.id}>
          <strong>{[e.role, e.company].filter(Boolean).join(", ")}</strong>
          <p>{e.period}</p>
          <p>{e.details}</p>
        </section>
      ))}
      {cv.skills && (<><h2>Compétences</h2><p>{cv.skills}</p></>)}
    </article>
  );
}
