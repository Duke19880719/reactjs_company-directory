import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ListCard from './list_card';
import { UserProvider, UserData } from './user_provider';
import AddUserForm from './add_user_from.jsx';
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from './Home.jsx';

function AppContext() {
  const {is_loading} = UserData();
  const [search_word,set_search_word] = useState('');

  return(
           <div className="company-directory-container">

            <h1>Company Directory</h1>
            <Link className='home_link' to="/" style={{ marginBottom: '20px', display: 'inline-block' }}>
              ← Back to Home
            </Link>
            <h2>搜尋聯絡人.</h2>

            {/* search bar can be added here in the future */}
            <div className="search-bar-container">
                <input
                  type="text"
                  placeholder="Search by name ..."
                  value={search_word}
                  onChange={(e) => set_search_word(e.target.value)}
                />
                <span className="search-icon">🔍</span>
            </div>

            <AddUserForm />

            {is_loading ? 
            <p style={{ fontSize: '1.2em', color: 'blue' }}>
              Loading...
            </p>
            :
            <ListCard  search_word={search_word}/>
            }

          </div>
          )
}

function App() {
 
  

  return (
    <BrowserRouter  future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <UserProvider>
          <Routes>
            <Route path="/" element={ <Home /> } />
            <Route path="/CRUD_Employee_Contact_Information" element={ <AppContext /> } />
          </Routes>
      
        </UserProvider>
    </BrowserRouter>
  )
}

export default App
