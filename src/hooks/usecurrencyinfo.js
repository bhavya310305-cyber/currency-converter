import { useEffect, useState } from "react";

function useCurrencyInfo(currency){
    const [data, setData] = useState({})
    useEffect(() => {
        if(currency){
        fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`)
        .then((res) => res.json())
        .then((res) => setData(res.rates));
        } else{
            fetch(`https://api.exchangerate-api.com/v4/latest/`)
            .then((res) => res.json())
            .then((res) => setData(res));
        }
    }, [currency])
    return data
}
export default useCurrencyInfo;