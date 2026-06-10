import React, { useEffect, useState } from 'react';
import {
  listEmployees,
  deleteEmployee as deleteEmployeeAPI
} from '../services/EmployeeSevice';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponenent = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllEmployees();
  }, []);

  const getAllEmployees = () => {
    listEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const addEmployee = () => {
    navigate('/add-employee');
  };

  const editEmployee = (id) => {
    navigate(`/update-employee/${id}`);
  };

  const deleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      deleteEmployeeAPI(id)
        .then(() => {
          getAllEmployees(); // Refresh list after delete
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  return (
    <div className="container">
      <h2 className="text-center">List of Employees</h2>

      <button
        className="btn btn-primary mb-3"
        onClick={addEmployee}
      >
        Add Employee
      </button>

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>
              <td>
                <button
                  className="btn btn-info"
                  onClick={() => editEmployee(employee.id)}
                >
                  Update
                </button>

                <button
                  style={{ marginLeft: '10px' }}
                  className="btn btn-danger"
                  onClick={() => deleteEmployee(employee.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmployeeComponenent;