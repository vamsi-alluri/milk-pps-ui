// src/pages/Dashboard.js
import AuthGuard from 'src/components/Guard/AuthGuard';
import { DEPARTMENTS, ROLE_LEVELS } from 'src/utils/constants';
import CustomTabs from 'src/components/CustomTabs';
import ProcurementInfo from 'src/components/ProcurementInfo';
import ProcurementManagement from 'src/components/ProcurementManagement';

const Procurement = () => {

  const tabs = [
    {
      key: 'info',
      title: 'Procurement Info',
      component: <ProcurementInfo />,
    },
    {
      key: 'manage',
      title: 'Manage',
      component: <ProcurementManagement />,
    },
  ];
  
  return (
    <AuthGuard requiredDepartment={DEPARTMENTS.procurement} minRoleLevel={ROLE_LEVELS.employee}>
    <div>
      <CustomTabs defaultKey="info" tabs={tabs}></CustomTabs>
    </div>
    </AuthGuard>
  );
};

export default Procurement;
