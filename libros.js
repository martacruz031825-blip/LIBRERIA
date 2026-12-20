let libros = [
  { titulo: "El Principito", autor: "Antoine de Saint-Exupéry", disponible: true, prestadoEl: null },
  { titulo: "Cien años de soledad", autor: "Gabriel García Márquez", disponible: true, prestadoEl: null },
  { titulo: "Don Quijote", autor: "Miguel de Cervantes", disponible: true, prestadoEl: null }
];

function mostrarLibros() {
  let texto = "--- LIBROS ---\n";
  libros.forEach((libro, i) => {
    let estado = libro.disponible ? "Disponible ✅" : `Prestado ❌ el ${libro.prestadoEl}`;
    texto += `${i + 1}. ${libro.titulo} - ${libro.autor} | ${estado}\n`;
  });
  alert(texto);
}

let opcionMenu = "";

while (opcionMenu !== "5") {
  opcionMenu = prompt(
    " MENÚ LIBRERÍA\n1. Mostrar libros\n2. Prestar libro\n3. Devolver libro\n4. Consultar disponibilidad\n5. Salir\nElige una opción (1-5):"
  );

  if (opcionMenu === "1") {
    mostrarLibros();
  } else if (opcionMenu === "2") {
    let num = parseInt(prompt("¿Qué libro quieres prestar? (1, 2 o 3):")) - 1;
    let libro = libros[num];
    if (libro.disponible) {
      let ahora = new Date();
      libro.disponible = false;
      libro.prestadoEl = ahora.toLocaleString();
      alert(`¡Listo! Prestaste '${libro.titulo}'\nTimestamp: día ${ahora.getDate()} + prestado -> ${libro.prestadoEl}`);
    } else {
      alert(`No se puede, '${libro.titulo}' ya está prestado.`);
    }
  } else if (opcionMenu === "3") {
    let num = parseInt(prompt("¿Qué libro quieres devolver? (1, 2 o 3):")) - 1;
    let libro = libros[num];
    if (!libro.disponible) {
      libro.disponible = true;
      libro.prestadoEl = null;
      alert(`¡'${libro.titulo}' devuelto! Gracias 🙌`);
    } else {
      alert(`'${libro.titulo}' ya estaba disponible.`);
    }
  } else if (opcionMenu === "4") {
    let num = parseInt(prompt("¿Qué libro quieres consultar? (1, 2 o 3):")) - 1;
    let libro = libros[num];
    if (libro.disponible) {
      alert(`'${libro.titulo}' está DISPONIBLE ✅`);
    } else {
      alert(`'${libro.titulo}' está PRESTADO ❌ desde ${libro.prestadoEl}`);
    }
  }
}

alert("¡Gracias por usar la librería! 📚");