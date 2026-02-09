import './App.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import RootLayout from '@/page/root/RootLayout.tsx';
import { Toaster } from '@/components/ui/sonner';
import HomePage from '@/page/Home/HomePage.tsx';
import TallerPage from '@/page/Taller/TallerPage.tsx';
import CreateTallerPage from '@/page/Taller/CreateTallerPage.tsx';
import UpdateTallerPage from '@/page/Taller/UpdateTallerPage.tsx';
import DetailsTallerPage from '@/page/Taller/DetailsTallerPage.tsx';
import ClientePage from './page/Cliente/ClientePage';
import CreateClientePage from './page/Cliente/CreateClientePage';
import UpdateClientePage from './page/Cliente/UpdateClientePage';
import DetailsClientPage from './page/Cliente/DetailsClientPage';
import AutosPage from './page/Autos/AutosPage';
import CreateAutoPage from './page/Autos/CreateAutoPage';
import UpdateAutoPage from './page/Autos/UpdateAutoPage';
import MecanicoPage from './page/Mecanicos/MecanicoPage';
import CreateMecanicoPage from './page/Mecanicos/CreateMecanicoPage';
import UpdateMecanicoPage from './page/Mecanicos/UpdateMecanicoPage';
import OrdenTrabajoPage from './page/OrdenesTrabajo/OrdenTrabajo';
import CreateOrdenTrabajoPage from './page/OrdenesTrabajo/CreateOrdenTrabajo';
import AlmacenPage from './page/Almacen/AlmacenPage';
import CreateAlmacenPage from './page/Almacen/CreateAlmacen Page';
import UpdateAlmacenPage from './page/Almacen/UpdateAlmacenPage';
import PiezaPage from './page/Pieza/PiezaPage';
import CreatePiezaPage from './page/Pieza/CreatePiezaPage';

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
      { path: 'clientes', element: <ClientePage /> },
      { path: 'clientes/create', element: <CreateClientePage /> },
      { path: 'clientes/update/:id', element: <UpdateClientePage /> },
      { path: 'clientes/detail/:id', element: <DetailsClientPage /> },
      {
        path: 'autos',
        element: <AutosPage />,
        children: [
          { path: 'create/:clienteId', element: <CreateAutoPage /> },
          { path: 'create/', element: <CreateAutoPage /> },
          { path: 'update/:id', element: <UpdateAutoPage /> },
        ],
      },

      { path: 'mecanicos', element: <MecanicoPage /> },
      { path: 'mecanicos/create', element: <CreateMecanicoPage /> },
      { path: 'mecanicos/update/:id', element: <UpdateMecanicoPage /> },
      { path: 'orden-trabajo', element: <OrdenTrabajoPage /> },
      { path: 'orden-trabajo/create', element: <CreateOrdenTrabajoPage /> },
      { path: 'almacenes', element: <AlmacenPage /> },
      { path: 'almacen/create', element: <CreateAlmacenPage /> },
      { path: 'almacen/update/:id', element: <UpdateAlmacenPage /> },
      { path: 'pieza', element: <PiezaPage /> },
      { path: 'pieza/create', element: <CreatePiezaPage /> },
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
