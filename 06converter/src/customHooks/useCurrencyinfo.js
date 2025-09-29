import { useState, useEffect } from "react"

function useCurrencyinfo(currency){

    const [data, setData] = useState({})

    useEffect( () => {
        fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
        .then( (response) => response.json())
        .then( (response) => response[currency]) // square bracket se hum oject ko accses kart sakte ya dot se
    }, [currency])

    return data;
    
}

export default useCurrencyinfo;