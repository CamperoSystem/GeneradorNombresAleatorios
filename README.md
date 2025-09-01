# 🎲 **Generador de Nombres Aleatorios**

Aplicación móvil desarrollada en **React Native (Expo)** que permite **generar nombres aleatorios**, guardarlos como favoritos y obtener **descripciones automáticas usando inteligencia artificial**.

---

## 🚀 **Tecnologías utilizadas**

- **Frontend:** React Native (Expo)  
- **Base de datos:** SQLite (almacenamiento local de nombres y favoritos)  
- **Backend:** Node.js + Express  
- **Inteligencia Artificial:** Google Generative AI  
- **API externa:** RandomUser API (generación de nombres online)  

---

## 📱 **Pantallas de la App**

### 1️⃣ Inicio
- Filtros por Género, Origen y Estilo  
- Botón **Generar (Offline):** nombres desde SQLite  
- Botón **Generar (Online):** nombres desde la API de RandomUser  
- Descripción generada automáticamente con IA  
- Guardar nombres favoritos  

### 2️⃣ Favoritos
- Lista de nombres guardados  
- Eliminar favoritos  
- Actualizar lista de favoritos  

### 3️⃣ IA
- Consulta directa a la IA  
- Permite preguntar o generar nombres de manera rápida  

---

## 🖼 **Capturas de pantalla**

### 📌 Pantalla de Inicio
- Filtros y generación de nombres  
- **Modo offline**  
  <img width="247" height="541" alt="image" src="https://github.com/user-attachments/assets/29778f56-57cb-46f8-91ce-f3ef21d72f20" />  

- **Modo online**  
  <img width="248" height="545" alt="image" src="https://github.com/user-attachments/assets/141b8c56-728c-468f-abfb-945bfc1b3636" />  

- **Descripción del nombre generado con IA**  
  <img width="248" height="551" alt="image" src="https://github.com/user-attachments/assets/005f7192-7b6d-4d95-af4d-f70432e31e0c" />  

---

### ⭐ Pantalla de Favoritos
- Guardado de nombre en favoritos  
  <img width="245" height="547" alt="image" src="https://github.com/user-attachments/assets/b11826b8-4a16-446b-b2a8-6a9c872c016b" />  

- Lista de favoritos  
  <img width="251" height="548" alt="image" src="https://github.com/user-attachments/assets/9e44db92-5376-409d-bfab-706a508ad905" />  

---

### 🤖 Pantalla de IA
- Generación de descripciones con inteligencia artificial  
  <img width="245" height="547" alt="image" src="https://github.com/user-attachments/assets/1f9325bf-daaf-48ec-a300-5e80d2a83278" />  


---

## ⚙️ **Instalación y ejecución**

### 🔹 Backend (Servidor Express + Node.js)


# Crear carpeta backend
```bash
mkdir backend
cd backend
```


# Inicializar proyecto
```bash
npm init -y
```
# Instalar dependencias
```bash
npm install express cors body-parser @google/generative-ai
```
Crear archivo index.js con el siguiente contenido:
```bash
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
```

Ejecutar servidor:

```bash
node index.js
```
🔹 Frontend (App React Native)

# Clonar el repositorio
```bash
git clone https://github.com/CamperoSystem/GeneradorNombresAleatorios.git
cd GeneradorNombresAleatorios
```

# Instalar dependencias
```bash
npm install
```
# Ejecutar app con Expo
```bash
npx expo start -c
```
Abrir en emulador o dispositivo móvil escanea el qr de la app expo go.

🎯 Uso de la App
Abrir la app en tu dispositivo/emulador

Filtrar nombres en la pantalla Inicio

Generar nombres en modo Offline o Online

Consultar descripciones generadas por IA

Guardar nombres favoritos

Preguntar directamente a la IA en la pantalla IA

🎥 Videos explicativos en TikTok

<img width="250" height="545" alt="image" src="https://github.com/user-attachments/assets/fe7cce7e-2ddd-4935-9935-11d9bbe3cb7a" />


📹 Parte 1

https://vm.tiktok.com/ZMA6SojAW/

📹 Parte 2

https://vm.tiktok.com/ZMA6ALbxM/

📹 Parte 3

https://vm.tiktok.com/ZMA6A8hQR/

🤝 Contribuciones
Haz un fork

Crea una rama para tu feature:

```bash
git checkout -b feature/nueva-caracteristica
```
Haz commit:

```bash
git commit -m "Añadir nueva característica"
```
Haz push y abre un Pull Request

📄 Licencia
MIT License - consulta LICENSE para más información.

👤 Autor
📌 LinkedIn - Antoni Campero

https://www.linkedin.com/in/antoni-campero-b85abb371?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app 


