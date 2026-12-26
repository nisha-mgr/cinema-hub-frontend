// Authentication and account endpoints.
import api, { clearTokens, errorMessage, getRefreshToken, setTokens } from './axios'

export function messageOf(err) {
  return err.response || err.request ? errorMessage(err) : err.message
}

// One sign-in for every role. Returns the signed-in user object.
export async function loginAny(email, password) {
  const { data } = await api.post('/auth/login/', { email, password })
  setTokens(data)
  return data.user
}

// Create a customer account. Returns the signed-in user object.
export async function registerCustomer(values) {
  const { data } = await api.post('/auth/register/', values)
  setTokens(data)
  return data.user
}

// Create a cinema owner account. Returns the signed-in user object.
export async function registerOwner(values) {
  const { data } = await api.post('/auth/register/owner/', values)
  setTokens(data)
  return data.user
}

export async function changePassword(oldPassword, newPassword) {
  const { data } = await api.post('/auth/change-password/', {
    old_password: oldPassword,
    new_password: newPassword,
  })
  return data
}

// Blacklist the refresh token and forget the local tokens.
export async function logout() {
  const refresh = getRefreshToken()
  try {
    if (refresh) await api.post('/auth/logout/', { refresh })
  } catch {
    // The token may already be expired; logging out locally is still fine.
  }
  clearTokens()
}
