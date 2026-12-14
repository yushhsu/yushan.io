// Site-wide settings shared by both languages.
export const site = {
  name: "YU SHAN",
  resume: "/resume.pdf",
  email: "yu.3hsu@gmail.com",
};

/** mailto: link with a pre-filled subject and body */
export function mailto(subject: string, body: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
