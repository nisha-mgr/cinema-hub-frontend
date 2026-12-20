import api, { getCsrfToken } from './axios'

async function loadDoc(path) {
  const res = await api.get(path, {
    responseType: 'text',
    headers: { Accept: 'text/html' },
  })
  return new DOMParser().parseFromString(res.data, 'text/html')
}

// Finds <p>Label: value</p> and returns "value"
function field(doc, label) {
  const key = label.toLowerCase() + ':'
  for (const p of doc.querySelectorAll('p')) {
    const text = p.textContent.trim()
    if (text.toLowerCase().startsWith(key)) return text.slice(key.length).trim()
  }
  return ''
}

// Cinema owner: returns null if not signed in as an owner.
// status: 'approved' | 'pending' | 'rejected' | 'suspended'
export async function getOwnerInfo() {
  const doc = await loadDoc('/cinema/dashboard/')
  const heading = doc.querySelector('h1')?.textContent || ''

  if (heading.includes('Cinema Application Status')) {
    const raw = field(doc, 'Status').toLowerCase()
    return {
      status: raw === 'approved' ? 'suspended' : raw || 'pending',
      name:   field(doc, 'Cinema'),
    }
  }

  if (doc.body.textContent.includes('Cinema Information')) {
    return {
      status: 'approved',
      name: field(doc, 'Name'),
      address: field(doc, 'Address'),
      city: field(doc, 'City'),
      phone: field(doc, 'Phone'),
      email: field(doc, 'Email'),
    }
  }
  return null
}

// Customer: returns null if not signed in as a customer.
export async function getCustomerProfile() {
  const doc = await loadDoc('/customer/dashboard/')
  const username = field(doc, 'Username')
  if (!username) return null
  return { username, email: field(doc, 'Email'), phone: field(doc, 'Phone') }
}

export async function updateCustomerProfile(email, phone) {
  const res = await api.post(
    '/customer/profile/update/',
    new URLSearchParams({ email, phone }),
    {
      responseType: 'text',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-CSRFToken': await getCsrfToken(),
        Accept: 'text/html',
      },
    },
  )
  const doc = new DOMParser().parseFromString(res.data, 'text/html')
  const err = doc.querySelector('p[style*="red"]')
  if (err) throw new Error(err.textContent.trim())
  return getCustomerProfile()
}

export async function signOut() {
  await api.get('/logout/', { responseType: 'text' })
}