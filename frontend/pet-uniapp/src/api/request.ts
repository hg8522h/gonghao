export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

export function request<T = unknown>() {
  // TODO: 封装 uni.request
  return Promise.resolve({ code: 200, message: 'ok', data: null as T })
}
