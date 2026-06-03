import { AuthProvider } from 'react-admin';

// Identifiants valides (simulés)
const VALID_USERS = [
  { email: 'admin@tsenafood.com', password: 'admin123', role: 'admin', firstname: 'Admin', lastname: 'Tsena' },
  { email: 'rh@tsenafood.com', password: 'rh123', role: 'rh', firstname: 'RH', lastname: 'User' },
];

export const authProvider: AuthProvider = {
  // Connexion sans appel API
  login: async ({ email, password }) => {
    const user = VALID_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      throw new Error('Email ou mot de passe incorrect');
    }

    // Stocker l'utilisateur dans localStorage (sans token)
    localStorage.setItem('user', JSON.stringify(user));
    return Promise.resolve();
  },

  // Déconnexion
  logout: async () => {
    localStorage.removeItem('user');
    return Promise.resolve();
  },

  // Vérifier si l'utilisateur est connecté
  checkAuth: async () => {
    const user = localStorage.getItem('user');
    return user ? Promise.resolve() : Promise.reject();
  },

  // Récupérer les permissions/role
  getPermissions: async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.role || 'guest';
  },

  // Récupérer l'identité de l'utilisateur
  getIdentity: async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return {
      id: user.email,
      fullName: `${user.firstname} ${user.lastname}`,
    };
  },
};