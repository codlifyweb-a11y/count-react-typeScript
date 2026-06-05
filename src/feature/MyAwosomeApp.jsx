import React from "react";

const MyAwosomeApp = () => {
    const firtsName = 'Adrian';
    const lastName = 'Hernandez';
    const palabras = ['lastName', 'firstName', 'red', 'one']
    const isActive = true;
    const adress = {Pais: "México", Estado:"Hidalgo"}
    return(
        <>
            <h1 className="text-green-400">{firtsName}</h1>
            <h2>{lastName}</h2>
            <p>{palabras.join(", ")}</p>
            <p>{isActive ? "Activo" : "Inactivo"}</p>
            {isActive ? <p className="text-green-600">Activo</p> : <p className="text-red-600">Inactivo</p> }
            <p className="text-gray-700 font-bold">{JSON.stringify(adress)}</p>
            
        </>
    )
} 

export default MyAwosomeApp