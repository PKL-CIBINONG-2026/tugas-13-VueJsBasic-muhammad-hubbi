export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  message: string
  data: {
    name: string
    email: string
    token: string
  }
}

export type loginRequest = {
    email: string,
    password: string
}