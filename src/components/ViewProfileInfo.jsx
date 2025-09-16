import { useAuth } from 'src/utils/AuthContext'
import { useNavigate } from 'react-router-dom';

const ViewProfileInfo = () => {
  const { userInfo, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  if (!isLoggedIn()){
    setTimeout(() => navigate('/login'), 1500);
  }
  else{
    if (!userInfo){
      return (
        <div>
          <strong>An error occurred. Please check if you're logged in, if this keeps happening, contact administrator.</strong>
        </div>
      );
    }
    return (
        <div>
          <p><strong>Username:</strong> {userInfo.username}</p>
          <p><strong>Departments:</strong></p>
          <ul>
            {userInfo?.accessScopes?.map((scope, index) => (
              <li key={index}>
                {scope.DepartmentName}
              </li>
            )) ?? <li>No access scopes</li>}
          </ul>
        </div>
      );
  }
  
};

export default ViewProfileInfo;
