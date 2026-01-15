import API from './api';

export const adoptionService = {
  createAdoption: async (adoptionData) => {
    const response = await API.post('/adoptions', adoptionData);
    return response.data;
  },

  getUserAdoptions: async () => {
    const response = await API.get('/adoptions/my-applications');
    return response.data;
  },

  getShelterAdoptions: async () => {
    const response = await API.get('/adoptions/shelter/applications');
    return response.data;
  },

  updateAdoptionStatus: async (id, status) => {
    const response = await API.put(`/adoptions/${id}`, { status });
    return response.data;
  },

  getAdoptionById: async (id) => {
    const response = await API.get(`/adoptions/${id}`);
    return response.data;
  }
};
