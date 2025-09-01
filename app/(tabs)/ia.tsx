import React, { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function IA() {
  const [pregunta, setPregunta] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [cargando, setCargando] = useState(false);

  const consultarIA = async () => {
    if (!pregunta.trim()) return;
    setCargando(true);
    try {
      const res = await fetch("http://192.168.1.14:3000/generar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: pregunta }),
      });
      const data = await res.json();
      setRespuesta(data.resultado || "No se pudo generar la respuesta");
    } catch (error) {
      console.error("Error IA:", error);
      setRespuesta("Error al conectar con IA");
    }
    setCargando(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.titulo}>🤖 Pregúntale a la IA</Text>

      <View style={styles.card}>
        <TextInput
          style={styles.input}
          placeholder="Generar un nombre aleatorio con la letra..."
          placeholderTextColor="#888"
          value={pregunta}
          onChangeText={setPregunta}
          multiline
        />

        <TouchableOpacity style={styles.btn} onPress={consultarIA}>
          <Text style={styles.btnText}>{cargando ? "Consultando..." : "Enviar"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultado}>
        {cargando && <ActivityIndicator size="large" color="#6a1b9a" />}
        {!cargando && (
          <Text style={styles.respuesta}>
            {respuesta || "Aquí aparecerá la respuesta de la IA"}
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2c003e", padding: 20 },
  titulo: { fontSize: 26, fontWeight: "bold", color: "#fff", marginBottom: 20, textAlign: "center" },
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 12, marginBottom: 20, elevation: 3 },
  input: { minHeight: 60, textAlignVertical: "top", padding: 10, borderRadius: 8, backgroundColor: "#f0f0f0", color: "#000", marginBottom: 15 },
  btn: { backgroundColor: "#6a1b9a", padding: 12, borderRadius: 8, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold" },
  resultado: { backgroundColor: "#fff", padding: 20, borderRadius: 12, minHeight: 150, justifyContent: "center", alignItems: "center" },
  respuesta: { color: "#6a1b9a", fontSize: 16, textAlign: "center" },
});
