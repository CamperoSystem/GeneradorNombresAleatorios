🎲 Generador de Nombres Aleatorios

Aplicación móvil desarrollada en React Native (Expo) que permite generar nombres aleatorios, guardarlos como favoritos y obtener descripciones automáticas usando inteligencia artificial.

🚀 Tecnologías utilizadas
Frontend: React Native (Expo)

Base de datos: SQLite (almacenamiento local de nombres y favoritos)

Backend: Node.js + Express

Inteligencia Artificial: Google Generative AI

API externa: RandomUser API para generación de nombres online

📱 Pantallas de la App

1️⃣ Inicio

Filtros por Género, Origen y Estilo

Botón Generar (Offline): nombres desde SQLite

Botón Generar (Online): nombres desde la API de RandomUser

Descripción generada automáticamente con IA

Guardar nombres favoritos

2️⃣ Favoritos

Lista de nombres guardados

Eliminar favoritos

Actualizar lista de favoritos

3️⃣ IA

Consulta directa a la IA

Permite preguntar o generar nombres de manera rápida


🖼 Capturas de pantalla

Inicio: filtros y generación de nombres


Pantalla de Favoritos


Pantalla de IA


⚙️ Instalación y ejecución

🔹 Backend (Servidor Express + Node.js)

Crear carpeta backend en el proyecto:

mkdir backend

cd backend


Crear index.js con el siguiente contenido:

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// ⚡ Tu API Key (para pruebas locales puedes ponerla aquí directo)
const genAI = new GoogleGenerativeAI("TU_API_KEY");

app.get("/", (req, res) => {
  res.send("Servidor funcionando ✅");
});

app.post("/generar", async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "Debe enviar un prompt" });

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);

    res.json({ resultado: result.response.text() });
  } catch (error) {
    console.error("Error Generative AI:", error);
    res.status(500).json({ error: "Error al generar texto" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


##Instalar dependencias:


npm init -y

npm install express cors body-parser @google/generative-ai


Ejecutar servidor:

node index.js

🔹 Frontend (App React Native)

Clonar el repositorio:

git clone https://github.com/CamperoSystem/GeneradorNombresAleatorios.git

cd GeneradorNombresAleatorios


Instalar dependencias:

npm install


Ejecutar app con Expo:

npm start


Abrir en emulador o dispositivo móvil.

🎯 Uso de la App

Abrir la app en tu dispositivo/emulador.

Filtrar nombres en la pantalla Inicio.

Generar nombres en modo Offline o Online.

Consultar descripciones generadas por IA.

Guardar nombres favoritos.

Preguntar directamente a la IA en la pantalla IA.

🤝 Contribuciones

Haz un fork

Crea una rama para tu feature: git checkout -b feature/nueva-caracteristica

Haz commit: git commit -m "Añadir nueva característica"

Haz push y abre un Pull Request

📄 Licencia

MIT License - consulta LICENSE para más información.
