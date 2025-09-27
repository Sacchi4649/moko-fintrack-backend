export const disallowedSortFields = [
  "createdAt",
  "createdBy",
  "updatedAt",
  "updatedBy",
  "deletedAt",
  "deletedBy",
];

export const sanitizeSortField = (
  input: string,
  fallback: string = "id"
): string => {
  return disallowedSortFields.includes(input) ? fallback : input;
};
