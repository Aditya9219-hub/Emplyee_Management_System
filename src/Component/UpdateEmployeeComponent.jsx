import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getEmployeeById,
  updateEmployee,
} from "../services/EmployeeSevice";

const UpdateEmployeeComponent = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  useEffect(() => {
    getEmployeeById(id)
      .then((response) => {
        setEmployee({
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          email: response.data.email,
        });
      })
      .catch((error) => {
        console.error(error);
      });
  }, [id]);

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: value,
    });
  };

  const UpdateEmployee = (e) => {
    e.preventDefault();

    updateEmployee(id, employee)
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
          <h3 className="text-center mt-3">Update Employee</h3>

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
                />
              </div>

              <button
                type="submit"
                className="btn btn-success"
                onClick={UpdateEmployee}
              >
                Update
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

export default UpdateEmployeeComponent;