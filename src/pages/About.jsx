import React from 'react'

const About = () => {
  return (
    <>
    <div className='pt-10'>
      <h1 className='md:text-3xl text-2xl text-center font-bold my-7'>About This Website</h1>
      <div className='max-w-[1000px] my-0 mx-auto px-9 md:text-xl'>
          <p>This website uses <span className='font-bold text-indigo-700'>REST Countries API</span> to display comprehensive information about countries from around the world.</p><br/>
          <p>Explore our data to learn about country names,capitals,regions,populations,flags, and much more.Whether you're curious about a particular country or looking for insights about global regions, our interactive explorer makes it easy.</p> <br/>
          <p>Our goal is to build modern web application using the latest technologies,including React Router v7 for seamless routing and Tailwind CSS for a beautiful user interface.</p>
      </div>
    </div>
      
    </>
  )
}

export default About