import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const resumeAPI = {
    generateAI: (data) => API.post(`/resume/ai-generate`, data),
    extractURLsAI: (data) => API.post(`/resume/ai-extract-urls`, data)
};
