import Footer from '@/core/components/Footer';
import Menubar from '@/core/components/Menubar';
import { Outlet } from 'react-router-dom';
import Navbar from '@/core/components/Navbar'
import DownButton from '@/core/components/DownButton';

export default function MainLayout() {
  return (
    <div>
      <Navbar/>
      <Menubar/>
      
      <main>
        <Outlet />
      </main>
      
       <DownButton/>
      <Footer/>
    </div>
  );
}