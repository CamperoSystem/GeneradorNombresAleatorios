import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { deleteFavorito, getFavoritos, NombreItem } from "../../database/db";

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState<NombreItem[]>([]);

  const cargarFavoritos = async () => {
    setFavoritos(await getFavoritos());
  };

  useEffect(() => {
    cargarFavoritos();
  }, []);

  const eliminar = async (id: number) => {
    await deleteFavorito(id);
    cargarFavoritos();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>⭐ Favoritos</Text>

      {/* Botón actualizar */}
      <TouchableOpacity style={styles.actualizarBtn} onPress={cargarFavoritos}>
        <Text style={styles.btnText}>🔄 Actualizar</Text>
      </TouchableOpacity>

      <FlatList
        data={favoritos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.detalle}>{item.genero} • {item.origen} • {item.estilo}</Text>
            </View>
            <TouchableOpacity style={styles.eliminarBtn} onPress={() => eliminar(item.id)}>
              <Text style={{ color: "#fff", fontSize: 16 }}>❌</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No tienes favoritos guardados</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2c003e", padding: 20 },
  titulo: { fontSize: 26, color: "#fff", textAlign: "center", marginBottom: 15, fontWeight: "bold" },
  actualizarBtn: { backgroundColor: "#6a1b9a", padding: 12, borderRadius: 8, alignItems: "center", marginBottom: 20 },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  item: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", padding: 15, borderRadius: 12, marginBottom: 12, elevation: 2 },
  nombre: { fontSize: 18, color: "#6a1b9a", fontWeight: "bold" },
  detalle: { fontSize: 14, color: "#555", marginTop: 4 },
  eliminarBtn: { marginLeft: 10, backgroundColor: "red", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, alignItems: "center", justifyContent: "center" },
  emptyText: { color: "#ccc", textAlign: "center", marginTop: 30, fontSize: 16 },
});
