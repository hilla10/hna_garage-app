import { Sidebar } from '@components/admin';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <section className='layout'>
      {/* SideBar */}
      <Sidebar />
      {/* Main Content */}
      <div className='col-span-9 p-4 mx-auto w-full'>
        <Outlet />
      </div>
    </section>
  );
};
export default Layout;
