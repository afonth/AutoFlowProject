import './App.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/page/root/RootLayout.tsx';
import { Toaster } from '@/components/ui/sonner';
import HomePage from '@/page/Home/HomePage.tsx';
import TallerPage from '@/page/Taller/TallerPage.tsx';
import CreateTallerPage from '@/page/Taller/CreateTallerPage.tsx';
import UpdateTallerPage from '@/page/Taller/UpdateTallerPage.tsx';
import DetailsTallerPage from '@/page/Taller/DetailsTallerPage.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'taller', element: <TallerPage /> },
      { path: 'taller/create', element: <CreateTallerPage /> },
      { path: 'taller/update/:id', element: <UpdateTallerPage /> },
      { path: 'taller/detail/:id', element: <DetailsTallerPage /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-center" />
    </>
  );
}

export default App;
