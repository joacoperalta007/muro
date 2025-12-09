"use client"

import { useState } from "react"


export default function FormularioComentario({onChangeTexto, onChangeCategoria, onClickPublicar}) {
    const [contador, setContador] = useState("")

    return (
        <div>
            <h2>Publicar un comentario</h2>
            <div style={{display:"flex", marginBottom:"10px"}}>


                <input
                    type="text"
                    placeholder="ingrese su comentario"
                    onChange={onChangeTexto}
                />



                 <p style={{ display: "flex", color: contador > 200 ? "red" : "white"}}>{contador}/200</p>

            </div>

            <div>


                <select onChange={onChangeCategoria}>
                    <option value="">Seleccione su categoria</option>
                    <option value="info">Info</option>
                    <option value="pregunta">Pregunta</option>
                    <option value="respuesta">Respuesta</option>
                </select>

                <button onClick={onClickPublicar}>Publicar comentario</button>

            </div>
        </div>
    )
}