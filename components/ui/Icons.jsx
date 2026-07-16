// Inline SVG icon set for Pulseforge. Kept as simple functional components
// instead of an icon library dependency, per project constraints.

export function IconWeb(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 8.5H21" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="6.25" r="0.6" fill="currentColor" />
      <circle cx="8" cy="6.25" r="0.6" fill="currentColor" />
      <path d="M7 13L9.5 15.5L7 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 18H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconMobile(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.5 18.5H13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconSearch(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15.5 15.5L20.5 20.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconEmail(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 6.5L12 13L20 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSocial(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="6" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.5" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.5" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 11L15.7 7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 13L15.7 17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconWebapp(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="3.5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 20.5H16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 16.5V20.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 9.5L9.2 11.5L7 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 13.5H17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconWordpress(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4.5 9L9 17.5L11.5 12L9.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 8.5L16 17.5L19 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconUiUx(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="9" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 9.5H18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14 12H18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14 14.5H16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export const ICONS = {
  web: IconWeb,
  mobile: IconMobile,
  seo: IconSearch,
  email: IconEmail,
  social: IconSocial,
  webapp: IconWebapp,
  wordpress: IconWordpress,
  uiux: IconUiUx,
};

export function ServiceIcon({ name, ...props }) {
  const Cmp = ICONS[name] || IconWeb;
  return <Cmp {...props} />;
}

export function IconArrowRight(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M5 12H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13 6L19 12L13 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconChevronDown(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4 6H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 12H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 18H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconClose(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M6 6L18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconStar(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.5L14.9 8.6L21.6 9.4L16.8 14L18 20.6L12 17.4L6 20.6L7.2 14L2.4 9.4L9.1 8.6L12 2.5Z" />
    </svg>
  );
}

export function IconTwitter(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M20 6.4C19.4 6.7 18.7 6.9 18 7C18.7 6.6 19.3 5.9 19.6 5.1C18.9 5.5 18.2 5.8 17.4 6C16.7 5.2 15.7 4.8 14.6 4.8C12.6 4.8 11 6.4 11 8.4C11 8.7 11 8.9 11.1 9.2C8.1 9 5.4 7.6 3.6 5.3C3.3 5.8 3.1 6.4 3.1 7.1C3.1 8.3 3.7 9.4 4.7 10C4.1 10 3.6 9.8 3.1 9.6V9.6C3.1 11.3 4.3 12.8 6 13.1C5.7 13.2 5.3 13.2 5 13.2C4.8 13.2 4.5 13.2 4.3 13.1C4.8 14.6 6.2 15.6 7.8 15.7C6.5 16.7 5 17.2 3.3 17.2C3 17.2 2.7 17.2 2.5 17.2C4.1 18.2 6 18.8 8 18.8C14.6 18.8 18.2 13.3 18.2 8.5V8C18.9 7.6 19.5 7 20 6.4Z" fill="currentColor" />
    </svg>
  );
}

export function IconInstagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="7" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconLinkedin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7.6" cy="8" r="1.1" fill="currentColor" />
      <path d="M7.6 11V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M11.5 17V13.4C11.5 12 12.4 11 13.7 11C15 11 15.8 12 15.8 13.4V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M11.5 11V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconDribbble(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 9.6C7.5 10.8 15 11 20.3 9.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M9.5 3.2C12.5 7.5 14 13.5 12.7 20.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M3.6 15.5C7.5 13 13.5 13 19 16.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconGithub(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.5C6.8 2.5 2.5 6.8 2.5 12.1C2.5 16.3 5.2 19.9 9 21.2C9.5 21.3 9.6 21 9.6 20.7V19C7 19.6 6.5 17.9 6.5 17.9C6.1 16.9 5.5 16.6 5.5 16.6C4.7 16.1 5.6 16.1 5.6 16.1C6.5 16.1 6.9 16.9 6.9 16.9C7.7 18.3 9 17.9 9.5 17.6C9.6 17 9.8 16.6 10.1 16.4C7.9 16.1 5.7 15.3 5.7 11.6C5.7 10.5 6.1 9.7 6.7 9C6.6 8.7 6.3 7.8 6.8 6.5C6.8 6.5 7.6 6.2 9.6 7.6C10.4 7.4 11.2 7.3 12 7.3C12.8 7.3 13.6 7.4 14.4 7.6C16.4 6.2 17.2 6.5 17.2 6.5C17.7 7.8 17.4 8.7 17.3 9C17.9 9.7 18.3 10.5 18.3 11.6C18.3 15.3 16.1 16.1 13.9 16.4C14.3 16.7 14.6 17.3 14.6 18.2V20.7C14.6 21 14.7 21.3 15.2 21.2C19 19.9 21.7 16.3 21.7 12.1C21.5 6.8 17.2 2.5 12 2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconYoutube(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.5 9.5L15 12L10.5 14.5V9.5Z" fill="currentColor" />
    </svg>
  );
}

export function IconMail(props) {
  return <IconEmail {...props} />;
}

export function IconPhone(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M5 4H8.5L10 8L8 9.5C8.8 11.5 10.5 13.2 12.5 14L14 12L18 13.5V17C18 18.1 17.1 19 16 19C9.9 18.6 5.4 14.1 5 8C5 8 5 4 5 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function IconPin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M12 21C12 21 19 14.6 19 9.5C19 5.9 15.9 3 12 3C8.1 3 5 5.9 5 9.5C5 14.6 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconClock(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7V12L15.5 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M5 12.5L9.5 17L19 6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconBolt(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13 2L4 14H11L10 22L20 9H13L13 2Z" />
    </svg>
  );
}

export function IconArrowUp(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M12 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 11L12 5L18 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
