/**
 * The only place a form leaves the page. Today it is a mock: it waits, sends nothing and returns.
 * To go live, replace the body with a fetch() to your API, CRM or booking engine and keep the
 * signature. The forms already handle the loading, success and error cases.
 */
export async function submitEnquiry<T extends object>(data: T): Promise<{ ok: true; received: T }> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (typeof navigator !== "undefined" && !navigator.onLine) throw new Error("offline");
  return { ok: true, received: data };
}
