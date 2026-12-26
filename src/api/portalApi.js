// Cinema owner and customer portal endpoints.
import api from './axios'

// Cinema owner: returns the owner's cinema, or null if no application exists yet.
// status: 'pending' | 'approved' | 'rejected' | 'suspended'
export async function getOwnerInfo() {
  try {
    const { data } = await api.get('/cinemas/mine/')
    return {
      status: data.registration_status,
      name: data.cinema_name,
      description: data.description,
      address: data.address,
      phone: data.phone,
      email: data.email,
    }
  } catch (err) {
    if (err.response?.status === 404) return null
    throw err
  }
}

// Submit a cinema application (also used to re-submit after rejection).
export async function applyCinema(values) {
  const { data } = await api.post('/cinemas/apply/', values)
  return data
}

// Update the owner's cinema details.
export async function updateCinema(values) {
  const { data } = await api.patch('/cinemas/mine/', values)
  return data
}

// Customer: the signed-in user's own profile.
export async function getCustomerProfile() {
  const { data } = await api.get('/auth/me/')
  return data
}

export async function updateCustomerProfile(values) {
  const { data } = await api.patch('/auth/me/', values)
  return data
}
