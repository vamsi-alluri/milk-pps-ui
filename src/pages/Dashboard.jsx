// src/pages/Dashboard.js
import AuthGuard from '../components/Guard/AuthGuard';
import { DEPARTMENTS, ROLE_LEVELS } from 'src/utils/constants';
import { getIconImage } from 'src/utils/ImageLoader';

const Dashboard = () => {
  
  return (
    <AuthGuard requiredDepartment={DEPARTMENTS.any} minRoleLevel={ROLE_LEVELS.employee}>
    <div className='dashboard'>
      <div>The auth has passed.</div>
      <img src={getIconImage('logo-x-300x62.png')} alt='Sri Chakra Image.'></img>
    </div>
    </AuthGuard>
  );
};

export default Dashboard;
