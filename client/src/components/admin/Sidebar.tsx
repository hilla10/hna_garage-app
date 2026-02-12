import { adminMenu } from '@constants';
import { TextAlignEnd, TextAlignStart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

const NavItem = ({ href, name }: { href: string; name: string }) => (
  <NavLink to={href} end>
    {({ isActive }) => (
      <li
        className={`border-b border-gray-600 p-3  transition-all duration-300 ${
          isActive ? 'bg-blue-100' : 'bg-transparent'
        }`}>
        <span
          className={`text-sm md:text-base transition-all duration-300 ${
            isActive ? 'text-blue-700' : 'text-gray-400 hover:text-white'
          }`}>
          {name}
        </span>
      </li>
    )}
  </NavLink>
);

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsCollapsed(window.innerWidth <= 768);
    };
    handleResize();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className={`${isCollapsed ? ' w-0' : 'w-[25%]'} admin-sidebar`}>
      <div
        className={` admin-sidebar-content ${
          isCollapsed ? 'overflow-hidden' : ''
        } `}>
        <div>
          <h2>Admin Menu</h2>
        </div>

        <ul>
          {adminMenu.map((item) => (
            <NavItem key={item.id} {...item} />
          ))}
        </ul>
      </div>
      <button
        type='button'
        aria-expanded={!isCollapsed}
        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        onClick={() => setIsCollapsed((prev) => !prev)}
        className='collapse-icon'>
        {isCollapsed ? <TextAlignEnd /> : <TextAlignStart />}
      </button>
    </div>
  );
};

export default Sidebar;
