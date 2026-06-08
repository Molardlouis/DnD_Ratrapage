export const buildHealthResponse = () => {
  return {
    status: "ok",
    service: "dnd-character-backend",
    timestamp: new Date().toISOString(),
  };
};
