import { Picker } from "@react-native-picker/picker";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
  getNombres,
  initDB,
  insertFavorito,
  NombreItem
} from "../../database/db";

const generarDescripcionIA = async (nombre: string) => {
  try {
    const response = await fetch("http://192.168.1.14:3000/generar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: `Genera una descripción corta y creativa para el nombre: ${nombre}` }),
    });
    const data = await response.json();
    return data.resultado || "No se pudo generar la descripción";
  } catch (error) {
    console.error("Error IA:", error);
    return "Error al generar descripción con Gemini.";
  }
};

export default function Index() {
  const [genero, setGenero] = useState("Masculino");
  const [origen, setOrigen] = useState("Español");
  const [estilo, setEstilo] = useState("Moderno");

  const [nombre, setNombre] = useState<string>("");
  const [nombreSeleccionado, setNombreSeleccionado] = useState<NombreItem | null>(null);
  const [origenNombre, setOrigenNombre] = useState<string>("");
  const [descripcionNombre, setDescripcionNombre] = useState<string>("");

  useEffect(() => {
    (async () => {
      await initDB();
    })();
  }, []);

  const generarNombreLocal = async () => {
    const data = await getNombres();
    const filtrados = data.filter(n => n.genero === genero && n.origen === origen && n.estilo === estilo);
    if (!filtrados.length) {
      setNombre("No hay nombres con esos filtros");
      setNombreSeleccionado(null);
      setOrigenNombre("");
      setDescripcionNombre("");
      return;
    }
    const elegido = filtrados[Math.floor(Math.random() * filtrados.length)];
    setNombre(elegido.nombre);
    setNombreSeleccionado(elegido);
    setOrigenNombre("BD Local");
    setDescripcionNombre("Generando descripción...");
    const desc = await generarDescripcionIA(elegido.nombre);
    setDescripcionNombre(desc);
  };

  const generarNombreAPI = async () => {
    try {
      const res = await fetch("https://randomuser.me/api/?nat=es");
      const json = await res.json();
      const apiNombre = `${json.results[0].name.first} ${json.results[0].name.last}`;
      const nombreAPIItem: NombreItem = {
        id: Date.now(),
        nombre: apiNombre,
        genero: json.results[0].gender === "male" ? "Masculino" : "Femenino",
        origen: "Desconocido",
        estilo: "Desconocido",
      };
      setNombre(apiNombre);
      setNombreSeleccionado(nombreAPIItem);
      setOrigenNombre("API");
      setDescripcionNombre("Generando descripción...");
      const desc = await generarDescripcionIA(apiNombre);
      setDescripcionNombre(desc);
    } catch (error) {
      console.error("Error Nombre API:", error);
      setNombre("Error con la API");
      setNombreSeleccionado(null);
      setOrigenNombre("");
      setDescripcionNombre("");
    }
  };

  const guardarFavorito = async () => {
    if (!nombreSeleccionado) return;
    await insertFavorito(nombreSeleccionado);
    alert("Guardado en favoritos ⭐");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.titulo}>✨ Generador de Nombres ✨</Text>

      {/* Tarjeta de filtros */}
      <View style={styles.card}>
        <Text style={styles.subtitulo}>Género</Text>
        <Picker selectedValue={genero} onValueChange={setGenero} style={styles.picker}>
          <Picker.Item label="Masculino" value="Masculino" />
          <Picker.Item label="Femenino" value="Femenino" />
        </Picker>

        <Text style={styles.subtitulo}>Origen</Text>
        <Picker selectedValue={origen} onValueChange={setOrigen} style={styles.picker}>
          <Picker.Item label="Español" value="Español" />
          <Picker.Item label="Inglés" value="Inglés" />
          <Picker.Item label="Italiano" value="Italiano" />
          <Picker.Item label="Japonés" value="Japonés" />
          <Picker.Item label="Árabe" value="Árabe" />
          <Picker.Item label="Francés" value="Francés" />
        </Picker>

        <Text style={styles.subtitulo}>Estilo</Text>
        <Picker selectedValue={estilo} onValueChange={setEstilo} style={styles.picker}>
          <Picker.Item label="Clásico" value="Clásico" />
          <Picker.Item label="Moderno" value="Moderno" />
          <Picker.Item label="Exótico" value="Exótico" />
          <Picker.Item label="Fantasia" value="Fantasia" />
          <Picker.Item label="Romántico" value="Romántico" />
          <Picker.Item label="Elegante" value="Elegante" />
          <Picker.Item label="Tradicional" value="Tradicional" />
          <Picker.Item label="Contemporáneo" value="Contemporáneo" />
        </Picker>
      </View>

      {/* Botones */}
      <View style={styles.buttons}>
        <TouchableOpacity style={styles.btn} onPress={generarNombreLocal}>
          <Text style={styles.btnText}>📂 Generar en modo offline</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: "#8e44ad" }]} onPress={generarNombreAPI}>
          <Text style={styles.btnText}>🌐 Generar en modo online</Text>
        </TouchableOpacity>
      </View>

      {/* Resultado */}
      {nombre ? (
        <View style={styles.resultado}>
          <Text style={styles.nombre}>{nombre}</Text>
          {origenNombre ? <Text style={styles.origen}>Origen: {origenNombre}</Text> : null}
          {descripcionNombre ? <Text style={styles.descripcion}>{descripcionNombre}</Text> : null}

          <TouchableOpacity onPress={guardarFavorito} style={styles.guardarBtn}>
            <Text style={{ color: "#fff", fontSize: 16 }}>⭐ Guardar en Favoritos</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.placeholder}>Genera un nombre para verlo aquí 👆</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2c003e", padding: 20 },
  titulo: { fontSize: 26, fontWeight: "bold", color: "#fff", marginBottom: 20, textAlign: "center" },
  subtitulo: { fontSize: 16, color: "#333", marginTop: 10, marginBottom: 5 },
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 12, marginBottom: 20, elevation: 3 },
  picker: { backgroundColor: "#f0f0f0", borderRadius: 8, marginBottom: 10 },
  buttons: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  btn: { flex: 1, backgroundColor: "#6a1b9a", padding: 12, borderRadius: 8, marginHorizontal: 5, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold" },
  resultado: { backgroundColor: "#fff", padding: 20, borderRadius: 12, alignItems: "center" },
  nombre: { fontSize: 28, fontWeight: "bold", color: "#6a1b9a", marginBottom: 10 },
  origen: { color: "#555", fontSize: 14, marginBottom: 5 },
  descripcion: { color: "#666", fontSize: 16, textAlign: "center", marginBottom: 15 },
  guardarBtn: { backgroundColor: "green", padding: 12, borderRadius: 8, alignItems: "center", width: "100%" },
  placeholder: { color: "#ccc", fontSize: 16, textAlign: "center", marginTop: 30 },
});
