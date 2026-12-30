export interface BranchFormValues {
  name: string;
  address: string;
  latitude: string;
  longitude: string;
  isActive: boolean;
}

export interface BranchFormErrors {
  name?: string;
  address?: string;
  latitude?: string;
  longitude?: string;
}

export const EMPTY_BRANCH_FORM: BranchFormValues = {
  name: "",
  address: "",
  latitude: "",
  longitude: "",
  isActive: true,
};

export interface BranchFormParseResult {
  errors: BranchFormErrors;
  parsed: {
    name: string;
    address: string;
    latitude?: number;
    longitude?: number;
  };
}

export function toBranchFormValues(branch: {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  isActive: boolean;
}): BranchFormValues {
  return {
    name: branch.name,
    address: branch.address,
    latitude: String(branch.latitude),
    longitude: String(branch.longitude),
    isActive: branch.isActive,
  };
}

function parseCoordinate(
  raw: string,
  min: number,
  max: number,
  label: string
): { value?: number; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { error: `${label} is required.` };
  const value = Number(trimmed);
  if (!Number.isFinite(value)) return { error: `${label} must be a valid number.` };
  if (value < min || value > max) {
    return { error: `${label} must be between ${min} and ${max}.` };
  }
  return { value };
}

export function validateBranchForm(
  values: BranchFormValues
): BranchFormParseResult {
  const errors: BranchFormErrors = {};
  const name = values.name.trim();
  const address = values.address.trim();

  if (!name) {
    errors.name = "Branch name is required.";
  } else if (name.length > 150) {
    errors.name = "Branch name must be 150 characters or fewer.";
  }

  if (!address) {
    errors.address = "Address is required.";
  } else if (address.length > 500) {
    errors.address = "Address must be 500 characters or fewer.";
  }

  const latitude = parseCoordinate(values.latitude, -90, 90, "Latitude");
  if (latitude.error) errors.latitude = latitude.error;

  const longitude = parseCoordinate(values.longitude, -180, 180, "Longitude");
  if (longitude.error) errors.longitude = longitude.error;

  return {
    errors,
    parsed: {
      name,
      address,
      latitude: latitude.value,
      longitude: longitude.value,
    },
  };
}
