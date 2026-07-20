import api from './api'

// Auth

export const authApi = {
  login: (credentials) => api.post('/auth/login/', credentials),
  register: (data) => api.post('/auth/register/', data),
  getProfile: () => api.get('/auth/profile/'),
  refresh: (refresh) => api.post('/auth/refresh/', { refresh }),
}

// Blog
export const blogApi = {
  getArticles: (params) => api.get('/blog/articles/', { params }),
  getAdminArticles: () => api.get('/blog/admin/articles/'),
  getArticle: (slug) => api.get(`/blog/articles/${slug}/`),
  getAdminArticle: (id) => api.get(`/blog/admin/articles/${id}/`),
  likeArticle: (slug) => api.post(`/blog/articles/${slug}/like/`),
  createArticle: (data) => api.post('/blog/admin/articles/', data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  }),
  updateArticle: (id, data) => api.put(`/blog/admin/articles/${id}/`, data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    }
  }),
  deleteArticle: (id) => api.delete(`/blog/admin/articles/${id}/`),
  getCategories: () => api.get('/blog/categories/'),
  createCategory: (data) => api.post('/blog/admin/categories/', data),
  updateCategory: (id, data) => api.put(`/blog/admin/categories/${id}/`, data),
  deleteCategory: (id) => api.delete(`/blog/admin/categories/${id}/`),
  getTags: () => api.get('/blog/tags/'),
  createTag: (data) => api.post('/blog/admin/tags/', data),
  updateTag: (id, data) => api.put(`/blog/admin/tags/${id}/`, data),
  deleteTag: (id) => api.delete(`/blog/admin/tags/${id}/`),
}

// Formations
export const formationApi = {
  getFormations: (params) => api.get('/formations/', { params }),
  getAdminFormations: () => api.get('/formations/admin/'),
  getFormation: (slug) => api.get(`/formations/${slug}/`),
  getAdminFormation: (id) => api.get(`/formations/admin/${id}/`),
  createFormation: (data) => api.post('/formations/admin/', data),
  updateFormation: (id, data) => api.put(`/formations/admin/${id}/`, data),
  deleteFormation: (id) => api.delete(`/formations/admin/${id}/`),
  getInscriptions: () => api.get('/formations/inscriptions/'),
  getAdminInscriptions: () => api.get('/formations/inscriptions/admin/'),
  getAdminInscription: (id) => api.get(`/formations/inscriptions/admin/${id}/`),
  createInscription: ({ formationId, data }) => api.post(`/formations/${formationId}/inscrire/`, data),
  updateInscription: (id, data) => api.put(`/formations/inscriptions/admin/${id}/`, data),
  deleteInscription: (id) => api.delete(`/formations/inscriptions/admin/${id}/`),
}
export const programmeApi = {
  getProgrammes: (params) => api.get('/programmes/', { params }),
  getAdminProgrammes: () => api.get('/programmes/admin/'),
  getProgramme: (slug) => api.get(`/programmes/${slug}/`),
  getAdminProgramme: (id) => api.get(`/programmes/admin/${id}/`),
  createProgramme: (data) => api.post('/programmes/admin/', data),
  updateProgramme: (id, data) => api.put(`/programmes/admin/${id}/`, data),
  deleteProgramme: (id) => api.delete(`/programmes/admin/${id}/`),
}

// Projets
export const projetApi = {
  getProjets: (params) => api.get('/projets/', { params }),
  getAdminProjets: () => api.get('/projets/admin/'),
  getProjet: (slug) => api.get(`/projets/${slug}/`),
  getAdminProjet: (id) => api.get(`/projets/admin/${id}/`),
  createProjet: (data) => api.post('/projets/admin/', data),
  updateProjet: (id, data) => api.put(`/projets/admin/${id}/`, data),
  deleteProjet: (id) => api.delete(`/projets/admin/${id}/`),
}

// Services
export const serviceApi = {
  getServices: () => api.get('/services/'),
  getAdminServices: () => api.get('/services/admin/'),
  getService: (slug) => api.get(`/services/${slug}/`),
  getAdminService: (id) => api.get(`/services/admin/${id}/`),
  createService: (data) => api.post('/services/admin/', data),
  updateService: (id, data) => api.put(`/services/admin/${id}/`, data),
  deleteService: (id) => api.delete(`/services/admin/${id}/`),
}

// Pages
export const pageApi = {
  getPages: () => api.get('/pages/pages/'),
  getPage: (slug) => api.get(`/pages/pages/${slug}/`),
  createPage: (data) => api.post('/pages/pages/', data),
  updatePage: (slug, data) => api.put(`/pages/pages/${slug}/`, data),
  deletePage: (slug) => api.delete(`/pages/pages/${slug}/`),
  getPartners: () => api.get('/pages/partners/'),
  createPartner: (data) => api.post('/pages/partners/', data),
  updatePartner: (id, data) => api.put(`/pages/partners/${id}/`, data),
  deletePartner: (id) => api.delete(`/pages/partners/${id}/`),
  getPoles: () => api.get('/pages/poles/'),
  createPole: (data) => api.post('/pages/poles/', data),
  updatePole: (id, data) => api.put(`/pages/poles/${id}/`, data),
  deletePole: (id) => api.delete(`/pages/poles/${id}/`),
}

// Contact
export const contactApi = {
  getMessages: () => api.get('/contact/messages/'),
  getMessage: (id) => api.get(`/contact/messages/${id}/`),
  deleteMessage: (id) => api.delete(`/contact/messages/${id}/`),
  markAsRead: (id) => api.patch(`/contact/messages/${id}/`, { is_read: true }),
  getDevis: () => api.get('/contact/devis/'),
  createDevis: (data) => api.post('/contact/devis/', data),
  createMessage: (data) => api.post('/contact/messages/', data),
  getDevisItem: (id) => api.get(`/contact/devis/${id}/`),
  updateDevisStatus: (id, status) => api.patch(`/contact/devis/${id}/`, { status }),
  deleteDevis: (id) => api.delete(`/contact/devis/${id}/`),
  getNewsletter: () => api.get('/contact/newsletter/'),
  deleteNewsletter: (id) => api.delete(`/contact/newsletter/${id}/`),
}

// Bénévolat
export const benevolatApi = {
  postuler: (data) => api.post('/benevolat/postuler/', data),
  getCandidatures: () => api.get('/benevolat/'),
  getCandidature: (id) => api.get(`/benevolat/${id}/`),
  updateCandidature: (id, data) => api.patch(`/benevolat/${id}/`, data),
  deleteCandidature: (id) => api.delete(`/benevolat/${id}/`),
}

// Users
export const userApi = {
  getUsers: () => api.get('/auth/users/'),
  getUser: (id) => api.get(`/auth/users/${id}/`),
  createUser: (data) => api.post('/auth/users/', data),
  updateUser: (id, data) => api.put(`/auth/users/${id}/`, data),
  deleteUser: (id) => api.delete(`/auth/users/${id}/`),
}