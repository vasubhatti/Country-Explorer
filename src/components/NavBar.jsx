import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const NavBar = () => {

    const navigate = useNavigate();

  return (
    <>
        <div>
            <nav className='container'>
                <div className='flex justify-between py-4'>
                    <h3 className='hidden md:block text-2xl font-bold'><span className='text-black'>REST</span><span className='text-indigo-700'>Explorer</span></h3>
                    <div>
                        <ul className='flex md:gap-10 gap-7 px-7 py-3 rounded-xl shadow-md'>
                            <h3 className='md:hidden text-l font-bold'><span className='text-black'>REST</span><span className='text-indigo-700'>Exp.</span></h3>
                            <NavLink to='/'><li>Home</li></NavLink>
                            <NavLink to='/countries'><li>Countries</li></NavLink>
                            <NavLink to='/about'><li>About</li></NavLink>
                        </ul>
                    </div>
                    <button className='hidden md:block hover:bg-indigo-800 transition duration-300 bg-indigo-700 text-white px-7 max-h-10 rounded-3xl cursor-pointer' onClick={()=>navigate('/countries')}>Explore</button>
                </div>
            </nav>
        </div>
    </>
  )
}

export default NavBar