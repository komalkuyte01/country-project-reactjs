import React, { useEffect, useState } from 'react';
import CountryCard from './CountryCard';

export default function CountriesList({ query }) {
  const [countries, setCountriesData] = useState([]);

   useEffect(() => {
    fetch('https://countriesnow.space/api/v0.1/countries/flag/images')
      .then(res => res.json())
      .then(data => {
        setCountriesData(data.data)
      })
   }, [])
    
  return (
    <>
    <div className="countries-container">
      {countries
        .filter((country) =>
          country.name.toLowerCase().includes(query.toLowerCase())
        )
        .map((country, index) => (
          <CountryCard
            key={index}
            name={country.name}
            flag={country.flag}
          />
        ))}
    </div>
  </>
  );
}
