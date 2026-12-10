import api from "./api";

export async function getImages(section) {
  const response = await api.get("/api/landing-images/",
    {
      params: { section },
    },
  );
  return response.data;
}
