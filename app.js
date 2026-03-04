const request = require("request")
const yargs = require("yargs")

yargs.command({
    command: "country",
    describe: "weather and geocoding api",
    builder: {
        country: {
            demandOption: true,
            type: "string"
        }
    },
    handler: (x) => {
        const APIKEYWEATHER = "###################"
        const APIKEYGEOCODE = "###################"
        const urlWeather = `http://api.weatherapi.com/v1/current.json?key=${APIKEYWEATHER}&q=${x.country}&aqi=no`
        const urlGeocode = `https://geocode.maps.co/search?country=${x.country}&api_key=${APIKEYGEOCODE}`

        let temperature = ""
        let longitude = ""
        let latitude = ""

        request({url: urlWeather}, (error, response) => {
            if(error){
                console.log("URL does not exist")
                return
            }

            const responseParsed = JSON.parse(response.body)
            
            if(responseParsed.error){
                console.log(responseParsed.error.message)
                return
            }
            
            temperature = responseParsed.current.temp_c

            request({url: urlGeocode}, (error, response) => {
                if(error){
                    console.log("URL does not exist")
                    return
                }

                const responseParsed = JSON.parse(response.body)
                
                if(responseParsed.error){
                    console.log(responseParsed.error.message)
                    return
                }
                
                latitude = responseParsed[0].lat
                longitude = responseParsed[0].lon

                if(temperature && latitude && longitude){
                    console.log("Country: " + x.country + "\nTemperature: " + temperature + "\nLatitude: " + latitude + "\nLongitude: " + longitude)
                }
                else{
                    console.log("error fetching data, please try again")
                }
            })
        })

        
    }
})

yargs.parse()