export const BASE_URL = "http://localhost:5000";

export const API_PATHS = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    ME: "/api/auth/me",
  },

  USERS: {
    UPDATE_PROFILE: "/api/users/profile",
    DELETE_RESUME: "/api/users/resume",
    PUBLIC_PROFILE: (id) => `/api/users/${id}`,
  },

  JOBS: {
    CREATE: "/api/jobs",
    GET_ALL: "/api/jobs",
    GET_BY_ID: (id) => `/api/jobs/${id}`,
    UPDATE: (id) => `/api/jobs/${id}`,
    DELETE: (id) => `/api/jobs/${id}`,
    TOGGLE_CLOSE: (id) => `/api/jobs/${id}/toggle-close`,
    EMPLOYER_JOBS: "/api/jobs/get-jobs-employer",
  },

  APPLICATIONS: {
    APPLY: (jobId) => `/api/applications/${jobId}`,
    MY_APPLICATIONS: "/api/applications/my",
    JOB_APPLICANTS: (id) => `/api/applications/job/${id}`,
    GET_BY_ID: (id) => `/api/applications/${id}`,
    UPDATE_STATUS: (id) => `/api/applications/${id}/status`,
  },

  SAVED_JOBS: {
    SAVE: (jobId) => `/api/save-jobs/${jobId}`,
    UNSAVE: (jobId) => `/api/save-jobs/${jobId}`,
    MY_SAVED: "/api/save-jobs/my",
  },

  ANALYTICS: {
    EMPLOYER_OVERVIEW: "/api/analytics/overview",
  },
  IMAGE:{
    UPLOAD_IMAGE: "/api/auth/upload-image",
  }
};
