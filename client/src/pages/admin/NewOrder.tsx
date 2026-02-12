import { Title } from '@components/admin';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const NewOrder = () => {
  return (
    <div className='new-order'>
      <Title title='Create a new order' />
      <div>
        <input
          type='text'
          placeholder='Search for customer using first name, last name, email address or phone number'
        />
        <Search className='icon' />
      </div>

      <Link to='/add_customer'>Add New Customer</Link>
    </div>
  );
};

export default NewOrder;
