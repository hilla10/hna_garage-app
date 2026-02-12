import { Title } from '@components/admin';
import { employees } from '@constants';
import { Edit, Trash } from 'lucide-react';

const Employees = () => {
  return (
    <div className='employee'>
      <Title title='Employees' />

      <table>
        <thead>
          <tr>
            <th>Active</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Added Date</th>
            <th>Role</th>
            <th>Edit/Delete</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(
            ({
              active,
              firstName,
              lastName,
              email,
              phone,
              addedDate,
              role,
            }) => (
              <tr>
                <td>{active} </td>
                <td>{firstName} </td>
                <td>{lastName} </td>
                <td>{email} </td>
                <td>{phone} </td>
                <td>{addedDate} </td>
                <td>{role} </td>
                <td>
                  <button className='cursor-pointer'>
                    <Edit
                      size={18}
                      className='text-dark-blue inline-flex mr-2'
                      strokeWidth={3}
                    />
                  </button>
                  <button className='cursor-pointer'>
                    <Trash
                      size={18}
                      className='text-dark-blue inline-flex'
                      strokeWidth={3}
                    />
                  </button>
                </td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Employees;
