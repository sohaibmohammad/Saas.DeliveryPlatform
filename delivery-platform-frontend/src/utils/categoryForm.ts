export const CATEGORY_NAME_MAX_LENGTH = 100;

export function validateCategoryName(name: string): string | undefined {
  const trimmed = name.trim();
  if (!trimmed) return "Category name is required.";
  if (trimmed.length > CATEGORY_NAME_MAX_LENGTH) {
    return `Category name must be ${CATEGORY_NAME_MAX_LENGTH} characters or fewer.`;
  }
  return undefined;
}
