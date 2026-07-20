import React, { useState } from "react";
import { useApiMutation } from "../hooks/useApi";
import { contactApi } from "../services/endpoints";

const DevisPage = () => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    service: "",
    description: "",
    budget: "",
    delai: "", // Changé : deadline -> delai
    nom: "", // Changé : name -> nom
    email: "",
    telephone: "", // Changé : phone -> telephone
    entreprise: "", // Changé : company -> entreprise
  });

  const services = [
    {
      id: "web",
      name: "Développement Web",
      price: "50k – 500k FCFA",
      icon: "globe",
      color: "blue",
    },
    {
      id: "network",
      name: "Infrastructure Réseau",
      price: "150k – 2M FCFA",
      icon: "server",
      color: "slate",
    },
    {
      id: "security",
      name: "Cybersécurité",
      price: "100k – 800k FCFA",
      icon: "shield",
      color: "red",
    },
    {
      id: "training",
      name: "Formation IT",
      price: "35k – 150k FCFA",
      icon: "graduation",
      color: "emerald",
    },
    {
      id: "marketing",
      name: "Marketing Digital",
      price: "50k – 300k/mois FCFA",
      icon: "chart",
      color: "amber",
    },
    {
      id: "consulting",
      name: "Conseil IT",
      price: "75k – 500k FCFA",
      icon: "bulb",
      color: "violet",
    },
    {
      id: "other",
      name: "Autre",
      price: "Sur devis",
      icon: "search",
      color: "gray",
    },
  ];

  const handleServiceSelect = (service) => {
    setSelectedService(service.id);
    setFormData({ ...formData, service: service.name });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const { mutate: save, isPending: isDevisCreating } = useApiMutation(
    (data) => contactApi.createDevis(data),
    {
      successMsg: "Devis Envoyé avec succès",
    },
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    save(formData, {
      onSuccess: () => {
        setFormData({
          service: "",
          description: "",
          budget: "",
          delai: "",
          nom: "",
          email: "",
          telephone: "",
          entreprise: "",
        });
        setSelectedService(null);
        setStep(1);
      },
    });
  };

  const getIcon = (iconName) => {
    switch (iconName) {
      case "globe":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
            />
          </svg>
        );
      case "server":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
            />
          </svg>
        );
      case "shield":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        );
      case "graduation":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 14l9-5-9-5-9 5 9 5z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
            />
          </svg>
        );
      case "chart":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
            />
          </svg>
        );
      case "bulb":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9.663 17h4.674a1 1 0 01.992.883l.19 1.717a1 1 0 01-.992 1.11h-4.854a1 1 0 01-.992-1.11l.19-1.717a1 1 0 01.992-.883zm-7.403-9a8 8 0 1115.48 3.315c-.412 1.152-1.24 2.139-2.32 2.75l-.39.22c-1.12.633-1.83 1.76-1.83 2.96v.755h-4v-.755c0-1.2-.71-2.327-1.83-2.96l-.39-.22c-1.08-.611-1.908-1.598-2.32-2.75A7.96 7.96 0 012.26 8z"
            />
          </svg>
        );
      case "search":
        return (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <main
      className="flex-1"
      style={{
        borderColor: "rgb(36, 48, 66)",
        borderWidth: "0px",
        borderStyle: "solid",
        boxSizing: "border-box",
        flex: "1 1 0%",
        color: "rgb(220, 224, 229)",
        fontFamily: '"Space Grotesk", "DM Sans", sans-serif',
        fontSize: "16px",
        letterSpacing: "-0.16px",
      }}
    >
      <div
        className="min-h-screen"
        style={{
          boxSizing: "border-box",
          minHeight: "100vh",
          backgroundColor: "rgb(11, 17, 25)",
        }}
      >
        <section
          className="max-w-3xl mx-auto px-4 sm:px-6 py-14"
          style={{
            boxSizing: "border-box",
            marginLeft: "auto",
            marginRight: "auto",
            maxWidth: "48rem",
            paddingTop: "3.5rem",
            paddingBottom: "3.5rem",
            paddingLeft: "1.5rem",
            paddingRight: "1.5rem",
          }}
        >
          <form onSubmit={handleSubmit}>
            <div
              className="rounded-2xl shadow-sm overflow-hidden"
              style={{
                boxSizing: "border-box",
                borderColor: "rgb(36, 48, 66)",
                borderWidth: "1px",
                borderStyle: "solid",
                overflow: "hidden",
                borderRadius: "1rem",
                backgroundColor: "rgb(11, 17, 25)",
                boxShadow: "rgba(0, 0, 0, 0.3) 0px 1px 2px 0px",
              }}
            >
              <div
                className="px-7 py-5 border-b"
                style={{
                  boxSizing: "border-box",
                  borderColor: "rgb(36, 48, 66)",
                  borderWidth: "0px 0px 1px",
                  borderStyle: "solid",
                  backgroundColor: "rgba(32, 44, 60, 0.2)",
                  padding: "1.25rem 1.75rem",
                }}
              >
                <h2
                  className="text-lg font-bold"
                  style={{
                    boxSizing: "border-box",
                    margin: "0px",
                    fontFamily: '"Space Grotesk", sans-serif',
                    letterSpacing: "-0.02em",
                    lineHeight: "1.8",
                    fontSize: "18px",
                    color: "rgb(220, 224, 229)",
                  }}
                >
                  {step === 1
                    ? "Étape 1 — Votre projet"
                    : step === 2
                      ? "Étape 2 — Vos coordonnées"
                      : "Étape 3 — Confirmation"}
                </h2>
              </div>

              <div className="px-7 py-7" style={{ padding: "1.75rem" }}>
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {services.map((service) => (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => handleServiceSelect(service)}
                          style={{
                            boxSizing: "border-box",
                            borderColor:
                              selectedService === service.id
                                ? "rgb(45, 155, 210)"
                                : "rgb(36, 48, 66)",
                            borderWidth: "2px",
                            borderStyle: "solid",
                            backgroundColor:
                              selectedService === service.id
                                ? "rgba(45, 155, 210, 0.1)"
                                : "rgb(11, 17, 25)",
                            borderRadius: "24px",
                            padding: "0.875rem 1rem",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            transition: "all 0.2s ease",
                            textAlign: "left",
                            width: "100%",
                          }}
                        >
                          <div
                            style={{
                              color:
                                selectedService === service.id
                                  ? "rgb(45, 155, 210)"
                                  : "rgb(123, 137, 157)",
                            }}
                          >
                            {getIcon(service.icon)}
                          </div>
                          <div>
                            <p
                              style={{
                                margin: "0px",
                                fontWeight: "600",
                                fontSize: "14px",
                                color:
                                  selectedService === service.id
                                    ? "rgb(45, 155, 210)"
                                    : "rgb(220, 224, 229)",
                              }}
                            >
                              {service.name}
                            </p>
                            <p
                              style={{
                                margin: "0px",
                                fontSize: "12px",
                                color: "rgb(123, 137, 157)",
                              }}
                            >
                              {service.price}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <label style={{ fontSize: "14px", fontWeight: "600" }}>
                        Description du projet *
                      </label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        placeholder="Parlez-nous de vos besoins..."
                        style={{
                          width: "100%",
                          minHeight: "120px",
                          backgroundColor: "rgba(32, 44, 60, 0.2)",
                          borderColor: "rgb(36, 48, 66)",
                          borderWidth: "1px",
                          borderRadius: "12px",
                          padding: "1rem",
                          color: "white",
                          outline: "none",
                        }}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label style={{ fontSize: "14px", fontWeight: "600" }}>
                          Budget estimé *
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            backgroundColor: "rgba(32, 44, 60, 0.2)",
                            borderColor: "rgb(36, 48, 66)",
                            borderWidth: "1px",
                            borderRadius: "12px",
                            padding: "0.75rem",
                            color: "white",
                          }}
                        >
                          <option value="" style={{ background: "#0b1119" }}>
                            Sélectionner...
                          </option>
                          <option
                            value="lt100k"
                            style={{ background: "#0b1119" }}
                          >
                            Moins de 100k FCFA
                          </option>
                          <option
                            value="100k_500k"
                            style={{ background: "#0b1119" }}
                          >
                            100k – 500k FCFA
                          </option>
                          <option
                            value="500k_2m"
                            style={{ background: "#0b1119" }}
                          >
                            500k – 2M FCFA
                          </option>
                          <option
                            value="gt2m"
                            style={{ background: "#0b1119" }}
                          >
                            Plus de 2M FCFA
                          </option>
                          <option
                            value="flexible"
                            style={{ background: "#0b1119" }}
                          >
                            À définir
                          </option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label style={{ fontSize: "14px", fontWeight: "600" }}>
                          Délai souhaité *
                        </label>
                        <select
                          name="delai"
                          value={formData.delai}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            backgroundColor: "rgba(32, 44, 60, 0.2)",
                            borderColor: "rgb(36, 48, 66)",
                            borderWidth: "1px",
                            borderRadius: "12px",
                            padding: "0.75rem",
                            color: "white",
                          }}
                        >
                          <option value="" style={{ background: "#0b1119" }}>
                            Sélectionner...
                          </option>
                          <option
                            value="urgent"
                            style={{ background: "#0b1119" }}
                          >
                            Urgent (&lt; 2 semaines)
                          </option>
                          <option
                            value="court"
                            style={{ background: "#0b1119" }}
                          >
                            Court terme (1 mois)
                          </option>
                          <option
                            value="moyen"
                            style={{ background: "#0b1119" }}
                          >
                            Moyen terme (3 mois)
                          </option>
                          <option
                            value="long"
                            style={{ background: "#0b1119" }}
                          >
                            Long terme (6 mois+)
                          </option>
                          <option
                            value="flexible"
                            style={{ background: "#0b1119" }}
                          >
                            Flexible
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        style={{
                          backgroundColor: "rgb(45, 155, 210)",
                          color: "white",
                          fontWeight: "600",
                          padding: "0.75rem 2rem",
                          borderRadius: "12px",
                          cursor: "pointer",
                        }}
                      >
                        Suivant
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label style={{ fontSize: "14px", fontWeight: "600" }}>
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          name="nom"
                          value={formData.nom}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            backgroundColor: "rgba(32, 44, 60, 0.2)",
                            borderColor: "rgb(36, 48, 66)",
                            borderWidth: "1px",
                            borderRadius: "12px",
                            padding: "0.75rem",
                            color: "white",
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <label style={{ fontSize: "14px", fontWeight: "600" }}>
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            backgroundColor: "rgba(32, 44, 60, 0.2)",
                            borderColor: "rgb(36, 48, 66)",
                            borderWidth: "1px",
                            borderRadius: "12px",
                            padding: "0.75rem",
                            color: "white",
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <label style={{ fontSize: "14px", fontWeight: "600" }}>
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          name="telephone"
                          value={formData.telephone}
                          onChange={handleChange}
                          style={{
                            width: "100%",
                            backgroundColor: "rgba(32, 44, 60, 0.2)",
                            borderColor: "rgb(36, 48, 66)",
                            borderWidth: "1px",
                            borderRadius: "12px",
                            padding: "0.75rem",
                            color: "white",
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <label style={{ fontSize: "14px", fontWeight: "600" }}>
                          Entreprise
                        </label>
                        <input
                          type="text"
                          name="entreprise"
                          value={formData.entreprise}
                          onChange={handleChange}
                          style={{
                            width: "100%",
                            backgroundColor: "rgba(32, 44, 60, 0.2)",
                            borderColor: "rgb(36, 48, 66)",
                            borderWidth: "1px",
                            borderRadius: "12px",
                            padding: "0.75rem",
                            color: "white",
                          }}
                        />
                      </div>
                    </div>
                    <div className="pt-4 flex justify-between items-center">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        style={{
                          color: "rgb(123, 137, 157)",
                          fontWeight: "500",
                        }}
                      >
                        Retour
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        style={{
                          backgroundColor: "rgb(45, 155, 210)",
                          color: "white",
                          fontWeight: "600",
                          padding: "0.75rem 2rem",
                          borderRadius: "12px",
                          cursor: "pointer",
                        }}
                      >
                        Suivant
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6 text-center py-4">
                    <div
                      style={{
                        backgroundColor: "rgba(45, 155, 210, 0.1)",
                        borderRadius: "50%",
                        width: "64px",
                        height: "64px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 1.5rem",
                        color: "rgb(45, 155, 210)",
                      }}
                    >
                      <svg
                        className="w-8 h-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3
                      style={{
                        fontSize: "20px",
                        fontWeight: "bold",
                        color: "white",
                      }}
                    >
                      Prêt à envoyer ?
                    </h3>
                    <p
                      style={{ color: "rgb(123, 137, 157)", fontSize: "14px" }}
                    >
                      Vérifiez vos informations avant de confirmer. Notre équipe
                      vous recontactera sous 24h.
                    </p>
                    <div className="pt-6 flex justify-between items-center">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        style={{
                          color: "rgb(123, 137, 157)",
                          fontWeight: "500",
                        }}
                      >
                        Retour
                      </button>
                      <button
                        type="submit"
                        disabled={isDevisCreating}
                        style={{
                          backgroundColor: "rgb(45, 155, 210)",
                          color: "white",
                          fontWeight: "600",
                          padding: "0.75rem 2rem",
                          borderRadius: "12px",
                          cursor: "pointer",
                          opacity: isDevisCreating ? 0.7 : 1,
                        }}
                      >
                        {isDevisCreating ? "Envoi..." : "Confirmer l'envoi"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
};

export default DevisPage;
