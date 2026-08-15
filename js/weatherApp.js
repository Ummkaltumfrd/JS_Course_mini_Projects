 import {weather} from '../data/weatherData.js';

 function show(){
   document.querySelector('.container').innerHTML = `
        <div class="search">
          <input type="text" placeholder="enter city name" spellcheck="false" class="js-city-input" onkeydown="handleKeyDown(event)">
          <button class="searchy"><img src="../img/search1.webp" alt="search" width="10"></button> 
        </div>`;
       document.querySelector('.js-city-input').addEventListener('keydown', handleKeyDown);
 }

 show();
 
 function handleKeyDown(event){
  if(event.key==='Enter'){
     const cityName = document.querySelector('.js-city-input').value.trim();
      Search(cityName);
  }
 }

 const buttonSearch = document.querySelector('.searchy');

buttonSearch.addEventListener('click', () => {
  const cityName = document.querySelector('.js-city-input').value.trim();
  Search(cityName);
  
});

function Search(cityName){
  let found = false;

  weather.forEach((weatherItem) => {
    if(weatherItem.cityName.toLowerCase() === cityName.toLowerCase()){
      found = true;

      document.querySelector('.container').innerHTML = `
        <div class="search">
          <input type="text" placeholder="enter city name" spellcheck="false" class="js-city-input">
          <button class="searchy"><img src="../img/search1.webp" alt="search" width="10"></button> 
        </div>
        <div class="weather">
          <div class="image js-img">
          <img src= ${weatherItem.img} width=80>
            <h1 class="degree js-degree">${weatherItem.degree}°c</h1>
            <h2 class="country js-country">${weatherItem.cityName}</h2>
          </div>
        </div>
        <div class="details">
          <div class="col">
            <img src="../img/humidity.svg" width="60">
            <p class="humidity js-humidity">${weatherItem.humidity}%</p>
            <p>Humidity</p>
          </div>
          <div class="col">
            <img src="../img/wind.svg" width="65">
            <p class="wind js-wind">${weatherItem.wind} km/h</p>
            <p>Wind Speed</p>
          </div>
        </div>
      `;

          document.querySelector('.js-city-input').addEventListener('keydown', handleKeyDown);

    
      document.querySelector('.searchy').addEventListener('click', () => {
        const cityName = document.querySelector('.js-city-input').value.trim();
        Search(cityName);
      });
    }
  });

  if(!found){
    document.querySelector('.container').innerHTML = `
      <div class="search">
        <input type="text" placeholder="enter city name" spellcheck="false" class="js-city-input">
        <button class="searchy"><img src="../img/search1.webp" alt="search" width="10"></button> 
      </div>
      <p class="error">Invalid city name</p>
    `;

         document.querySelector('.js-city-input').addEventListener('keydown', handleKeyDown);

         
    document.querySelector('.searchy').addEventListener('click', () => {
      const cityName = document.querySelector('.js-city-input').value.trim();
      Search(cityName);
    });
  }
} 