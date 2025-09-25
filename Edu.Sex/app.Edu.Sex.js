function mostrar(id) {
  let secciones = document.querySelectorAll("section");
  secciones.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}
