import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEmployee } from "../services/EmployeeSevice";

const CreateEmployeeComponent = () => {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: value
    });
  };

  const saveEmployee = (e) => {
    e.preventDefault();

    console.log(employee);

    createEmployee(employee)
      .then((response) => {
        console.log(response.data);
        navigate("/employees");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const cancel = () => {
    navigate("/employees");
  };

  return (
    <div className="container">
      <div className="row">
        <div className="card col-md-6 offset-md-3 mt-4">
          <h3 className="text-center mt-3">Add Employee</h3>

          <div className="card-body">
            <form>
              <div className="form-group mb-3">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  className="form-control"
                  value={employee.firstName}
                  onChange={changeHandler}
                  placeholder="Enter First Name"
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  className="form-control"
                  value={employee.lastName}
                  onChange={changeHandler}
                  placeholder="Enter Last Name"
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={employee.email}
                  onChange={changeHandler}
                  placeholder="Enter Email Address"
                />
              </div>

              <button
                type="submit"
                className="btn btn-success"
                onClick={saveEmployee}
              >
                Save
              </button>

              <button
                type="button"
                className="btn btn-danger ms-2"
                onClick={cancel}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateEmployeeComponent;