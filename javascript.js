// Variables for THE DOM to manipulate.

const searchbar = document.getElementById("SEARCH-BAR");
const ipaddress = document.getElementById("IP-ADDRESS");
const submitbutton = document.getElementById("SUBMIT-BUTTON");
const errorMessage = document.getElementById("ERROR-MESSAGE");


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

// Takes the API response and updates the page: fills in the IP, location,
// timezone and ISP cards, then moves the map to the returned coordinates
// and drops a marker there.

let marker = null; // holds the single map pin

function render(data) {
    const { ip, location, isp } = data;

    ipaddressresult.textContent = ip;
    locationresult.textContent = [location.city, location.region, location.postalCode]
        .filter(Boolean)
        .join(", ");
    timezoneresult.textContent = `UTC ${location.timezone}`;
    ispresult.textContent = isp;

    const coords = [location.lat, location.lng];
    map.setView(coords, 13);
    if (marker) {
        marker.setLatLng(coords); // move the existing pin
    } else {
        marker = L.marker(coords).addTo(map); // first time: create it
    }
}

// Fetches location data for an IP address (or the user's own IP if none is given) and logs it.

async function lookup(query = "") {
    errorMessage.textContent = ""; // clear any old error

    const params = new URLSearchParams({ apiKey: API_KEY });
    if (query) {
        const looksLikeIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(query) || query.includes(":");
        params.set(looksLikeIp ? "ipAddress" : "domain", query);
    }

    try {
        const res = await fetch(`${API_URL}?${params}`);
        if (!res.ok) throw new Error(`Request failed (${res.status})`); // fetch doesn't throw on 4xx/5xx
        const data = await res.json();
        render(data);
    } catch (err) {
        errorMessage.textContent = "Couldn't find that address. Check it and try again.";
        console.error(err);
    }
}
lookup();

// Handle searches: look up whatever the user typed
searchbar.addEventListener("submit", (event) => {
    event.preventDefault(); // stop the browser from reloading the page
    const query = ipaddress.value.trim();
    if (!query) return; // ignore an empty search
    lookup(query);
});