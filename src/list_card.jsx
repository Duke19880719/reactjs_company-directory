import React, { useMemo } from "react";
import UserCard from "./user_card.jsx";
import { UserData } from "./user_provider.jsx";
function ListCard({search_word}) {
    
    const { user } = UserData();
   
    if(user.length === 0){
        return <p>沒有使用者資料</p>;
    }
 
    const filteredUsers = useMemo(()=>{
            if(!search_word) return user;
            
           return user.filter((u)=>{
                const name = u.name?.toLowerCase() ?? ""; // 安全取值
                return name.includes(search_word.toLowerCase())
            });
        },[search_word,user]);
    
 
    return (
        <div className="contact-list">
            {
                filteredUsers.map((user) => (
                    <UserCard  key={user.id} user={user} />
                ))
            }
        </div>
    );
}

export default ListCard;