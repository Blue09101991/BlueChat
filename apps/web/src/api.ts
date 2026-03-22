const jsonHeaders = { "Content-Type": "application/json" };

export async function api<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {}
): Promise<T> {
  const { token, headers, ...rest } = options;
  const res = await fetch(path, {
    ...rest,
    headers: {
      ...jsonHeaders,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    let msg: string;
    if (typeof data.error === "string") {
      msg = data.error;
    } else if (data.error?.formErrors?.length) {
      msg = data.error.formErrors.join(", ");
    } else if (data.error?.fieldErrors && typeof data.error.fieldErrors === "object") {
      msg = Object.entries(data.error.fieldErrors)
        .flatMap(([k, v]) => (Array.isArray(v) ? v.map((e: string) => `${k}: ${e}`) : []))
        .join("; ");
    } else {
      msg = res.statusText;
    }
    throw new Error(msg || "Request failed");
  }
  return data as T;
}
