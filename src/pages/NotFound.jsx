import React from 'react'

const NotFound = () => {
  return (
    <div className=' min-h-[80vh] flex flex-col gap-10 justify-center items-center px-5'>
        <div>
          <i class="fa-solid fa-circle-exclamation block scale-[5] opacity-10"></i>
        </div>
        <p>404. Page not found. Invalid URL.</p>
    </div>
  )
}

export default NotFound