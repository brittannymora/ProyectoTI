let abierto = false;

function toggleChat() {
    abierto = !abierto;
    document.getElementById("chatbot").style.display = abierto ? "flex" : "none";
}

function preguntaRapida(texto) {
    document.getElementById("textoChat").value = texto;
    enviarMensaje();
}

function enviarMensaje() {

    let input = document.getElementById("textoChat");
    let texto = input.value.trim();

    if (texto === "") return;

    agregarUsuario(texto);

    input.value = "";

    agregarBot("⌛ Escribiendo...");

    setTimeout(function () {

        let chat = document.getElementById("chatMensajes");

        chat.removeChild(chat.lastElementChild);

        responder(texto.toLowerCase());

    }, 800);

}

function agregarUsuario(texto) {

    let chat = document.getElementById("chatMensajes");

    chat.innerHTML += `
        <div class="mensaje usuario">
            ${texto}
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;

}

function agregarBot(texto) {

    let chat = document.getElementById("chatMensajes");

    chat.innerHTML += `
        <div class="mensaje bot">
            ${texto}
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;

}
function responder(texto){

let respuestas=[];

if(texto.includes("hola") || texto.includes("buenas")){
respuestas.push("👋 ¡Hola! Soy Neo IA, el asistente virtual de NeuSolv.");
}

if(texto.includes("producto")){
respuestas.push("🧼 NeuSolv ofrece jabón lavaplatos neutro en presentaciones de 250 g, 500 g y 1000 g.");
}

if(texto.includes("precio")){
respuestas.push("💲 Precios:<br>250 g → ₡550<br>500 g → ₡900<br>1000 g → ₡1750");
}

if(texto.includes("beneficio")){
respuestas.push("🌿 Nuestro jabón elimina la grasa, protege la piel y utiliza ingredientes menos agresivos.");
}

if(texto.includes("ingrediente")){
respuestas.push("🧪 Ingredientes: jabón neutro, bicarbonato de sodio, aceite de coco, maicena, agua y vinagre blanco.");
}

if(texto.includes("mision")){
respuestas.push("🎯 Nuestra misión es fabricar jabón lavaplatos neutro de alta calidad cuidando la piel y el medio ambiente.");
}

if(texto.includes("vision")){
respuestas.push("👁️ Nuestra visión es ser una empresa reconocida por sus productos ecológicos e innovadores.");
}

if(texto.includes("publico")){
respuestas.push("👨‍👩‍👧 Nuestro público objetivo son familias, estudiantes, pequeños negocios y personas con piel sensible.");
}

if(texto.includes("empresa")){
respuestas.push("🏢 NeuSolv es un emprendimiento dedicado a fabricar jabón lavaplatos neutro.");
}

if(texto.includes("contacto")){
respuestas.push("📞 Puedes encontrarnos en la pestaña Contacto de nuestro sitio web.");
}

if(texto.includes("ecologico") || texto.includes("ambiente")){
respuestas.push("♻️ NeuSolv utiliza ingredientes menos agresivos y busca reducir el impacto ambiental.");
}

if(texto.includes("piel") || texto.includes("alergia")){
respuestas.push("🧴 Nuestro producto ayuda a cuidar la piel gracias a su fórmula suave.");
}

if(texto.includes("gracias")){
respuestas.push("😊 ¡Con gusto! Estoy para ayudarte.");
}

if(respuestas.length==0){

respuestas.push("Lo siento, no entendí tu pregunta. Puedes preguntarme sobre productos, precios, beneficios, ingredientes, misión, visión, público objetivo o contacto.");

}

agregarBot(respuestas.join("<br><br>"));

}

function iniciarSesion(){

    const usuario="admin";
    const contraseña="12345678";

    let u=document.getElementById("usuario").value.trim();
    let c=document.getElementById("contrasena").value;

    if(u!==usuario || c!==contraseña){

        alert("Usuario o contraseña incorrectos.");
        return;

    }

    let respuesta=prompt("Autenticación de dos pasos\n\n¿Cuál es su color favorito?");

    if(respuesta===null){
        return;
    }

    if(respuesta.trim().toLowerCase()!=="rojo"){

        alert("Respuesta incorrecta.");
        return;

    }

    alert("Bienvenido administrador.");

    document.getElementById("login").style.display="none";
    document.getElementById("contenidoClientes").style.display="block";

}