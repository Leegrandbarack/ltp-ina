import { ReactNode } from 'react';
import { useLocation } from '@/lib/router-compat';
import Header from './Header';
import Footer from './Footer';
import Breadcrumb from './Breadcrumb';

const Layout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      {!isHome && <div className="pt-16 sm:pt-[72px]"><Breadcrumb /></div>}
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
