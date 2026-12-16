import api from "./api";

export async function getServiceCategories() {
  const { data } = await api.get("/api/services/");

  const categoriesMap = new Map();

  data.forEach((service) => {
    const categoryId = service.category_id;

    if (!categoriesMap.has(categoryId)) {
      categoriesMap.set(categoryId, {
        id: categoryId,
        name: service.category_name,
        services: [],
      });
    }

    categoriesMap.get(categoryId).services.push({
      id: service.id,
      name: service.name,
      description: service.description,
      price: Number(service.price),
      durationMinutes: service.duration,

      additionalServices: service.additional_services.map((additional) => ({
        id: additional.id,
        name: additional.name,
        description: additional.description,
        price: Number(additional.price),
        durationMinutes: additional.duration,
      })),
    });
  });

  return Array.from(categoriesMap.values());
}
