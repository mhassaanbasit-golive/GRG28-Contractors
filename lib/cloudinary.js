export const CLD = 'https://res.cloudinary.com/cyfb9slf/image/upload/';
export const cld = (path, w, extra = '') =>
  `${CLD}f_auto,q_auto${w ? ',w_' + w : ''}${extra ? ',' + extra : ''}/${path}`;
export const srcSet = (path, widths = [640, 960, 1440, 2000]) =>
  widths.map((w) => `${cld(path, w)} ${w}w`).join(', ');
