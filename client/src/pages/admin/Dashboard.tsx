import { Title } from '@components/admin';
import { dashboard } from '@constants';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className='admin-dashboard'>
      <Title title='Admin Dashboard' />
      <p>
        {' '}
        Welcome to the admin dashboard. Select a section below to manage your
        application.
      </p>

      <ul>
        {' '}
        {dashboard.map(({ id, role, title, href, hrefTitle, image }) => (
          <li key={id}>
            <h5>{role}</h5>
            <h2>{title}</h2>
            <div>
              <Link to={href}>{hrefTitle}</Link>
              <img
                className={`${title === 'Battery Service' ? 'w-14 h-12' : ''} `}
                src={image}
                alt={title}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
