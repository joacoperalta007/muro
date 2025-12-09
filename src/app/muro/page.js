"use client"


import { useSocket } from "@/hooks/useSocket"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"


import FormularioComentario from "@/components/FormularioComentario"
import Comentario from "@/components/Comentario"


export default function muroPage() {
    //seccion params (lee la url)
    const searchParams = useSearchParams()
    const username = searchParams.get("username")
    const alumnoId = searchParams.get("alumnoId")

    //conexion al socket
    const { socket, isConnected } = useSocket("http://localhost:4000") //ESTE USO EN PARTICULAR.
    //PASO 2: RENOMBRAMOS isConnected A estaConectado PARA QUE SEA MAS FACIL DE COMPRENDER.
    const estaConectado = isConnected


    //seccion estados
    const [comentarios, setComentarios] = useState([]) //array porque recibo varios comentarios, osea recibo muchos objetos diferentes
    const [unido, setUnido] = useState(false)
    const [limiteMuro, setLimiteMuro] = useState(false) //lo que me va a indicar que el muro se lleno

    //estados para nuevos comentarios
    const [textoNuevo, setTextoNuevo] = useState("")
    const [categoriaNueva, setCategoriaNueva] = useState("")



    //funcion para unirse a la sala
    const unirseASala = () => {
        if (socket && alumnoId) {
            socket.emit("join_muro", { alumnoId })
            console.log("enviando peticion para unirse a la sala: ", { alumnoId })
        } else {
            alert("Error no se puede unir a la sala, revisar conexion o alumnoId")
        }
    }

    //logica del socket mediante useEffect
    useEffect(() => {
        if (!socket) return; //si el socket esta desconectado se sale de la funcion.


        //confirmacion de la union con el servidor.

        socket.on("joined_OK_muro", (datosInicial) => {
            console.log("Comentarios recibidos: ", datosInicial)
            setComentarios(datosInicial)
            setUnido(true)
            setLimiteMuro(false)
        })

        //escuchar nuevos comentarios en tiempo real
        socket.on("nuevo_comentario", (nuevoComentario) => {
            console.log("nuevo comentario: ", nuevoComentario)
            setComentarios(nuevoComentario)//aca lo que hago es ordenar los datos que llegan de manera que se apilen sin eliminar los anteriores.

        })


        //vamos a escuchar el evento de finalizacion, el limite de comentarios.
        socket.on("muro_lleno", (data) => {
            console.log("se llego al limite", data)
            alert("llegaste al limite de comentarios")
            setLimiteMuro(true)
            setUnido(false)
        })


        //apago todos los sockets
        return () => {
            socket.off("joined_OK_muro")
            socket.off("nuevo_comentario")
            socket.off("muro_lleno")
        }


    }, [socket])

    //funcion para publicar comentarios
    const publicarComentario=()=>{
        //1. PAGINA 5, punto 3 del pdf: 
        if(!categoriaNueva){
            alert("por favor selecciona una categoria")
            return;
        }

        //if para los caracteres
        if(textoNuevo.length < 10 || textoNuevo.length > 200){
            alert("el texto debe ser mayor a 10 caracteres y menor a 200")
            return;
        }

        //enviar al servidor si todo es valido
        const datosDeEnvio = {
            usuario : username,
            texto : textoNuevo,
            categoria : categoriaNueva
        }

        //ahora cuando ya se cumplio todo enviamos la info con el socket
        socket.emit("publicar_comentario", datosDeEnvio)

        //limpiar formulario.
        setCategoriaNueva("")
        setTextoNuevo("")
    }




    return (
        <main>
            <h2>Bienvenido {username}, su Id es {alumnoId}</h2>
            <h2>sala de Comentarios</h2>

            {/*USAMOS RENDERIZADO CONDICIONAL (TERNARIO) PARA MOSTRAR EL ESTADO DEL SOCKET*/}
            <p>Estado del socket: {estaConectado ? "CONECTADO ✅" : "DESCONECTADO ❌"}</p>  {/*ESTE RENDERIZADO CONDICIONAL FUNCIONA COMO UN IF Y UN ELSE*/}

            {/*MOSTRAMOS EL BOTON SOLO SI UNIDO A SALA ES FALSO*/}

            {alumnoId && !limiteMuro && (
                <button style={{ paddingBottom: "" }} onClick={unirseASala}
                    //DESHABILITA EL BOTON SI NO ESTAMOS CONECTADOS O NO HAY ID.
                    disabled={!estaConectado || !alumnoId} //EL || SIGNIFICA O
                >

                    Unirse a sala

                </button>
            )}


            {limiteMuro && (

                <div>
                    <h3>el muro se ha completado</h3>
                    <button style={{ paddingBottom: "" }} onClick={unirseASala}
                        //DESHABILITA EL BOTON SI NO ESTAMOS CONECTADOS O NO HAY ID.
                        disabled={!estaConectado || !alumnoId} //EL || SIGNIFICA O
                    >

                        Unirse a sala

                    </button>

                </div>
            )}


            {unido && !limiteMuro && (
                <FormularioComentario 
                    texto={textoNuevo}
                    categoria={categoriaNueva}
                    onChangeTexto={(e) => setTextoNuevo(e.target.value)}
                    onChangeCategoria={(e) => setCategoriaNueva(e.target.value)}


                    onClickPublicar={publicarComentario}
                />
            )}

            {unido && (
                <Comentario 
                    usuario={comentarios.usuario}
                    texto={comentarios.texto}
                    categoria={comentarios.categoria}
                
                />
            )}


        </main>
    )
}