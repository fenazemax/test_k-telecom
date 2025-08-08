export type TUser = {
  id?: string
  login: string
  password: string
  name: string
}

export type AuthResponse = {
  accessToken: string
  user: TUser
}
