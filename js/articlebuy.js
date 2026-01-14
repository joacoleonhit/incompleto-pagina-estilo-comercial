function cambiarimagen(imgsecundary){
    const imgprincipal = document.getElementById("prin")
    imgprincipal.src=imgsecundary.src;
}

document.querySelectorAll('.cajafoto').forEach(container => {
    const defaultImage = container.getAttribute('data-default'); // Ruta de la imagen predeterminada
    const hoverImage = container.getAttribute('data-hover'); // Ruta de la imagen al hacer hover

    // Cambia la imagen al pasar el mouse
    container.addEventListener('mouseenter', () => {
        container.setAttribute('src', hoverImage); // Cambia la imagen al hacer hover
    });

    // Vuelve a la imagen inicial al quitar el mouse
    container.addEventListener('mouseleave', () => {
        container.setAttribute('src', defaultImage); // Restaura la imagen inicial
    });
});