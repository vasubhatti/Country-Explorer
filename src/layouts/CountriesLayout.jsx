import React from 'react'
import { Outlet } from 'react-router-dom'

const CountriesLayout = () => {
  return (
    <div>
        <Outlet/>
    </div>
  )
}

export default CountriesLayout