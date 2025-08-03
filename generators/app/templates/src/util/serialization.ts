export const serialize: (obj: unknown) => unknown = (obj: unknown) => {
  if (Array.isArray(obj)) {
    return JSON.stringify(obj.map((i) => serialize(i)));
  } else if (typeof obj === 'object' && obj !== null) {
    return Object.keys(obj)
      .sort((k1, k2) => k1.localeCompare(k2))
      .map((k) => `${serialize(obj[k as keyof unknown])}`)
      .join('|');
  }

  return obj;
};

export const buildKeyFromObject: (obj: unknown) => string = (obj: unknown) => {
  return btoa(serialize(obj) as string);
};
