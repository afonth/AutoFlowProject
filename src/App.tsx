import './App.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/page/root/RootLayout.tsx';
import HomePage from '@/page/Home/HomePage.tsx';
import TallerPage from '@/page/Taller/TallerPage.tsx';
import CreateTallerPage from '@/page/Taller/CreateTallerPage.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'taller', element: <TallerPage /> },
      { path: 'taller/create', element: <CreateTallerPage /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      {/*<Toaster richColors position="top-center" />*/}
    </>
  );
}

export default App;
