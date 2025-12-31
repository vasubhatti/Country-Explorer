import React from 'react'
import { Link, useLoaderData } from 'react-router-dom'
import { useState } from 'react'

const Countries = () => {
    const data = useLoaderData();
    const [search, setSearch] = useState("");
    const [region, setRegion] = useState("");
    
    const  filteredcontries = data.filter((Country)=>{
        const matchRegion = 
            !region || Country.region.toLowerCase() === region.toLowerCase();

        const matchSearch=
            !search || Country.name.common.toLowerCase().includes(search.toLowerCase());
        return matchSearch && matchRegion;
    })
  return (
    <div className='container'>
        <div className='ml-3 md:ml-0'>
            <h1 className='text-3xl font-semibold my-7'>Countries</h1>
            <div className='flex justify-between mb-10'>
                <input type="text" placeholder='Search by name...' 
                className='w-[49.5%] border-2 border-gray-300 rounded p-2 md:text-xl mr-3'
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                />
                <select name="" id="" className='w-[49.5%] border-2 border-gray-300 rounded p-2 py-2.5 md:text-xl mr-3'
                    value={region}
                onChange={(e)=>setRegion(e.target.value)}
                >
                    <option value="">All Regions</option>
                    <option value="africa">Africa</option>
                    <option value="americas">Americas</option>
                    <option value="asia">Asia</option>
                    <option value="europe">Europe</option>
                    <option value="oceania">Oceania</option>
                </select>
            </div>
        </div>
        <div className='mx-3'>
            <div className='grid md:grid-cols-3 grid-cols-1 gap-3'>
                {filteredcontries.length > 0 ? 
                    filteredcontries.map((c)=>(
                <Link to={`/countries/${c.name.common}`} key={c.id}>
                <div className='border-2 border-gray-300 shadow-md p-5 my-2 rounded-xl'>
                    <p className='text-xl font-semibold text-indigo-700 mb-2'> {c.name.common}</p>
                    <p>Region: {c.region}<br/>Population: {c.population.toLocaleString()}</p>
                </div>
                </Link>
                
            ))
                : <p className='text-center mt-10'>No match countries!</p>}
            </div>
            
        </div>
    </div>
  )
}

export default Countries

export const fetchCountries = async () => {
    try {
        
        
      const res = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population");
      if(!res.ok) throw new Error('API response is not OK.');
      const data = await res.json();
      return data;
      
    } catch (error) {
      console.error("Error fetching countries:", error);
    }
};