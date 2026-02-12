import { Title } from '@components/admin';

const NewEmployee = () => {
  return (
    <div className='new-employee'>
      <Title title='Add a new employee' />

      <form>
        <input type='email' placeholder='Employee email' />
        <input type='text' placeholder='Employee first name' />
        <input type='text' placeholder='Employee last name' />
        <input type='text' placeholder='Employee phone (555-555-5555)' />
        <div className='flex'>
          <select name='employee_role' id='employee_role'>
            <option value='employee'>Employee</option>
            <option value='admin'>Admin</option>
            <option value='manager'>Manager</option>
          </select>
          <span />
        </div>
        <input type='password' placeholder='Employee password' />

        <button type='submit'>Add Employee</button>
      </form>
    </div>
  );
};

export default NewEmployee;
