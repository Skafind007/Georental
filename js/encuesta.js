const modal = document.getElementById("cotizacionModal");
const openBtns = document.querySelectorAll(".openModal");
const closeBtn = modal.querySelector(".close");

// Abrir modal desde cualquier producto
openBtns.forEach(btn => {
    btn.addEventListener("click", function(e) {
        e.preventDefault();
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

// Cerrar con X
closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
});

// Cerrar al hacer click fuera
modal.addEventListener("click", e => {
    if (e.target === modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const tipoPersona = document.getElementById("tipo_persona");
    const empresaField = document.getElementById("empresa-field");
    const empresaInput = empresaField.querySelector("input");

    tipoPersona.addEventListener("change", function () {
        if (this.value === "Jurídica") {
            empresaField.style.display = "block";
            empresaInput.setAttribute("required", "required");
        } else {
            empresaField.style.display = "none";
            empresaInput.removeAttribute("required");
            empresaInput.value = "";
        }
    });
});