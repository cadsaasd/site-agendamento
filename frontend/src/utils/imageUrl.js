export function getImageUrl(item, width) {
  return item.image.replace(
    "/upload/",
    `/upload/f_auto,q_auto,c_limit,w_${width}/`,
  );
}
