// The Django backend has no JSON API. It only returns HTML pages (including Django Admin).
// These helpers read the information we need out of that HTML.

// Path of the final URL after redirects, without the "/django" proxy prefix.
export function finalPath(response) {
  const url = response.request?.responseURL
  if (!url) return ''
  return new URL(url).pathname.replace(/^\/django(?=\/)/, '')
}

// True if Django ended up on a real Django Admin page (not the admin login page).
export function isAdminResponse(response) {
  const path = finalPath(response)
  return path.startsWith('/admin/') && !path.startsWith('/admin/login/')
}

function parseHtml(html) {
  return new DOMParser().parseFromString(String(html), 'text/html')
}

// "Welcome, <strong>root</strong>." in the admin header
export function parseAdminUsername(html) {
  return parseHtml(html).querySelector('#user-tools strong')?.textContent.trim() || ''
}

// Rows of the CinemaApplication list in Django Admin.
export function parseApplications(html) {
  const doc = parseHtml(html)
  const rows = doc.querySelectorAll('#result_list tbody tr')

  return Array.from(rows)
    .map((row) => {
      const checkbox = row.querySelector('input[name="_selected_action"]')
      if (!checkbox) return null

      return {
        id: checkbox.value,
        name: row.querySelector('.field-name')?.textContent.trim() || '',
        city: row.querySelector('.field-city')?.textContent.trim() || '',
        manager: row.querySelector('.field-manager')?.textContent.trim() || '',
        status: (row.querySelector('.field-status')?.textContent.trim() || '').toLowerCase(),
      }
    })
    .filter(Boolean)
}

// Links to the other pages of a long list ("?p=2" ...)
export function parsePageLinks(html) {
  const doc = parseHtml(html)
  return Array.from(doc.querySelectorAll('.paginator a'))
    .map((a) => a.getAttribute('href'))
    .filter((href) => href && href.includes('p='))
}

// "3 cinema applications" / "1 customer" at the bottom of an admin list
export function parseTotal(html) {
  const doc = parseHtml(html)
  const text = doc.querySelector('.paginator')?.textContent || ''
  // With several pages the text is "1 2 3 ... 120 customers": take the last number before a word.
  const matches = Array.from(text.matchAll(/(\d+)\s+[A-Za-z]/g))
  if (matches.length) return Number(matches[matches.length - 1][1])
  return doc.querySelectorAll('#result_list tbody tr').length
}

// The message Django shows after an admin action ("Selected applications approved ...")
export function parseMessages(html) {
  const doc = parseHtml(html)
  return Array.from(doc.querySelectorAll('.messagelist li')).map((li) => ({
    level: li.className,
    text: li.textContent.trim(),
  }))
}