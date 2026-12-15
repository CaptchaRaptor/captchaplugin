// Access to the reCAPTCHA sites. Firefox before 127 does not grant MV3 host permissions at install,
// so the user has to allow them (permissions.html, popup). Newer browsers grant them at install.

// Only the reCAPTCHA sites the content scripts run on (same list as requiredOrigins() in background.js).
export function requiredOrigins() {
  const set = new Set();
  for (const cs of chrome.runtime.getManifest().content_scripts || []) for (const p of cs.matches || []) set.add(p);
  return [...set];
}

export async function hasSiteAccess() {
  try { return await chrome.permissions.contains({ origins: requiredOrigins() }); }
  catch { return true; }
}

// Call straight from a click handler (no await before it): Firefox only shows the prompt for user input.
export function requestSiteAccess() {
  return chrome.permissions.request({ origins: requiredOrigins() }).catch(() => false);
}
