import React, {useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import './Nav.css'
import profile from './asset/Profile.png'


function Nav() {
    const [show, handleShow] = useState (false)
    const navigate = useNavigate()

    const transitionNavBar = () => {
        if(window.scrollY > 100) {
            handleShow(true)
        } 
        else {
            handleShow(false)
        }
    }

    useEffect (()=>{
        window.addEventListener('scroll', transitionNavBar)
        return () => window.removeEventListener('scroll', transitionNavBar)
    }, []) 
  return (
   <div className={`nav ${show ? 'nav_black' : ''}`}>
        <div className="nav_content">
            <img onClick={() => navigate('/')} className= 'nav_logo'src="https://pngimg.com/uploads/netflix/netflix_PNG25.png" alt="" />
       <img 
  onClick={() => navigate('/profile')} 
  className="nav_avatar" 
  src={profile} 
  alt="" 
/>

        </div>
        
    </div>
  )
}

export default Nav