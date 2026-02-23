function mostrarSeccion(id){
    const seccion = document.getElementById(id);
    if(seccion){
        window.scrollTo({
            top: seccion.offsetTop - 70,
            behavior: "smooth"
        });
    }
}
