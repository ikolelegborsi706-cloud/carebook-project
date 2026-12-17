import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'



function Navbar() {
  const {user} = useAuth();
  return (
    <>
        <div>
         <Link to={"/doctors"} className='link'>Find a Doctor</Link>
         <Link to={""} className='link'>Specialties</Link>
         <Link to={""} className='link'> How it works</Link>
         <Link to={""} className='link'>For Doctors</Link>
        </div>
        <div>
           {user ? (
            <Link to={`/${user.role}`} className='link reg-btn'>Go to Dashboard</Link>
           ) : (
            <> 
             <Link to={"/login"} className='link auth-btn'>Log in</Link>
            <Link to={"/register"} className='link reg-btn'>Create account</Link> 
            </>
           ) 
           }
        </div>
    </>
  )
}

export default Navbar