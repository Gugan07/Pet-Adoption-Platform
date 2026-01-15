import API from './api';

export const petService = {
  getPets: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await API.get(`/pets?${params}`);
    return response.data;
  },

  getPetById: async (id) => {
    const response = await API.get(`/pets/${id}`);
    return response.data;
  },

  createPet: async (petData) => {
    const response = await API.post('/pets', petData);
    return response.data;
  },

  updatePet: async (id, petData) => {
    const response = await API.put(`/pets/${id}`, petData);
    return response.data;
  },

  deletePet: async (id) => {
    const response = await API.delete(`/pets/${id}`);
    return response.data;
  },

  getShelterPets: async () => {
    const response = await API.get('/pets/shelter/my-pets');
    return response.data;
  }
};
