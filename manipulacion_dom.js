const notas = document.getElementById("inputNota");
const btnAdd = document.getElementById("btnAgregar");
const listaNotas = document.getElementById("listaNotas");

let notasArray = [];

const notasGuardadas = localStorage.getItem("notas");

if (notasGuardadas !== null) {
    notasArray = JSON.parse(notasGuardadas);
}

console.log(`Se cargaron ${notasArray.length} notas`);

// Mostrar notas guardadas al cargar la página
for (let nota of notasArray) {

    const li = document.createElement("li");
    li.textContent = nota;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", () => {

        const indice = notasArray.indexOf(nota);

        if (indice !== -1) {
            notasArray.splice(indice, 1);
        }

        localStorage.setItem(
            "notas",
            JSON.stringify(notasArray)
        );

        li.remove();

        console.log("Elemento eliminado");
        console.log(notasArray);
    });

    li.appendChild(btnEliminar);
    listaNotas.appendChild(li);
}

btnAdd.addEventListener("click", () => {

    if (notas.value === "") {
        alert("La caja de texto está vacía");
        return;
    }

    const li = document.createElement("li");
    li.textContent = notas.value;

    notasArray.push(notas.value);

    localStorage.setItem(
        "notas",
        JSON.stringify(notasArray)
    );

    console.log("Elemento agregado");
    console.log(notasArray);

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", () => {

        const indice = notasArray.indexOf(li.firstChild.textContent);

        if (indice !== -1) {
            notasArray.splice(indice, 1);
        }

        localStorage.setItem(
            "notas",
            JSON.stringify(notasArray)
        );

        li.remove();

        console.log("Elemento eliminado");
        console.log(notasArray);
    });

    li.appendChild(btnEliminar);
    listaNotas.appendChild(li);

    notas.value = "";
    notas.focus();
});