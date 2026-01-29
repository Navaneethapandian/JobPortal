import api from "./axiosInstance";
import { API_PATHS } from "./apiPath";

export const uploadImage = (file) => {
  const formData = new FormData();
  formData.append("image", file);

  return api.post(API_PATHS.IMAGE.UPLOAD_IMAGE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
