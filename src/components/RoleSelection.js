import React from 'react';
import './FormStyles.css';

const RoleSelection = ({ onRoleSelected }) => {
  const roles = [
    { id: 'student', name: 'Student', description: 'Access course materials and assignments' },
    { id: 'staff', name: 'Staff', name: 'Staff', description: 'Manage courses and student records' },
    { id: 'admin', name: 'Admin', description: 'Full system administration access' }
  ];

  return (
    <div className="form-container">
      <h2>Select Your Role</h2>
      <div className="role-selection">
        {roles.map((role) => (
          <div 
            key={role.id} 
            className="role-card"
            onClick={() => onRoleSelected(role.id)}
          >
            <h3>{role.name}</h3>
            <p>{role.description}</p>
            <button className="role-btn">
              Continue as {role.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoleSelection;
