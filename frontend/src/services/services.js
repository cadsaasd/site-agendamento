import api from "./api";

export async function getServiceCategories() {
  const { data } = await api.get("/api/services/");
  
  const categoriesMap = new Map();

  data.forEach((service) => {
    const slug = service.category_slug;

    if (!categoriesMap.has(slug)) {
      categoriesMap.set(slug, {
        id: slug,
        name: service.category_name,
        services: [],
      });
    }

    categoriesMap.get(slug).services.push({
      id: service.id,
      name: service.name,
      description: service.description,
      price: Number(service.price),
      durationMinutes: service.duration,
    });
  });

  return Array.from(categoriesMap.values());
}
