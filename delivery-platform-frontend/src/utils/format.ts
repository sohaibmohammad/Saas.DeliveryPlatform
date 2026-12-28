export function formatJOD(amount: number): string {
  return `${amount.toFixed(3)} JOD`;
}

export function formatCompactJOD(amount: number): string {
  return `${amount.toFixed(2)} JOD`;
}

export function getDisplayName(email: string | undefined): string {
  if (!email) return "there";
  const localPart = email.split("@")[0]?.replace(/[._-]+/g, " ").trim();
  if (!localPart) return "there";
  return localPart
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getInitials(email: string | undefined): string {
  if (!email) return "?";
  const name = getDisplayName(email);
  const parts = name.split(" ").filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]?.charAt(0) ?? ""}${parts[1]?.charAt(0) ?? ""}`.toUpperCase();
  }
  return name.charAt(0).toUpperCase();
}
