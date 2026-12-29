// Salon logins, shared by the app and the admin dashboard.
// A salon signs in with a real Firebase account: a technical address (salon id + a random tag kept on the salon card) and the salon code.
window.NOBTK_AUTH = {
  email: (shopId, rev) => shopId + "." + rev + "@nobtk.invalid",
  // K7mp 4qxt, k7mp-4qxt and K7MP4QXT are the same code
  clean: (code) => String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, ""),
  random: (n, set) => { let out = ""; const max = 256 - (256 % set.length), b = new Uint8Array(1); while (out.length < n) { crypto.getRandomValues(b); if (b[0] < max) out += set[b[0] % set.length]; } return out; },
  // 8 characters, without the ones people confuse (0/O, 1/I/L)
  newCode() { const c = this.random(8, "ABCDEFGHJKMNPQRSTUVWXYZ23456789"); return c.slice(0, 4) + "-" + c.slice(4); },
  newRev() { return this.random(8, "abcdefghijkmnpqrstuvwxyz23456789"); },
  newKey() { return this.random(32, "0123456789abcdef"); }
};
