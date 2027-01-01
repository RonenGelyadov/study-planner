import type { ReactNode } from 'react';
import Header from './header/Header';
import Main from './main/Main';
import Footer from './footer/Footer';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </>
  );
};

export default Layout;
