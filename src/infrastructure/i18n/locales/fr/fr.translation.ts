const fr = {
  auth: {
    title: "Authentification",
  },
  fields: {
    name: "Nom",
    maritalStatus: "État civil",
    email: "Courriel",
    password: "Mot de passe",
  },
  marital: {
    single: "Célibataire",
    married: "Marié(e)",
    cohabiting: "Union libre",
    divorced: "Divorcé(e)",
    widowed: "Veuf/Veuve",
    other: "Autre",
  },
  placeholders: {
    name: "Votre nom",
    maritalStatus: "Sélectionnez…",
    email: "nom@exemple.com",
    password: "Au moins 6 caractères",
  },
  actions: {
    signIn: "Se connecter",
    register: "S'inscrire",
    signInWithGoogle: "Se connecter avec Google",
  },
  messages: {
    registerSuccess: "Inscription réussie",
    loginSuccess: "Connexion réussie",
    googleSuccess: "Connecté avec Google",
  },
  errors: {
    requiredName: "Le nom est obligatoire.",
    requiredMarital: "Veuillez choisir votre état civil.",
    passwordMin: "Le mot de passe doit comporter au moins 6 caractères.",
  },
  labels: {
    alreadyAccount: "Vous avez déjà un compte ? Se connecter",
    noAccount: "Vous n'avez pas de compte ? Inscrivez-vous",
  },
  error: "Une erreur s'est produite",
  login: "Se connecter",
  welcome: "Accueillir",
  logout: "Se déconnecter",

  order: {
    card: {
      address: {
        label: "Adresse de livraison",
        street: "Rue",
      },
      tracking_number: "Numéro de suivi",
      products: "Produits",
    },
    status: {
      pending: "en attente",
      delivered: "livré",
    },
    label: "Mes Commandes"
  },
};

export default fr;
