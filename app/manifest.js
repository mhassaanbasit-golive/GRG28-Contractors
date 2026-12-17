import { LOGOS } from '@/data/images';
import { cld } from '@/lib/cloudinary';

export default function manifest() {
  return {
    name: 'GRG 28 Contractors',
    short_name: 'GRG 28',
    description:
      'Family-run commercial steel erection and general contracting in Colorado Springs, CO, with completed projects in more than 30 states.',
    start_url: '/',
    display: 'standalone',
    background_color: '#131313',
    theme_color: '#131313',
    icons: [
      {
        src: cld(LOGOS.color.path, 192, 'c_pad,h_192,b_rgb:131313'),
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: cld(LOGOS.color.path, 512, 'c_pad,h_512,b_rgb:131313'),
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
