import { Outlet, useNavigation } from 'react-router-dom';
import SidebarComponent from '@/components/Sidebar/Sidebar';

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <div className="flex min-h-screen">
      {/* SIDEBAR */}
      <aside>
        <SidebarComponent children={<p>Menu</p>} />
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-64 p-6">
        {navigation.state === 'loading' && <p className="mb-4 text-gray-500">Loading...</p>}

        <Outlet />
      </main>
    </div>
  );
}
