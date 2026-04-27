import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  title: {
    default:  'Rajesh M Mysoremath — UX Designer',
    template: '%s · Rajesh M',
  },
  description:
    'UX Designer at Embitel Technologies, Bengaluru — designing enterprise dashboards, e-commerce platforms, and AI interfaces that simplify complex workflows.',
  keywords: ['UX Designer', 'Product Designer', 'Bengaluru', 'Enterprise UX', 'Embitel Technologies', 'Figma'],
};

/* ─ Injected before hydration to prevent dark-mode flicker ─ */
const themeScript = `
(function(){
  try{
    var t=localStorage.getItem('theme');
    var d=document.documentElement;
    if(t==='dark'||(t==null&&window.matchMedia('(prefers-color-scheme:dark)').matches)){
      d.classList.add('dark');
    }else{
      d.classList.remove('dark');
    }
  }catch(e){}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable}`}>
      <head>
        {/* Theme script runs before React hydration — prevents flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
