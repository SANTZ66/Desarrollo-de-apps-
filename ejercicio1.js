let elementos = []; 

function cambiarTexto() {
    document.getElementById("Titulo").innerText = "Hola gente que programa mucho";

    const valor = document.getElementById("input").value;
    if (valor === "") return; 

    elementos.push(valor); 

    renderLista(); 
}

function eliminarElemento(index) {
    elementos.splice(index, 1); 
    renderLista(); 
}

function renderLista() {
    const lista = document.getElementById("lista");
    lista.innerHTML = ""; 
    elementos.forEach((item, index) => {
        const nuevoDiv = document.createElement("div");

        const nuevoParrafo = document.createElement("p");
        nuevoParrafo.innerText = item;

        const botonEliminar = document.createElement("button");
        botonEliminar.innerText = "Eliminar";
        botonEliminar.onclick = () => eliminarElemento(index);

        nuevoDiv.appendChild(nuevoParrafo);
        nuevoDiv.appendChild(botonEliminar);

        lista.appendChild(nuevoDiv);
    });
}




