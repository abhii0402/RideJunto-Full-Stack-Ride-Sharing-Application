// Persists users + login history to localStorage

const USERS_KEY = "ridejunto_users";
const LOGINS_KEY = "ridejunto_logins";

export function saveUser(userData) {
  const users = getUsers();
  const existing = users.findIndex(u => u.email === userData.email);
  const now = new Date().toISOString();
  if (existing >= 0) {
    users[existing].lastSeen = now;
    users[existing].loginCount = (users[existing].loginCount || 1) + 1;
  } else {
    users.push({
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone || "",
      college: userData.college || "",
      initials: userData.initials || "?",
      joinedAt: userData.joinedAt,
      registeredAt: now,
      lastSeen: now,
      loginCount: 1,
    });
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
  catch { return []; }
}

export function logLogin(userData) {
  const logins = getLogins();
  logins.unshift({
    id: Date.now(),
    name: userData.name,
    email: userData.email,
    college: userData.college || "—",
    phone: userData.phone || "—",
    time: new Date().toISOString(),
  });
  localStorage.setItem(LOGINS_KEY, JSON.stringify(logins.slice(0, 500)));
}

export function getLogins() {
  try { return JSON.parse(localStorage.getItem(LOGINS_KEY)) || []; }
  catch { return []; }
}

export function clearAll() {
  localStorage.removeItem(USERS_KEY);
  localStorage.removeItem(LOGINS_KEY);
}
