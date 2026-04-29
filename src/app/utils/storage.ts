import { services as defaultServices, Service } from "../data/services";

const SERVICES_KEY = "cape_services";
const FAVORITES_KEY = "cape_favorites";

export const getServices = (): Service[] => {
  const stored = localStorage.getItem(SERVICES_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  // Initialize with default services
  localStorage.setItem(SERVICES_KEY, JSON.stringify(defaultServices));
  return defaultServices;
};

export const saveService = (service: Service): void => {
  const current = getServices();
  const index = current.findIndex((s) => s.id === service.id);
  if (index >= 0) {
    current[index] = service;
  } else {
    current.push(service);
  }
  localStorage.setItem(SERVICES_KEY, JSON.stringify(current));
};

export const deleteService = (id: string): void => {
  const current = getServices();
  const updated = current.filter((s) => s.id !== id);
  localStorage.setItem(SERVICES_KEY, JSON.stringify(updated));
  
  // Also remove from favorites if present
  const favorites = getFavorites();
  if (favorites.includes(id)) {
    toggleFavorite(id);
  }
};

export const getFavorites = (): string[] => {
  const stored = localStorage.getItem(FAVORITES_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
};

export const toggleFavorite = (id: string): void => {
  const favorites = getFavorites();
  const index = favorites.indexOf(id);
  if (index >= 0) {
    favorites.splice(index, 1);
  } else {
    favorites.push(id);
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
};

export const isFavorite = (id: string): boolean => {
  return getFavorites().includes(id);
};
