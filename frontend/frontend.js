const getDestinations = async () => {

    const response = await fetch("http://localhost:8000/api")

    const data = await response.json()

    console.log("GET DATA:", data)

}



const createDestination = async () => {

    const response = await fetch("http://localhost:8000/api", {

        method: "POST",

        body: JSON.stringify({
            name: "Hikkaduwa",
            location: "Galle",
            country: "Sri Lanka",
            continent: "Asia",
            is_open_to_public: true
        }),

        headers: {
            "Content-Type": "application/json"
        }

    })

    const data = await response.json()

    console.log("POST RESPONSE:", data)

}



getDestinations()

createDestination()