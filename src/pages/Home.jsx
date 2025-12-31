import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const naviagate = useNavigate();

  return (
    <>
        <div className='container'>
            <div className='flex md:justify-between flex-col-reverse md:flex-row md:items-center  md:mt-30 mt-10 ml-5'>
                <div className='md:w-[40%] w-[100%]'>
                    <h1 className='text-2xl md:text-5xl font-bold my-8'><span>Explore Countries with<br/></span><span className='text-indigo-700'>Real-Time Data</span></h1>
                    <p className='text-xl mx-5 text-gray-500'>Discover details about every country around the world - from capitals to regions!</p>
                    <button 
                    className='bg-indigo-700 text-white px-7 py-3 rounded cursor-pointer mr-3 my-9 hover:bg-indigo-800 transition duration-300' 
                    onClick={()=>{naviagate('/countries')}}>Explore Now&nbsp;<i class="fa-solid fa-arrow-right" ></i></button>
                    <button className='bg-gray-200 text-gray-600 px-5 py-3 rounded cursor-pointer  my-9 hover:bg-gray-300 transition duration-300' 
                    onClick={()=>naviagate('/about')}>Learn More</button>
                </div>
                <div className='md:w-[57%] w-[95%]'>
                    <img src='city-bg.jpg' alt="" className='rounded shadow-sm '  />
                </div>
            </div>
        </div>
    </>
  )
}

export default Home