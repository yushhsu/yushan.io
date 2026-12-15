// Site-wide settings shared by both languages.
export const site = {
  name: "YU SHAN",
  resume: "/resume.pdf",
  email: "yu.3hsu@gmail.com",
  // Google Analytics 4 measurement ID (G-XXXXXXXXXX). Leave empty to turn tracking off.
  gaId: "G-T7QT2ZCEDR",
};

/** mailto: link with a pre-filled subject and body */
export function mailto(subject: string, body: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
