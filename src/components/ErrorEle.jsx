import React from 'react'
import { useRouteError } from 'react-router-dom'



const Error = () => {
  const err = useRouteError();
  return (
    <div className=' min-h-[80vh] flex flex-col gap-10 justify-center items-center px-5'>
        <div>
          <i class="fa-solid fa-triangle-exclamation block scale-[5] opacity-10"></i>
        </div>
        <p>{err.message}</p>
    </div>
  )
}

export default Error