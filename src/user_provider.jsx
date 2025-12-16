import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext(undefined);

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const UserData = () => {
    const context = useContext(UserContext);  

    if (context===undefined){
        throw new Error('UserData must be used within a UserProvider');
    }
    return context;
};

export function UserProvider({ children }) {
  
  const [ user,setuser]  = useState([]);
  const [ is_loading,set_is_loading] = useState(false);
  const api_url = 'https://jsonplaceholder.typicode.com/users';
  useEffect(()=>{

    async function fetchData(){
      
      try{   
        set_is_loading (true);
        const response = await fetch(api_url);
        
        if(!response.ok){
          throw new Error('網路有問題!!');
        }
        else{
          const data = await response.json();
          setuser(data);
          set_is_loading(false);
          console.log('成功取得資料');
        }
       
      }catch(error){  
        console.error('Error :', error);
        set_is_loading(false);
      }
    }

    fetchData();
  },[])

  const delete_func = (id)=>{

    fetch(`${api_url}/${id}`, {
      method: 'DELETE',
    })
    .then((response) => {
        setuser((prevUsers) => prevUsers.filter((item) => item.id !== id));
        console.log('刪除成功');
    });
  
  }

  const add_func = (newUserData)=>{

    fetch(api_url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUserData)
    })
    .then((response) => response.json())
    .then((data) => {
        console.log('新增成功:', data);

        //    由於 JSONPlaceholder 的 POST 不會給予真實的 ID，
        //    手動生成一個獨一無二的 ID
        //    以防止與現有的 1-10 衝突 。
        const newId = user.length > 0 ? Math.max(...user.map(u => u.id)) + 1 : 11;
        const newUser = { id: newId, ...newUserData };

        setuser((prevUsers) => [...prevUsers, newUser]);
    });
    
  }

  const contextValue = {
    user,
    is_loading,
    delete_func,
    add_func
  };

  return (    

    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider> 
  );

}