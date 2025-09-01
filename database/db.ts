import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("nombres.db");

export type NombreItem = {
  id: number;
  nombre: string;
  genero: string;
  origen: string;
  estilo: string;
};

export async function initDB() {
  // Crear tabla de nombres iniciales
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS nombres (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      genero TEXT NOT NULL,
      origen TEXT NOT NULL,
      estilo TEXT NOT NULL
    );
  `);

  // Crear tabla de favoritos
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS favoritos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      genero TEXT NOT NULL,
      origen TEXT NOT NULL,
      estilo TEXT NOT NULL
    );
  `);

  // Insertar 20 nombres iniciales si la tabla está vacía
  const result = await db.getFirstAsync<{ count: number }>(
    "SELECT COUNT(*) as count FROM nombres"
  );

  if (result?.count === 0) {
    const nombresIniciales = [
      ["Alexander Ruiz", "Masculino", "Español", "Moderno"],
      ["Kira Moon", "Femenino", "Coreano", "Fantasia"],
      ["Lucía Vega", "Femenino", "Español", "Clásico"],
      ["Mateo Cruz", "Masculino", "Español", "Moderno"],
      ["Sofía Rey", "Femenino", "Español", "Moderno"],
      ["Hiro Tanaka", "Masculino", "Japonés", "Tradicional"],
      ["Aisha Khan", "Femenino", "Árabe", "Exótico"],
      ["Ethan Cole", "Masculino", "Inglés", "Moderno"],
      ["Isabella Rossi", "Femenino", "Italiano", "Romántico"],
      ["Diego Fernández", "Masculino", "Español", "Clásico"],
      ["Mia Santos", "Femenino", "Español", "Moderno"],
      ["Liam O'Brien", "Masculino", "Irlandés", "Clásico"],
      ["Zara Ali", "Femenino", "Árabe", "Elegante"],
      ["Noah Williams", "Masculino", "Inglés", "Moderno"],
      ["Camila Torres", "Femenino", "Español", "Romántico"],
      ["Leo Dupont", "Masculino", "Francés", "Clásico"],
      ["Aya Nakamura", "Femenino", "Japonés", "Contemporáneo"],
      ["Omar Hassan", "Masculino", "Árabe", "Tradicional"],
      ["Valentina López", "Femenino", "Español", "Moderno"],
      ["Gabriel Silva", "Masculino", "Portugués", "Clásico"],
    ];

    for (const [nombre, genero, origen, estilo] of nombresIniciales) {
      await db.runAsync(
        "INSERT INTO nombres (nombre, genero, origen, estilo) VALUES (?, ?, ?, ?)",
        [nombre, genero, origen, estilo]
      );
    }
  }
}

// Obtener todos los nombres
export async function getNombres(): Promise<NombreItem[]> {
  const result = await db.getAllAsync<NombreItem>("SELECT * FROM nombres");
  return result ?? [];
}

// Insertar favorito
export async function insertFavorito(item: NombreItem) {
  await db.runAsync(
    "INSERT INTO favoritos (nombre, genero, origen, estilo) VALUES (?, ?, ?, ?)",
    [item.nombre, item.genero, item.origen, item.estilo]
  );
}

// Obtener favoritos
export async function getFavoritos(): Promise<NombreItem[]> {
  const result = await db.getAllAsync<NombreItem>("SELECT * FROM favoritos");
  return result ?? [];
}

// Eliminar favorito por id
// Eliminar favorito por id
export async function deleteFavorito(id: number) {
  await db.runAsync("DELETE FROM favoritos WHERE id = ?", [id]);
}
