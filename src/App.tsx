import { Admin, Resource } from 'react-admin';
import jsonServerProvider from 'ra-data-json-server';
import { authProvider } from './authProvider';
import { LoginPage } from './LoginPage';
import { Dashboard } from './Dashboard';
import { EmployeeList } from './employees/EmployeeList';
import { EmployeeCreate } from './employees/EmployeeCreate';
import { EmployeeEdit } from './employees/EmployeeEdit';
import { EmployeeShow } from './employees/EmployeeShow';
import { InternList } from './interns/InternList';
import { InternCreate } from './interns/InternCreate';
import { InternEdit } from './interns/InternEdit';
import { InternShow } from './interns/InternShow';
import { theme } from './theme';

const dataProvider = jsonServerProvider('http://localhost:3002');

export const App = () => (
  <Admin 
    dataProvider={dataProvider} 
    authProvider={authProvider}
    loginPage={LoginPage}
    dashboard={Dashboard}
    theme={theme}
  >
    <Resource 
      name="employees" 
      list={EmployeeList} 
      create={EmployeeCreate} 
      edit={EmployeeEdit} 
      show={EmployeeShow} 
    />
    <Resource 
      name="interns" 
      list={InternList} 
      create={InternCreate} 
      edit={InternEdit} 
      show={InternShow} 
    />
  </Admin>
);

export default App;