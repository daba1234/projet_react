import { Outlet } from 'react-router';
import { Header } from '../components/Header';

// Coquille commune : l'en-tête reste, <Outlet /> affiche la page active.
export function AppLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}