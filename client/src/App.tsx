import { Navbar, Footer } from '@components';
import { Home, About, Contact, Service, Login, Signup } from '@pages';
import {
  Layout,
  Dashboard,
  Order,
  NewOrder,
  NewEmployee,
  Employees,
} from '@pages/admin';
import { Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/service' element={<Service />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/admin' element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path='/admin/orders' element={<Order />} />
            <Route path='/admin/new_order' element={<NewOrder />} />
            <Route path='/admin/add_employee' element={<NewEmployee />} />
            <Route path='/admin/employees' element={<Employees />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default App;
