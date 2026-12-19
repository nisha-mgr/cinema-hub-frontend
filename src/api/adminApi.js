import api from './axios'

export const getDashboard = () => api.get('/admin/dashboard/').then((r) => r.data)

export const getCinemas = (status) =>
  api.get('/admin/cinemas/', { params: status ? { status } : {} }).then((r) => r.data)

// action = 'approve' | 'reject' | 'suspend' | 'reactivate'
export const cinemaAction = (id, action) =>
  api.post(`/admin/cinemas/${id}/${action}/`).then((r) => r.data)