export const getNumberEnv = (name: string, fallback: number): number => {
  const value = Number(process.env[name]);
  return Number.isNaN(value) ? fallback : value;
};
