export const ROLES = {
  admin: 'Administrateur',
  teacher: 'Formateur',
  student: 'Étudiant',
  client: 'Client',
}

export const NIVEAU_FORMATION = {
  debutant: 'Débutant',
  intermediaire: 'Intermédiaire',
  avance: 'Avancé',
}

export const MODALITE_FORMATION = {
  presentiel: 'Présentiel',
  en_ligne: 'En ligne',
  hybride: 'Hybride',
}

export const STATUT_PROJET = {
  developpe: 'Développé',
  incube: 'Incubé',
  en_cours: 'En cours',
}

export const STATUT_INSCRIPTION = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  cancelled: 'Annulée',
}

export const STATUT_DEVIS = {
  pending: 'En attente',
  processing: 'En traitement',
  sent: 'Envoyé',
  accepted: 'Accepté',
  rejected: 'Refusé',
}

export const STATUT_BENEVOLAT = {
  pending: 'En attente',
  en_cours: 'En cours',
  accepted: 'Accepté',
  rejected: 'Refusé',
}

export const SUJET_CONTACT = {
  devis: 'Demande de devis',
  info: 'Information service',
  formation: 'Formation',
  partenariat: 'Partenariat',
  autre: 'Autre',
}

export const BUDGET_DEVIS = {
  lt100k: 'Moins de 100k FCFA',
  '100k_500k': '100k – 500k FCFA',
  '500k_2m': '500k – 2M FCFA',
  gt2m: 'Plus de 2M FCFA',
  flexible: 'À définir',
}

export const DELAI_DEVIS = {
  urgent: 'Urgent (< 2 semaines)',
  court: 'Court terme (1 mois)',
  moyen: 'Moyen terme (3 mois)',
  long: 'Long terme (6 mois+)',
  flexible: 'Flexible',
}

export const STATUS_COLORS = {
  pending: 'text-yellow-400 bg-yellow-400/10',
  en_cours: 'text-blue-400 bg-blue-400/10',
  confirmed: 'text-green-400 bg-green-400/10',
  cancelled: 'text-red-400 bg-red-400/10',
  processing: 'text-blue-400 bg-blue-400/10',
  sent: 'text-purple-400 bg-purple-400/10',
  accepted: 'text-green-400 bg-green-400/10',
  rejected: 'text-red-400 bg-red-400/10',
}