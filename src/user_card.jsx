import React from 'react';
import { UserData } from './user_provider.jsx';

function UserCard({user}) {

  //解構賦值
  const {name,email,phone} =  user; 
  const { delete_func } = UserData();

  const handleDelete = () => {
    delete_func(user.id);
  }
  return (
    <div className="contact-card"
    >
      <h1 style={{ margin: '0 0 8px 0' ,fontWeight:'bold'}}>{name}</h1>
      <p style={{ margin: '4px 0' }}><strong>Email:</strong> {email}</p>
      <p style={{ margin: '4px 0' }}><strong>Phone:</strong> {phone}</p>

      <button 
        style={{ 
            marginTop: '10px',
            padding: '8px 12px',
            backgroundColor: '#007BFF',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
        }}
        onClick={handleDelete}
      >
        Delete
      </button>
    
    </div>
  );
}

export default UserCard;