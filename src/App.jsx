import React from 'react'
import { createBrowserRouter, createRoutesFromElements,Route, RouterProvider } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import Home from './pages/Home'
import Countries, { fetchCountries } from './pages/Countries'
import About from './pages/About'
import CountriesLayout from './layouts/CountriesLayout'
import Country  from './pages/Country'
import { fetchCountry } from './pages/Country'
import NotFound from './pages/NotFound'
import ErrorEle from './components/ErrorEle'

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
        <Route index element={<Home/>}/>
        <Route path='countries' element={<CountriesLayout/>} errorElement={<ErrorEle/>}>
          <Route index element={<Countries/>} loader={fetchCountries}/>
          <Route path=':countryName' element={<Country/>} loader={ fetchCountry} />
        </Route>
        <Route path='about' element={<About/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Route>
    )
  )


    


    return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )

  }


  


export default App