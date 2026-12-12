// Valide un paramètre d'URL (:projectId, :taskId) : entier strictement positif
export function parseId(value: string | undefined): number | null {
  if (value === undefined || !/^[1-9]\d*$/.test(value)) return null;
  return Number(value);
}