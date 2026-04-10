import { http, unwrap } from './http'

export const authApi = {
  login: async (payload) => unwrap(await http.post('/auth/login', payload)),
  register: async (payload) => unwrap(await http.post('/auth/register', payload)),
}

export const usersApi = {
  me: async () => unwrap(await http.get('/users/me')),
  updateMe: async (payload) => unwrap(await http.put('/users/me', payload)),
  getAll: async () => unwrap(await http.get('/users')),
  getTechnicians: async () => unwrap(await http.get('/users/technicians')),
  create: async (payload) => unwrap(await http.post('/users/admin/create', payload)),
  toggleStatus: async (id) => unwrap(await http.patch(`/users/${id}/toggle-status`)),
  remove: async (id) => unwrap(await http.delete(`/users/${id}`)),
}

export const dashboardApi = {
  getAdminStats: async () => unwrap(await http.get('/dashboard')),
  getTechStats: async () => unwrap(await http.get('/dashboard/technician')),
}

export const devicesApi = {
  getAll: async (params = {}) => unwrap(await http.get('/devices', { params })),
  getById: async (id) => unwrap(await http.get(`/devices/${id}`)),
  getActive: async () => unwrap(await http.get('/devices/active')),
  create: async (payload) => unwrap(await http.post('/devices', payload)),
  update: async (id, payload) => unwrap(await http.put(`/devices/${id}`, payload)),
  updateStatus: async (id, status) => unwrap(await http.patch(`/devices/${id}/status`, null, { params: { status } })),
  remove: async (id) => unwrap(await http.delete(`/devices/${id}`)),
}

export const schedulesApi = {
  getAll: async (params = {}) => unwrap(await http.get('/maintenance-schedules', { params })),
  getById: async (id) => unwrap(await http.get(`/maintenance-schedules/${id}`)),
  getUpcoming: async (days = 7) => unwrap(await http.get('/maintenance-schedules/upcoming', { params: { days } })),
  getOverdue: async () => unwrap(await http.get('/maintenance-schedules/overdue')),
  create: async (payload) => unwrap(await http.post('/maintenance-schedules', payload)),
  update: async (id, payload) => unwrap(await http.put(`/maintenance-schedules/${id}`, payload)),
  complete: async (id, params = {}) => unwrap(await http.patch(`/maintenance-schedules/${id}/complete`, null, { params })),
  remove: async (id) => unwrap(await http.delete(`/maintenance-schedules/${id}`)),
}

export const incidentsApi = {
  getAll: async (params = {}) => unwrap(await http.get('/incidents', { params })),
  getById: async (id) => unwrap(await http.get(`/incidents/${id}`)),
  create: async (payload) => unwrap(await http.post('/incidents', payload)),
  update: async (id, payload) => unwrap(await http.put(`/incidents/${id}`, payload)),
  assign: async (id, technicianId) => unwrap(await http.patch(`/incidents/${id}/assign`, null, { params: { technicianId } })),
  resolve: async (id, resolutionNote) => unwrap(await http.patch(`/incidents/${id}/resolve`, null, { params: { resolutionNote } })),
  remove: async (id) => unwrap(await http.delete(`/incidents/${id}`)),
}
