import { useEffect } from 'react'

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Beano's Café` : "Beano's Café — The place that grows with you"
  }, [title])
}

export type ApiResult<T = unknown> = { ok: true; data: T } | { ok: false; error: string; fieldErrors?: Record<string, string> }

/** POST JSON to a Worker route and normalise the response. */
export async function postJson<T = unknown>(url: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok)
      return {
        ok: false,
        error: typeof json.error === 'string' ? json.error : 'Something went wrong. Please try again.',
        fieldErrors: (json.fieldErrors as Record<string, string>) ?? undefined,
      }
    return { ok: true, data: json as T }
  } catch {
    return { ok: false, error: 'We could not send that right now. Check your connection and try again.' }
  }
}
