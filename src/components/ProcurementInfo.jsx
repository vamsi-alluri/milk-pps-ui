import AuthGuard from 'src/components/Guard/AuthGuard';
import { DEPARTMENTS, ROLE_LEVELS } from 'src/utils/constants';

const ProcurementInfo = () => {

  return (
    <AuthGuard requiredDepartment={DEPARTMENTS.procurement} minRoleLevel={ROLE_LEVELS.employee}>
      <div className=''>
        <h2>Procurement Info</h2>
        <p>In future this tab works as a dashboard for indepth details of procurement side of things.</p>
      </div>
    </AuthGuard>
  );
};

export default ProcurementInfo;