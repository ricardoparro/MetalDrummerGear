// These page components own their title and JSON-LD. Always pair those with
// their clean route, including after a client-side navigation or a direct load.
export function setPageCanonical(path = window.location.pathname) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = 'https://metalforge.io' + path.replace(/\/$/, '');
}
