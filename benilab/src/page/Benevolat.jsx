import React, { useState } from "react";
import { useApiMutation } from "../hooks/useApi";
import { benevolatApi } from "../services/endpoints";

const JOURS = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche",
];

const MOMENTS = ["Matin", "Après-midi", "Soir"];

const DOMAINES = [
  "Accompagnement personnes âgées",
  "Aide alimentaire / banque alimentaire",
  "Soutien scolaire / jeunesse",
  "Environnement / écologie",
  "Sport et loisirs",
  "Culture et arts",
  "Aide administrative / informatique",
  "Santé et bien-être",
  "Autre",
];

const STATS = [
  { value: "7", label: "Programmes" },
  { value: "300+", label: "Jeunes / an" },
  { value: "2033", label: "Vision" },
  { value: "Lokossa", label: "Bénin" },
];

const EMPTY_FORM = {
  prenom: "",
  nom: "",
  email: "",
  telephone: "",
  date_naissance: "",
  ville: "",
  code_postal: "",
  adresse: "",
  jours_disponibles: [],
  moments_journee: [],
  heures_par_semaine: "",
  domaines_interet: [],
  competences: "",
  langues: "",
  a_deja_benevolee: null,
  motivation: "",
  comment_connu: "",
  urgence_nom: "",
  urgence_telephone: "",
};

/* --- Petits composants réutilisables --- */

const ICON_PATHS = {
  handshake: (
    <>
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
      <path d="M3 4h8" />
    </>
  ),
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  sprout: (
    <>
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </>
  ),
  message: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  alert: (
    <>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
};

const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {ICON_PATHS[name]}
  </svg>
);

const SectionCard = ({ icon, title, children }) => (
  <div className="rounded-2xl border border-[#243042] bg-[#121A26] overflow-hidden">
    <div className="flex items-center gap-3 px-6 py-4 border-b border-[#243042] bg-[#202C3C]/30">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon name={icon} />
      </span>
      <h2 className="font-heading text-base font-bold text-white tracking-tight">
        {title}
      </h2>
    </div>
    <div className="p-6">{children}</div>
  </div>
);

const Field = ({ label, required, children }) => (
  <div className="space-y-1.5">
    <label className="block text-sm font-medium text-[#DCE0E5]">
      {label}
      {required && <span className="text-accent"> *</span>}
    </label>
    {children}
  </div>
);

const Chip = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
      active
        ? "border-primary bg-primary/15 text-primary"
        : "border-[#243042] bg-transparent text-[#7B899D] hover:border-primary/50 hover:text-[#DCE0E5]"
    }`}
  >
    {children}
  </button>
);

const BenevolatPage = () => {
  const [form, setForm] = useState(EMPTY_FORM);

  const { mutate: postuler, isPending } = useApiMutation(
    (data) => benevolatApi.postuler(data),
    {
      successMsg: "Merci ! Votre candidature de bénévolat a bien été envoyée.",
      errorMsg: "Impossible d'envoyer votre candidature. Vérifiez le formulaire.",
    },
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const toggleInList = (key, val) => {
    setForm((f) => {
      const list = f[key];
      return {
        ...f,
        [key]: list.includes(val)
          ? list.filter((v) => v !== val)
          : [...list, val],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    postuler(form, {
      onSuccess: () => {
        setForm(EMPTY_FORM);
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#0B1119]">
      {/* --- Hero --- */}
      <section className="relative overflow-hidden border-b border-[#243042]">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
            <Icon name="handshake" className="h-4 w-4" />
            Bénévolat · Lokossa, Bénin
          </span>
          <h1 className="mt-5 font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Rejoignez l'équipe BENILAB
          </h1>
          <p className="mt-4 text-[#7B899D] leading-relaxed max-w-2xl mx-auto">
            BENILAB accélère l'employabilité, l'entrepreneuriat et l'intelligence
            artificielle des jeunes africains depuis Lokossa, Mono, Bénin. Vous
            souhaitez contribuer à cette mission ? Remplissez ce formulaire — les
            champs <span className="text-accent">*</span> sont obligatoires.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-[#243042] bg-[#121A26] px-4 py-3"
              >
                <div className="font-heading text-xl font-bold text-primary">
                  {s.value}
                </div>
                <div className="text-xs text-[#7B899D] mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Formulaire --- */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informations personnelles */}
          <SectionCard icon="user" title="Informations personnelles">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Prénom" required>
                <input
                  className="input"
                  name="prenom"
                  value={form.prenom}
                  onChange={handleChange}
                  required
                />
              </Field>
              <Field label="Nom" required>
                <input
                  className="input"
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  required
                />
              </Field>
              <Field label="Email" required>
                <input
                  className="input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </Field>
              <Field label="Téléphone">
                <input
                  className="input"
                  name="telephone"
                  value={form.telephone}
                  onChange={handleChange}
                />
              </Field>
              <Field label="Date de naissance">
                <input
                  className="input"
                  type="date"
                  name="date_naissance"
                  value={form.date_naissance}
                  onChange={handleChange}
                />
              </Field>
              <Field label="Ville">
                <input
                  className="input"
                  name="ville"
                  value={form.ville}
                  onChange={handleChange}
                />
              </Field>
              <Field label="Code postal">
                <input
                  className="input"
                  name="code_postal"
                  value={form.code_postal}
                  onChange={handleChange}
                />
              </Field>
              <Field label="Adresse">
                <input
                  className="input"
                  name="adresse"
                  value={form.adresse}
                  onChange={handleChange}
                />
              </Field>
            </div>
          </SectionCard>

          {/* Disponibilités */}
          <SectionCard icon="calendar" title="Disponibilités">
            <div className="space-y-6">
              <Field label="Jours disponibles">
                <div className="flex flex-wrap gap-2">
                  {JOURS.map((j) => (
                    <Chip
                      key={j}
                      active={form.jours_disponibles.includes(j)}
                      onClick={() => toggleInList("jours_disponibles", j)}
                    >
                      {j}
                    </Chip>
                  ))}
                </div>
              </Field>
              <Field label="Moments de la journée">
                <div className="flex flex-wrap gap-2">
                  {MOMENTS.map((m) => (
                    <Chip
                      key={m}
                      active={form.moments_journee.includes(m)}
                      onClick={() => toggleInList("moments_journee", m)}
                    >
                      {m}
                    </Chip>
                  ))}
                </div>
              </Field>
              <Field label="Heures disponibles par semaine">
                <input
                  className="input"
                  name="heures_par_semaine"
                  value={form.heures_par_semaine}
                  onChange={handleChange}
                  placeholder="Ex : 5 à 10 heures"
                />
              </Field>
            </div>
          </SectionCard>

          {/* Domaines et compétences */}
          <SectionCard icon="sprout" title="Domaines d'intérêt et compétences">
            <div className="space-y-6">
              <Field label="Domaines d'intérêt">
                <div className="flex flex-wrap gap-2">
                  {DOMAINES.map((d) => (
                    <Chip
                      key={d}
                      active={form.domaines_interet.includes(d)}
                      onClick={() => toggleInList("domaines_interet", d)}
                    >
                      {d}
                    </Chip>
                  ))}
                </div>
              </Field>
              <Field label="Compétences particulières">
                <textarea
                  className="input min-h-24"
                  name="competences"
                  value={form.competences}
                  onChange={handleChange}
                  placeholder="Décrivez vos compétences, savoir-faire..."
                />
              </Field>
              <Field label="Langues parlées">
                <input
                  className="input"
                  name="langues"
                  value={form.langues}
                  onChange={handleChange}
                  placeholder="Ex : Français, Fon, Anglais"
                />
              </Field>
            </div>
          </SectionCard>

          {/* Expérience et motivation */}
          <SectionCard icon="message" title="Expérience et motivation">
            <div className="space-y-6">
              <Field label="Avez-vous déjà fait du bénévolat ?">
                <div className="flex gap-2">
                  <Chip
                    active={form.a_deja_benevolee === true}
                    onClick={() =>
                      setForm((f) => ({ ...f, a_deja_benevolee: true }))
                    }
                  >
                    Oui
                  </Chip>
                  <Chip
                    active={form.a_deja_benevolee === false}
                    onClick={() =>
                      setForm((f) => ({ ...f, a_deja_benevolee: false }))
                    }
                  >
                    Non
                  </Chip>
                </div>
              </Field>
              <Field label="Pourquoi souhaitez-vous devenir bénévole ?" required>
                <textarea
                  className="input min-h-32"
                  name="motivation"
                  value={form.motivation}
                  onChange={handleChange}
                  required
                  placeholder="Partagez votre motivation..."
                />
              </Field>
              <Field label="Comment avez-vous connu notre organisation ?">
                <input
                  className="input"
                  name="comment_connu"
                  value={form.comment_connu}
                  onChange={handleChange}
                  placeholder="Réseaux sociaux, bouche à oreille, événement..."
                />
              </Field>
            </div>
          </SectionCard>

          {/* Contact d'urgence */}
          <SectionCard icon="alert" title="Contact d'urgence">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Nom du contact">
                <input
                  className="input"
                  name="urgence_nom"
                  value={form.urgence_nom}
                  onChange={handleChange}
                />
              </Field>
              <Field label="Téléphone du contact">
                <input
                  className="input"
                  name="urgence_telephone"
                  value={form.urgence_telephone}
                  onChange={handleChange}
                />
              </Field>
            </div>
          </SectionCard>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="btn-primary px-8 py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isPending ? "Envoi en cours..." : "Envoyer ma candidature"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default BenevolatPage;
