import config from '../config';

export const updateImageUrl = (url: string): string => {
  const newUrl = `${config.base_url}${url}`;
  return newUrl;
};
export const updateImageUrlAdmin = (url: string): string => {
  const newUrl = `${config.base_url}${url}`;
  return newUrl;
};
