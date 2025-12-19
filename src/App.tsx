import './App.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/page/root/RootLayout.tsx';
import HomePage from '@/page/Home/HomePage.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [{ index: true, element: <HomePage /> }],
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
