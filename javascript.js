// Variables for THE DOM to manipulate.

const searchbar = document.getElementById("SEARCH-BAR");
const ipaddress = document.getElementById("IP-ADDRESS");
const submitbutton = document.getElementById("SUBMIT-BUTTON");


const ipaddressresult = document.getElementById("IPADDRESS-RESULT");
const locationresult = document.getElementById("LOCATION-RESULT");
const timezoneresult = document.getElementById("TIMEZONE-RESULT");
const ispresult = document.getElementById("ISP-RESULT");


// Leaflet

const map = L.map("map").setView([51.505, -0.09], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// Geolocation API

const API_KEY = "at_iDE5qUJSqatxurnMkhwlIhLtsbWuR";
const API_URL = "https://geo.ipify.org/api/v2/country,city";

