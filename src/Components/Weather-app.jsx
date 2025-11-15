import React from "react";
import {useState,useEffect} from 'react';

function WeatherApp(){
const[city,setCity]=useState('Hyderabad');
const[weather,setWeather]=useState(null);
const[error,SetError]=useState("");
const API_KEY="7715419587fc691bfb73d7b4cb5bf07e";

useEffect(()=>{fetchWeatherData()},[]);

const fetchWeatherData=async()=>{
    if(!city.trim()){
        return;
    }
    try{
        const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        if(!response.ok){
            SetError("City not found");
            setWeather(null);
            return;
        }
        const data=await response.json();
        setWeather(data);
        SetError("");
    }catch(err){
        SetError("Error fetching data");
        setWeather(null);
    }
    };

    return(
<div className="container">
    <h1>Weather-app </h1>
    <div className="search">
        <input type="text" value={city} onChange={(e)=>setCity(e.target.value)} 
        placeholder="Enter city name"/>
        <button onClick={fetchWeatherData}>Search</button>
    </div>
    {error && <p className="error">{error}</p>}
    {weather && ( <div className="weather-card">
        <h2>{weather.name},{weather.sys.country}</h2> 
        <p>{weather.main.temp}</p>
        <p>wind: {weather.wind.speed} m/s</p>
        <p> {weather.weather[0].description}</p>
        </div>
        )
        
        
        }
</div>
    );
}

export default WeatherApp;