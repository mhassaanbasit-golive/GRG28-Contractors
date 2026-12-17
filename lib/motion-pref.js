export function getMotion() {
  if (typeof window === 'undefined') return { reduced: false, full: true, lite: false };
  let full = false;
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.get('motion') === 'full') sessionStorage.setItem('grg_motion_full', '1');
    full = sessionStorage.getItem('grg_motion_full') === '1';
  } catch (e) {}
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return { reduced, full, lite: reduced && !full };
}
