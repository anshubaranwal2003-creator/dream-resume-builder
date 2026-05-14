// src/services/api.js
// Axios instance with JWT interceptors and full API methods

import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// ── Axios Instance ────────────────────────────────────────────
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Request Interceptor: attach JWT ──────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor: handle 401 / token refresh ─────────
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(({ resolve, reject }) =>
    error ? reject(error) : resolve(token));
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) =>
          failedQueue.push({ resolve, reject })
        ).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post(`${BASE_URL}/auth/refresh`,
          { refreshToken });

        const newToken = data.data.accessToken;
        localStorage.setItem('accessToken', newToken);
        localStorage.setItem('refreshToken', data.data.refreshToken);

        api.defaults.headers.Authorization = `Bearer ${newToken}`;
        processQueue(null, newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

// ── Auth API ─────────────────────────────────────────────────
export const authApi = {
  register:       (data) => api.post('/auth/register', data),
  login:          (data) => api.post('/auth/login', data),
  refresh:        (token) => api.post('/auth/refresh', { refreshToken: token }),
  forgotPassword: (email) => api.post(`/auth/forgot-password?email=${email}`),
  resetPassword:  (token, pwd) =>
    api.post(`/auth/reset-password?token=${token}&newPassword=${pwd}`),
  verifyEmail:    (token) => api.get(`/auth/verify-email?token=${token}`),
};

// ── Resume API ────────────────────────────────────────────────
export const resumeApi = {
  getAll:       ()         => api.get('/resumes'),
  getById:      (id)       => api.get(`/resumes/${id}`),
  create:       (data)     => api.post('/resumes', data),
  update:       (id, data) => api.put(`/resumes/${id}`, data),
  delete:       (id)       => api.delete(`/resumes/${id}`),
  duplicate:    (id)       => api.post(`/resumes/${id}/duplicate`),
  setDefault:   (id)       => api.patch(`/resumes/${id}/set-default`),
  share:        (id, data) => api.post(`/resumes/${id}/share`, data),
  getShared:    (token, pwd) =>
    api.get(`/resumes/shared/${token}`, { params: { password: pwd } }),
};

// ── Section APIs ──────────────────────────────────────────────
export const sectionApi = {
  // Work Experience
  addExperience:    (resumeId, data) =>
    api.post(`/resumes/${resumeId}/experience`, data),
  updateExperience: (resumeId, id, data) =>
    api.put(`/resumes/${resumeId}/experience/${id}`, data),
  deleteExperience: (resumeId, id) =>
    api.delete(`/resumes/${resumeId}/experience/${id}`),

  // Education
  addEducation:    (resumeId, data) =>
    api.post(`/resumes/${resumeId}/education`, data),
  updateEducation: (resumeId, id, data) =>
    api.put(`/resumes/${resumeId}/education/${id}`, data),
  deleteEducation: (resumeId, id) =>
    api.delete(`/resumes/${resumeId}/education/${id}`),

  // Skills
  addSkill:    (resumeId, data) => api.post(`/resumes/${resumeId}/skills`, data),
  deleteSkill: (resumeId, id)   => api.delete(`/resumes/${resumeId}/skills/${id}`),
  bulkSkills:  (resumeId, data) =>
    api.put(`/resumes/${resumeId}/skills/bulk`, data),

  // Projects
  addProject:    (resumeId, data)     => api.post(`/resumes/${resumeId}/projects`, data),
  updateProject: (resumeId, id, data) =>
    api.put(`/resumes/${resumeId}/projects/${id}`, data),
  deleteProject: (resumeId, id) =>
    api.delete(`/resumes/${resumeId}/projects/${id}`),

  // Certifications
  addCert:    (resumeId, data)     => api.post(`/resumes/${resumeId}/certifications`, data),
  updateCert: (resumeId, id, data) =>
    api.put(`/resumes/${resumeId}/certifications/${id}`, data),
  deleteCert: (resumeId, id) =>
    api.delete(`/resumes/${resumeId}/certifications/${id}`),
};

// ── ATS / AI API ──────────────────────────────────────────────
export const atsApi = {
  score:       (resumeId)        => api.get(`/ats/score/${resumeId}`),
  analyzeJD:   (data)            => api.post('/ats/analyze-jd', data),
  suggestions: (resumeId, role)  =>
    api.post('/ats/suggestions', { resumeId, targetRole: role }),
};

// ── Export API ────────────────────────────────────────────────
export const exportApi = {
  pdf: (resumeId) =>
    api.get(`/export/pdf/${resumeId}`, { responseType: 'blob' }).then((res) => {
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `resume_${resumeId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    }),
};

export default api;
