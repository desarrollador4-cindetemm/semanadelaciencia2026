// Antepone la ruta base (vite.config.js -> base) a un archivo de /public.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
