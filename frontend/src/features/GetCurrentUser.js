import api from '../../utils/axios.js';

export async function getCurrentUser() {
  try {
    const response = await api.get('/api/me');
    return response.data;
  } catch (error) {
    console.error('Error fetching current user:', error);
    return null;
  }
}