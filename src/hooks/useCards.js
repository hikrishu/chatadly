import { useState, useEffect } from "react"


export const useCards = ()=> {

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(()=> {
            const timer = setTimeout(() => {

                const shouldFail = false
                if(shouldFail){
                    setError(true)
                }
                setLoading(false)
                }, 800)
    
            return ()=>clearTimeout(timer)
    
        }, [])


    return {loading, error}
}