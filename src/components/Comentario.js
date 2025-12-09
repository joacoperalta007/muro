export default function Comentario({ usuario, texto, categoria }) {
    return (
        <div>
            <p>usuario : {usuario}</p>
            <p>texto: {texto}</p>
            {categoria === "info" ? (
                <p>ℹ Información ℹ</p>
            ) : categoria === "pregunta" ? ( //lo que hice aca fue decir que si la categoria era info, mandaba el info, si era pregunta mandaba pregunta Y SI NO ERA UNA DE ESAS 2
                <p>⁉ Pregunta ⁉</p>         //mandaba respuesta, basicamente por descarte
            ) : categoria === "respuesta" ? (
                <p>✅ Respuesta ✅</p>
            ) : null}
        </div>
    )
}