import React from 'react';
import Header from './components/Header';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* <div className="max-w-7xl mx-auto"> */}
        <EmployeeForm />
        <EmployeeTable />
      {/* </div> */}
    </div>
  );
}

export default App;