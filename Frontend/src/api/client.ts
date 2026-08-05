const API_BASE_URL = '/api'

type ApiErrorResponse = {
  message?: string
}

export async function apiGet<T>(
  path: string,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    signal,
  })

  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as
      | ApiErrorResponse
      | null

    throw new Error(error?.message ?? 'Request failed')
  }

  return response.json() as Promise<T>
}

export async function apiPut<TResponse, TBody>(
  path: string,
  body: TBody,
): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'PUT',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as
      | ApiErrorResponse
      | null

    throw new Error(error?.message ?? 'Request failed')
  }

  return response.json() as Promise<TResponse>
}