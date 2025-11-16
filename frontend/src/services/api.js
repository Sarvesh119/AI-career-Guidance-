import axios from 'axios';
const API = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

function authHeaders(){
  const token = localStorage.getItem('ai_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function register(payload){
  return axios.post(`${API}/auth/register`, payload).then(r => r.data);
}
export async  function login(payload){
  return axios.post(`${API}/auth/login`, payload).then(r => r.data);
}

export async function saveProfileToServer(profile){
  return axios.post(`${API}/profiles`, profile, { headers: authHeaders() }).then(r => r.data);
}

export async function getRecommendations(profile){
  return axios.post(`${API}/careers/recommend`, profile, { headers: authHeaders() }).then(r => r.data);
}

export async function fetchCatalog(){
  return axios.get(`${API}/careers/catalog`, { headers: authHeaders() }).then(r => r.data);
}

export async function askChatbot(message, context = {}) {
  return axios
    .post(`${API}/chatbot`, { message, context }, { headers: authHeaders() })
    .then(r => r.data);
}


export async function getProfile() {
  const res = await axios.get(`${API}/profiles/me`, { headers: authHeaders() });
  return res.data;
}
