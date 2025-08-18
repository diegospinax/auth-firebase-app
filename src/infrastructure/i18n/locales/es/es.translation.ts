const es = {
  auth: {
    title: "Autenticación",
  },
  fields: {
    name: "Nombre",
    maritalStatus: "Estado Civil",
    email: "Correo Electrónico",
    password: "Contraseña",
  },
  marital: {
    single: "Soltero/a",
    married: "Casado/a",
    cohabiting: "Unión libre",
    divorced: "Divorciado/a",
    widowed: "Viudo/a",
    other: "Otro",
  },
  placeholders: {
    name: "Tu nombre",
    maritalStatus: "Seleccione…",
    email: "correo@dominio.com",
    password: "Mínimo 6 caracteres",
  },
  actions: {
    signIn: "Ingresar",
    register: "Registrarse",
    signInWithGoogle: "Iniciar sesión con Google",
  },
  messages: {
    registerSuccess: "Registro exitoso",
    loginSuccess: "Inicio de sesión exitoso",
    googleSuccess: "Autenticado con Google",
  },
  errors: {
    requiredName: "El nombre es obligatorio.",
    requiredMarital: "Selecciona tu estado civil.",
    passwordMin: "La contraseña debe tener al menos 6 caracteres.",
  },
  labels: {
    alreadyAccount: "¿Ya tienes cuenta? Inicia sesión",
    noAccount: "¿No tienes cuenta? Regístrate",
  },
  error: "Ha ocurrido un error",
  login: "Iniciar sesión",
  welcome: "Bienvenido",
  logout: "Cerrar Sesión",

  order: {
    card: {
      address: {
        label: "Dirección de envío",
        street: "Calle",
      },
      tracking_number: "Número de seguimiento",
      products: "Productos",
    },
    status: {
      pending: "pendiente",
      delivered: "entregado",
    },
    label: "Mis Ordenes"
  },
};

export default es;
