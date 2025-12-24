import { useEffect } from "react";
import { Navigate, useLocation } from "react-router";

export default function HandleRouteNotFound(){
    //solution 1
    //return <h1 style={{color:'red'}}>404 Not found!</h1>

    //solution 2
    //return <Navigate to="/" />

    //solution 3,keep link that user tried to nvigate to
    const location = useLocation();

    useEffect(() => {
        console.log(`Route not found: ${location.pathname}`)
    }, [location])

    return <Navigate to="/" />
}