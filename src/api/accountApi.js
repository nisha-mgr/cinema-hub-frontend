// Customer and cinema-owner features.
// The Django backend has no JSON API for these, so this file submits the same forms
// the Django pages use and reads the HTML that comes back.
// When the backend gets JSON endpoints, only the functions in this file change.
import api, { errorMessage, getCsrfToken } from './axios'
import { getAdminSession } from './adminApi'

export function messageOf(err) {
  return err.response || err.request ? errorMessage(err) : err.message
}

const parse = (html) => new DOMParser().parseFromString(String(html), 'text/html')

// GET a page as text
const getPage = (path) => api.get(path, { responseType: 'text', validateStatus: () => true })

// POST a form the way a browser would, with a fresh CSRF token
async function postForm(path, values) {
  const token = await getCsrfToken()
  return api.post(path, new URLSearchParams(values), {
    responseType: 'text',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-CSRFToken': token },
  })
}

// Django shows form errors as <p style="color: red;">...</p>
function redText(html) {
  return parse(html).querySelector('p[style*="red"]')?.textContent.trim() || ''
}

// "Name: Apex" lines in a Django page -> { name: 'Apex' }
function fieldsOf(doc) {
  const out = {}
  doc.querySelectorAll('p').forEach((p) => {
    const m = p.textContent.match(/^\s*([A-Za-z ]+):\s*([\s\S]*)$/)
    if (m) out[m[1].trim().toLowerCase()] = m[2].trim()
  })
  return out
}

// Who is signed in? Returns null, or an owner / customer object.
export async function getSession() {
  const ownerPage = await getPage('/cinema/dashboard/')
  const ownerDoc = parse(ownerPage.data)

  if (ownerDoc.title === 'Cinema Dashboard') {
    const f = fieldsOf(ownerDoc)
    return {
      role: 'owner',
      approved: true,
      cinema: { name: f.name, address: f.address, city: f.city, phone: f.phone, email: f.email },
    }
  }
  if (ownerDoc.title === 'Cinema Application Status') {
    const f = fieldsOf(ownerDoc)
    return { role: 'owner', approved: false, application: { name: f.cinema, status: (f.status || '').toLowerCase() } }
  }

  const customerDoc = parse((await getPage('/customer/dashboard/')).data)
  if (customerDoc.title === 'Customer Dashboard') {
    const f = fieldsOf(customerDoc)
    return { role: 'customer', username: f.username, email: f.email, phone: f.phone }
  }
  return null
}

export async function login(username, password) {
  const res = await postForm('/login/', { username, password })
  const session = await getSession()
  if (session) return session
  throw new Error(
    redText(res.data) ||
      'Sign in did not complete. Administrators use the Platform Admin sign in instead.'
  )
}

// One sign-in for every role: administrator, cinema owner or customer.
// Returns { role: 'admin', username } or the owner / customer session.
export async function loginAny(username, password) {
  const res = await postForm('/login/', { username, password })
  const session = await getSession()
  if (session) return session
  const admin = await getAdminSession()
  if (admin) return { role: 'admin', username: admin.username || username }
  throw new Error(redText(res.data) || 'Sign in did not complete. Please try again.')
}

export async function registerCustomer(values) {
  const res = await postForm('/customer/register/', values)
  const session = await getSession()
  if (session?.role === 'customer') return session
  throw new Error(redText(res.data) || 'Registration failed. Please check the form.')
}

export async function registerCinema(values) {
  const res = await postForm('/cinema/register/', values)
  const error = redText(res.data)
  // the form is shown again when something is wrong
  if (error || parse(res.data).querySelector('input[name="cinema_email"]')) {
    throw new Error(error || 'Registration failed. Please check the form.')
  }
  return true
}

export async function updateProfile({ email, phone }) {
  const res = await postForm('/customer/profile/update/', { email, phone })
  const error = redText(res.data)
  if (error) throw new Error(error)
  return getSession()
}

export async function logout() {
  await getPage('/logout/')
}