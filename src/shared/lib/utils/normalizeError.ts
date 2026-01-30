export function normalizeError(error: any): string[] {
  const data = error?.response?.data;
  let errors: string[] = [];

  if (Array.isArray(data?.errors)) {
    errors = data.errors;
  } else if (typeof data?.errors === "object" && data?.errors !== null) {
    errors = Object.values(data.errors).flat() as string[];
  } else if (data?.message) {
    errors = [data.message];
  } else if (typeof data === "string") {
    errors = [data];
  } else if (error?.message) {
    errors = [error.message];
  } else {
    errors = ["An unknown error occurred"];
  }

  return errors;
}
