import axiosClient from './axiosClient';

export const getAllLapangan = () => {
  return axiosClient.get('/lapangan');
};
