window.INVITATION_GUESTS = [
    { id: "invitado-01", name: "Wilder y familia", maxPeople: 4 },
    { id: "invitado-02", name: "Margarita y familia", maxPeople: 3 },
    { id: "invitado-03", name: "Familia Gómez", maxPeople: 4 },
    { id: "invitado-04", name: "Familia Rodríguez", maxPeople: 5 },
    { id: "invitado-05", name: "Familia Martínez", maxPeople: 3 },
    { id: "invitado-06", name: "Familia López", maxPeople: 2 },
    { id: "invitado-07", name: "Familia González", maxPeople: 4 },
    { id: "invitado-08", name: "Familia Hernández", maxPeople: 3 },
    { id: "invitado-09", name: "Familia Pérez", maxPeople: 2 },
    { id: "invitado-10", name: "Familia Sánchez", maxPeople: 5 },
    { id: "invitado-11", name: "Familia Ramírez", maxPeople: 4 },
    { id: "invitado-12", name: "Familia Torres", maxPeople: 3 },
    { id: "invitado-13", name: "Familia Flores", maxPeople: 2 },
    { id: "invitado-14", name: "Familia Díaz", maxPeople: 4 },
    { id: "invitado-15", name: "Familia Morales", maxPeople: 3 },
    { id: "invitado-16", name: "Familia Romero", maxPeople: 2 },
    { id: "invitado-17", name: "Familia Castillo", maxPeople: 5 },
    { id: "invitado-18", name: "Familia Vargas", maxPeople: 4 },
    { id: "invitado-19", name: "Familia Castro", maxPeople: 3 },
    { id: "invitado-20", name: "Familia Ortiz", maxPeople: 2 },
    { id: "invitado-21", name: "Familia Silva", maxPeople: 4 },
    { id: "invitado-22", name: "Familia Ruiz", maxPeople: 3 },
    { id: "invitado-23", name: "Familia Mendoza", maxPeople: 5 },
    { id: "invitado-24", name: "Familia Rojas", maxPeople: 2 },
    { id: "invitado-25", name: "Familia Guerrero", maxPeople: 4 },
    { id: "invitado-26", name: "Familia Medina", maxPeople: 3 },
    { id: "invitado-27", name: "Familia Cortés", maxPeople: 2 },
    { id: "invitado-28", name: "Familia Álvarez", maxPeople: 4 },
    { id: "invitado-29", name: "Familia Ríos", maxPeople: 3 },
    { id: "invitado-30", name: "Familia Muñoz", maxPeople: 5 },
    { id: "invitado-31", name: "Familia Contreras", maxPeople: 4 },
    { id: "invitado-32", name: "Familia Navarro", maxPeople: 2 },
    { id: "invitado-33", name: "Familia Delgado", maxPeople: 3 },
    { id: "invitado-34", name: "Familia Peña", maxPeople: 4 },
    { id: "invitado-35", name: "Familia Guzmán", maxPeople: 2 },
    { id: "invitado-36", name: "Familia Aguilar", maxPeople: 3 },
    { id: "invitado-37", name: "Familia Vega", maxPeople: 4 },
    { id: "invitado-38", name: "Familia Espinoza", maxPeople: 2 },
    { id: "invitado-39", name: "Familia Reyes", maxPeople: 5 },
    { id: "invitado-40", name: "Familia Cabrera", maxPeople: 3 },
    { id: "invitado-41", name: "Familia Cárdenas", maxPeople: 2 },
    { id: "invitado-42", name: "Familia Miranda", maxPeople: 4 },
    { id: "invitado-43", name: "Familia Valenzuela", maxPeople: 3 },
    { id: "invitado-44", name: "Familia Soto", maxPeople: 2 },
    { id: "invitado-45", name: "Familia Lara", maxPeople: 4 },
    { id: "invitado-46", name: "Familia Sandoval", maxPeople: 5 },
    { id: "invitado-47", name: "Familia Carrillo", maxPeople: 2 },
    { id: "invitado-48", name: "Familia Herrera", maxPeople: 3 },
    { id: "invitado-49", name: "Familia Montoya", maxPeople: 4 },
    { id: "invitado-50", name: "Familia Salazar", maxPeople: 2 },
    { id: "invitado-51", name: "Familia Rangel", maxPeople: 3 }
];

window.getInvitationGuest = function getInvitationGuest() {
    const params = new URLSearchParams(window.location.search);
    const code = (params.get("codigo") || "").trim().toLowerCase();
    const guestParam = (params.get("invitado") || "").trim();
    const maxParam = parseInt(params.get("max") || "", 10);

    const found = (window.INVITATION_GUESTS || []).find(
        (item) => item.id.toLowerCase() === code
    );

    if (found) {
        return {
            id: found.id,
            name: guestParam || found.name,
            maxPeople: !Number.isNaN(maxParam) && maxParam >= 1 ? maxParam : found.maxPeople
        };
    }

    if (code || guestParam) {
        return {
            id: code || "invitado-01",
            name: guestParam || "Invitado especial",
            maxPeople: !Number.isNaN(maxParam) && maxParam >= 1 ? maxParam : 5
        };
    }

    return null;
};