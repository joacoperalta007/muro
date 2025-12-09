"use client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function inicioPage() {
    const router = useRouter()
    const [username, setUsername] = useState("")
    const [alumnoId, setAlumnoId] = useState("")
    const [error, setError] = useState("")

    const irAMuro=()=>{
        if(username.length < 3){
            setError("Error, el nombre debe tener mas de 3 caracteres")
            return;
        }

        setError("")

        router.push(`/muro?username=${username}&alumnoId=${alumnoId}`)
    }


    return (
        <main>
            <h1>Bienvenido al inicio del muro de publicaciones</h1>

            <input style={{display:"block", marginTop:"10px", width:"300px"}}
                type="text"
                placeholder="ingrese su usuario que sea mayor a 3 caracteres"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            {error && <p>{error}</p> }

            <input style={{marginTop:"10px", width:"300px", textAlign:"center"}}
                type="text"
                placeholder="ingrese su ID"
                value={alumnoId}
                onChange={(e)=> setAlumnoId(e.target.value)}
            />

            <button onClick={irAMuro} style={{display:"block", marginTop:"10px"}}>Ir al muro</button>
        </main>
    )
}