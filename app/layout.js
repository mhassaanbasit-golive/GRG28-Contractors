import { Big_Shoulders, DM_Sans } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { LOGOS } from '@/data/images';
import { cld } from '@/lib/cloudinary';
import { SITE_URL } from '@/lib/site';
import { globalSchema } from '@/lib/schema';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
import Intro from '@/components/Intro';
import PageTransition from '@/components/PageTransition';
import CookieBanner from '@/components/CookieBanner';
import OfferModal from '@/components/OfferModal';
import ChatHost from '@/components/chat/ChatHost';

const bigShoulders = Big_Shoulders({
  subsets: ['latin'],
  weight: ['800', '900'],
  display: 'swap',
  variable: '--font-display',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s',
    default: 'GRG 28 Contractors | Steel Erectors in Colorado Springs, CO',
  },
  description:
    'Family-run steel erectors and general contractors in Colorado Springs, CO. Metal buildings, hangars, structural steel, and remodeling in more than 30 states.',
  icons: {
    icon: [
      {
        url: cld(LOGOS.color.path, 96, 'c_pad,h_96,b_white'),
        sizes: '96x96',
        type: 'image/png',
      },
    ],
    apple: [
      {
        url: cld(LOGOS.color.path, 180, 'c_pad,h_180,b_white'),
        sizes: '180x180',
      },
    ],
  },
};

export const viewport = {
  themeColor: '#131313',
  width: 'device-width',
  initialScale: 1,
};

const HEAD_BOOT_SCRIPT = `(function(){
  var h=document.documentElement;
  h.classList.add('js');
  try{
    if(sessionStorage.getItem('grg_pt')==='1'){ h.classList.add('pt-cover'); }
    else if(!sessionStorage.getItem('grg_intro') || /[?&]intro=1/.test(location.search)){ h.classList.add('show-intro'); }
  }catch(e){}
  setTimeout(function(){ if(!window.__grgMotionReady){ h.classList.add('motion-failed'); } }, 5000);
})();`;

const NOSCRIPT_CSS = `.reveal,[data-reveal],[data-stagger]>*,[data-split],[data-hero],[data-image-reveal],.tf-word{opacity:1!important;transform:none!important;clip-path:none!important} #intro,#page-transition{display:none!important}`;

export default function RootLayout({ children }) {
  const schemaData = globalSchema();

  return (
    <html lang="en-US" className={`${bigShoulders.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: HEAD_BOOT_SCRIPT }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: NOSCRIPT_CSS }} />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <Intro />
        <PageTransition />
        <CookieBanner />
        <OfferModal />
        <ChatHost />
      </body>
    </html>
  );
}
