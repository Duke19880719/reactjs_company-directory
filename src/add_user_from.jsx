import React, { useState } from "react";

import { UserData } from './user_provider.jsx';

export default function AddUserForm() {
    const { add_func } = UserData(); 

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState(''); 

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !phone) {
            alert('請填寫所有欄位');
            return;
        }
        add_func({ name, email, phone });

        // 清空表單
        setName('');
        setEmail('');
        setPhone('');   
    }

    return (
        <form onSubmit={handleSubmit} 
            style={{ 
                padding: '20px', 
                border: '1px solid #0056b3', 
                borderRadius: '8px',
                marginBottom: '20px'
            }}
        >
            <h2>新增使用者.</h2>
            <div style={{ marginBottom: '10px' }}>
                <label>姓名:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="輸入姓名"
                    required
                />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label>Email:</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="輸入Email"         
                    required
                />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label>電話:</label>
                <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="輸入電話"
                    required
                />
            </div>
            <button type="submit" 
            style={{ 
                padding: '8px 15px', 
                backgroundColor: '#007bff', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: 'pointer' 
            }}
            >新增使用者</button>
        </form>
    );
}
