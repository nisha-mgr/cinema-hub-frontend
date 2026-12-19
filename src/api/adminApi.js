// The Django backend has no REST API yet, so this file talks to Django Admin directly:
//   - it reads the admin list pages (HTML) to get data
//   - it submits the same form Django Admin's "Approve / Reject selected" action uses
// When the backend gets real JSON endpoints, only this file needs to change.

import api, { getCookie } from './axios'
import {
  finalPath,
  isAdminResponse,
  parseAdminUsername,
  parseApplications,
  parseMessages,
  parsePageLinks,
  parseTotal,
} from './djangoAdmin'

const APPLICATIONS_URL = '/admin/accounts/cinemaapplication/'
const CUSTOMERS_URL = '/admin/accounts/customer/'

const ACTIONS = {
  approve: 'approve_applications',
  reject: 'reject_applications',
}

// Is there a logged-in Django admin? Returns { username } or null.
export async function getAdminSession() {
  const response = await api.get('/admin/')
  if (!isAdminResponse(response)) return null
  return { username: parseAdminUsername(response.data) }
}

// Read an admin list page, throw if Django sent us to the login page instead.
async function getAdminPage(url) {
  const response = await api.get(url)
  if (!isAdminResponse(response)) {
    throw new Error('Your session has expired. Please sign in again.')
  }
  return response.data
}

// All cinema applications (follows the admin's pages if there are more than 100).
export async function getCinemas() {
  const seen = new Set()
  const queue = [APPLICATIONS_URL]
  const byId = new Map()

  while (queue.length) {
    const url = queue.shift()
    if (seen.has(url)) continue
    seen.add(url)

    const html = await getAdminPage(url)
    parseApplications(html).forEach((a) => byId.set(a.id, a))

    parsePageLinks(html).forEach((href) => {
      queue.push(APPLICATIONS_URL + (href.startsWith('?') ? href : `?${href.split('?')[1] || ''}`))
    })
  }

  // Newest first
  return Array.from(byId.values()).sort((a, b) => Number(b.id) - Number(a.id))
}

// Numbers for the dashboard cards
export async function getDashboard() {
  const [applications, customersHtml] = await Promise.all([getCinemas(), getAdminPage(CUSTOMERS_URL)])

  const count = (status) => applications.filter((a) => a.status === status).length

  return {
    partner_cinemas: count('approved'),
    pending_applications: count('pending'),
    total_applications: applications.length,
    customers: parseTotal(customersHtml),
    // Not built on the backend yet
    total_revenue: null,
    total_ticket_sales: null,
    active_movies: null,
  }
}

// Approve or reject one application (action = 'approve' | 'reject')
export async function cinemaAction(id, action) {
  const actionName = ACTIONS[action]
  if (!actionName) throw new Error('Unknown action.')

  // Make sure we have a CSRF cookie (the admin list page sets it)
  if (!getCookie('csrftoken')) await getAdminPage(APPLICATIONS_URL)

  const response = await api.post(
    APPLICATIONS_URL,
    new URLSearchParams({
      action: actionName,
      _selected_action: String(id),
      select_across: '0',
      index: '0',
    }),
    {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-CSRFToken': getCookie('csrftoken') || '',
      },
    }
  )

  // Django redirects back to the list and shows a message. Make sure it really worked.
  if (finalPath(response) !== APPLICATIONS_URL) {
    throw new Error('Your session has expired. Please sign in again.')
  }

  const messages = parseMessages(response.data)
  const failed = messages.find((m) => m.level.includes('error') || m.level.includes('warning'))
  if (failed) throw new Error(failed.text)
  if (messages.length === 0) throw new Error('Django did not confirm the change. Please try again.')

  // Double-check: if this application is on the page Django returned, it must have the new status.
  const expected = action === 'approve' ? 'approved' : 'rejected'
  const row = parseApplications(response.data).find((a) => a.id === String(id))
  if (row && row.status !== expected) {
    throw new Error('The change was not applied. Please try again.')
  }
}