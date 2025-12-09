// server.js - Servidor Simulado para "Muro de Comentarios"
const httpServer = require("http").createServer();
const io = new require("socket.io")(httpServer, { cors: { origin: "*" } });

console.log("Servidor SIMULADO de Muro iniciado en puerto 4000...");

let cantidadComentarios = 0;

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);

  // 1. Evento: Unirse al muro
  socket.on("join_muro", (data) => {
    console.log(`Usuario quiere unirse a la sala: ${data.alumnoId}`);
    // Respondemos con datos iniciales vacíos o de prueba
    socket.emit("joined_OK_muro", []); 
  });

  // 2. Evento: Publicar un comentario
  socket.on("publicar_comentario", (data) => {
    console.log("Nuevo comentario recibido:", data);
    cantidadComentarios++;

    // Preparamos el objeto tal cual lo pide el examen (Página 4)
    const objetoComentario = {
      id: Date.now(),
      usuario: data.usuario,
      texto: data.texto,
      categoria: data.categoria, // "Info", "Pregunta" o "Respuesta"
      cantidadComentarios: cantidadComentarios,
      timestamp: new Date().toISOString()
    };

    // Reenviamos a todos
    io.emit("nuevo_comentario", objetoComentario);

    // Simulación de "Muro Lleno" (al llegar a 6 comentarios)
    if (cantidadComentarios >= 6) {
      console.log("¡Muro lleno! Reiniciando...");
      io.emit("muro_lleno", { mensaje: "El muro se ha completado." });
      cantidadComentarios = 0;
    }
  });
});

httpServer.listen(4000, () => console.log("Listo en http://localhost:4000"));