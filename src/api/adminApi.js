// Platform administrator endpoints.
import api from './axios'

// Read every page of a paginated list endpoint.
async function fetchAll(path, params = {}) {
  const items = []
  let page = 1
  for (;;) {
    const { data } = await api.get(path, { params: { ...params, page } })
    items.push(...data.results)
    if (!data.next) break
    page += 1
  }
  return items
}

// All cinemas, newest first.
export async function getCinemas() {
  const cinemas = await fetchAll('/admin/cinemas/')
  return cinemas
    .map((c) => ({
      id: c.cinema_id,
      name: c.cinema_name,
      address: c.address,
      manager: c.owner_name || c.owner_email,
      ownerEmail: c.owner_email,
      status: c.registration_status,
    }))
    .sort((a, b) => Number(b.id) - Number(a.id))
}

// Numbers for the dashboard cards.
export async function getDashboard() {
  const [cinemas, customers] = await Promise.all([
    fetchAll('/admin/cinemas/'),
    api.get('/admin/users/', { params: { role: 'customer', page: 1 } }),
  ])

  const count = (status) => cinemas.filter((c) => c.registration_status === status).length

  return {
    partner_cinemas: count('approved'),
    pending_applications: count('pending'),
    total_applications: cinemas.length,
    customers: customers.data.count,
    // Not built on the backend yet
    total_revenue: null,
    total_ticket_sales: null,
    active_movies: null,
  }
}

// Approve, reject, suspend or activate one cinema.
export async function cinemaAction(id, action) {
  const { data } = await api.post(`/admin/cinemas/${id}/${action}/`)
  return data
}

// All users, optionally filtered by role / status / search text.
export async function getUsers(filters = {}) {
  return fetchAll('/admin/users/', filters)
}

// Suspend or activate a user account.
export async function userAction(userId, action) {
  const { data } = await api.post(`/admin/users/${userId}/${action}/`)
  return data
}

// Create another platform administrator account.
export async function createAdmin(values) {
  const { data } = await api.post('/admin/admins/', values)
  return data
}
