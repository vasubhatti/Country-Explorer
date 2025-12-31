import React from 'react'
import { useLoaderData } from 'react-router-dom';
import { useState } from 'react';



export const fetchCountry = async ({params})=>{
 
  const {countryName} = params;
  const res = await fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`);
  if (!res.ok) throw new Error("Failed to fetch country data. May be you are trying to access country information which not exists.")
  const data = await res.json();
  return data[0];
}


const Country = () => {
    
    const countryData = useLoaderData();
    const [coatLoaded, setCoatLoaded] = useState(false);

    const country = {
      name: countryData.name.common,
      official: countryData.name.official,
      capital: countryData.capital[0],
      region: countryData.region,
      subregion: countryData.subregion,
      population: countryData.population,
      flagURL: countryData.flags.png,
      coatOfArms: countryData.coatOfArms.svg,
      map: countryData.maps.googleMaps
    }
  return (
    <>
      <div className='container md:px-20 px-5 '>
        <h1 className='md:text-4xl text-3xl font-bold my-9'>{country.name}</h1>
        <div className='flex md:gap-50 gap-8 md:flex-row flex-col'>
           <div  className='flex gap-10 items-center'>
                <div>
                  <img 
                  src={country.flagURL} alt={countryData.flags.alt}
                  className='scale-[1.1] shadow-xl border-2 border-gray-200'
                  />
                </div>
                <div className='md:min-h-[200px] min-h-[100px] border-2 border-gray-200'></div>
                <div>
                     {!coatLoaded && (
              <div className="w-16 h-16 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
            )}
                    <img src={country.coatOfArms} alt="" 
                      className={`max-h-[200px] transition-opacity duration-300 ${coatLoaded ? 'opacity-100' : 'opacity-0'}`}
                      onLoad={() => setCoatLoaded(true)}
                    />
                </div>
          </div>

          <div className='my-8 text-[18px]'>
            <h1 className='text-2xl font-bold my-3 underline'>Country Deatils</h1>
            <p><b>Official Name:</b> {country.official}</p>
            <p><b>Capital:</b> {country.capital} </p>
            <p><b>Region:</b> {country.region}</p>
            <p><b>Subregion:</b> {country.subregion}</p>
            <p><b>Population:</b> {country.population.toLocaleString()}</p>
            <a href={country.map}
              target='_blank'
              className='text-indigo-700 text-xl font-bold'
            >View in map&nbsp;<i class="fa-solid fa-arrow-right" ></i></a>
          </div>


        </div>
      </div>
    </>
  )
}

export default Country
