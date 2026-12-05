const WORK_ITEMS_MOCK = [
  {
    id: "1",
    category: "nail",
    title: "Alongamento delicado",
    image: "https://picsum.photos/seed/nail1/600/750",
    order: 1,
  },
  {
    id: "2",
    category: "lashbrow",
    title: "Design e volume",
    image: "https://picsum.photos/seed/lashbrow1/600/750",
    order: 2,
  },
  {
    id: "3",
    category: "nail",
    title: "Nail art em nude",
    image: "https://picsum.photos/seed/nail2/600/750",
    order: 3,
  },
  {
    id: "4",
    category: "lashbrow",
    title: "Lash lift natural",
    image: "https://picsum.photos/seed/lashbrow2/600/750",
    order: 4,
  },
  {
    id: "5",
    category: "nail",
    title: "Francesinha moderna",
    image: "https://picsum.photos/seed/nail3/600/750",
    order: 5,
  },
  {
    id: "6",
    category: "lashbrow",
    title: "Sobrancelhas alinhadas",
    image: "https://picsum.photos/seed/lashbrow3/600/750",
    order: 6,
  },
];

export async function getWorkItems() {
  await new Promise((resolve) => window.setTimeout(resolve, 400));

  // TODO: replace with real API fetch once the backend endpoint is ready.
  return WORK_ITEMS_MOCK.map((item) => ({ ...item }));
}
