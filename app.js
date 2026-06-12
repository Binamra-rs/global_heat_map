const map = L.map('map').setView([20, 0], 2)

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:10, attribution: '&copy, <a href="https://www.openstreetmap.org/copyright>OpentreetMap</a>'
}).addTo(map)

const cities = [
    {name:"Kathmandu", lat:27.700769, long:85.300140},
    {name:"Tokyo", lat:35.6762, long:139.6503 },
    {name:"New York City", lat:40.7128, long:74.0060 },
    {name:"London", lat:51.5074, long:0.1278 },
    {name:"Paris", lat:48.8566, long:2.3522 },
    {name:"Sydney", lat:33.8688, long:151.2093 },
    {name:"Dubai", lat:25.2048, long:55.2708 },
    {name:"Rome", lat:41.9028, long:12.4964 },
    {name:"Rio de Janeiro", lat:22.9068, long:43.1729 },
    {name:"Cape Town", lat:33.9249, long:18.4241 },
    {name: "Cairo", lat: 30.0444, long: 31.2357},
    {name: "Jakarta", lat: -6.1750, long: 106.8275},
    
]

const loadWeatherData = async()=>{
    const heatPoints = []
    const status = document.querySelector("#status")

    try{
        const lats = cities.map(city => city.lat).join(',')
        const longs = cities.map(city => city.long).join(',')
        const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${longs}&current_weather=true`

        const response = await fetch(apiUrl)
        const data = await response.json()

        const results = Array.isArray(data) ? data : [data]

        results.forEach((result, index)=>{
            const temp = result.current_weather.temperature
            const targetCity = cities[index]

            // Assume the boundary values -20 (Cold) and 45 (Hot)
            let intensity = (temp+20)/65 
            intensity = Math.max(0, Math.min(1, intensity))

            heatPoints.push([targetCity.lat, targetCity.long, intensity])

            L.circleMarker([targetCity.lat, targetCity.long], {
                radius:20,
                fillColor: 'transparent',
                color: 'transparent'
            })
            .addTo(map)
            .bindPopup(`<b>${targetCity.name}</b><br>Temperature:${temp} C`)
        })

        L.heatLayer(heatPoints, {
            radius:80,
            blur:20,
            maxZoom:3,
            gradient:{
                0.2: 'blue',
                0.4: 'cyan',
                0.6: 'yellow',
                0.8: 'orange',
                1.0: 'red'
            }
        }).addTo(map)

        status.innerHTML = "Data Loaded"
        status.style.color = 'green'
    }
    catch(error){
        console.log(error)
        status.innerHTML = "Error loading temperature data"
        status.style.color = 'red'
    }
}

loadWeatherData()