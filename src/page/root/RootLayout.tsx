import { Outlet, useNavigation } from 'react-router-dom';
import SidebarComponent from '@/components/Sidebar/Sidebar';

export default function RootLayout() {
  const navigation = useNavigation();
  return (
    <>
      <header className="fixed w-full bg-white z-50">
        <SidebarComponent children={<p>Menu</p>} />
      </header>
      {navigation.state === 'loading' && <p>Is loading</p>}
      <main className="mt-10">
        <Outlet />
      </main>
    </>
  );
}
