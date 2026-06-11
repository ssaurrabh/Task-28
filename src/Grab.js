import { useEffect } from "react"
import { useState } from "react"


function Grab(url) {

    let [data, setData] = useState(null)
    let [load, setLoad] = useState(true)
    let [err, setErr] = useState(null)

    useEffect(()=>{

        setLoad(true)
        setErr(null)
        fetch(url)
        .then((res)=>{
            return res.json()

        })
        .then((arrdata)=>{
            setData(arrdata)
            setLoad(false)
        })
        .catch((err)=>{
            setErr(err.message)
            setLoad(false)
        })
    },[url])

  return {data, load, err}
}

export default Grab
