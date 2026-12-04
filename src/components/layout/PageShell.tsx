import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BottomTabBar } from './BottomTabBar';
import { Footer } from './Footer';
import { SideRail } from './SideRail';
import { Sidebar } from './Sidebar';

export function PageShell() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Sidebar />
      <SideRail />
      <div className="flex min-h-screen flex-col pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-0 md:pl-16 lg:pl-[220px]">
        <main className="mx-auto w-full max-w-container flex-1 px-4 py-8 md:px-8">
          <Outlet />
        </main>
        <Footer />
      </div>
      <BottomTabBar />
    </>
  );
}
