// Función auxiliar para simular que la base de datos tarda 1 segundo en responder
const esperarDB = (ms = 1000) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// Datos simulando una tabla real de PostgreSQL
export let usersDB = [
    {
        id: 1,
        name: "Carlos Mendoza",
        email: "carlos@ejemplo.com",
        role: "admin",
        state: true,
        createdAt: "2026-01-15T10:30:00Z",
    },
    {
        id: 2,
        name: "Juan Pérez",
        email: "juan@ejemplo.com",
        role: "user",
        state: false,
        createdAt: "2026-02-20T14:15:00Z",
    },
    {
        id: 3,
        name: "Pedro Gómez",
        email: "pedro@ejemplo.com",
        role: "user",
        state: true,
        createdAt: "2026-03-10T09:00:00Z",
    },
    {
        id: 4,
        name: "María Rodríguez",
        email: "maria@ejemplo.com",
        role: "editor",
        state: true,
        createdAt: "2026-04-05T16:45:00Z",
    },
];

// Ejemplo de consulta simulada asíncrona (suelta el hilo con await)
export const allUsers = async () => {
    await esperarDB(5000); // Simula 5 segundo de consulta a la BD
    return usersDB;
};

export const startSession = async (userData) => {
    await esperarDB(5000);
    const user = usersDB.find((u) => u.name == userData.name && u.email == userData.email);

    if (!user) {
        return user;
    }

    return { "id": user.id, "name": user.name, "role": user.role };
};


export const saveUser = async (userData) => {
    await esperarDB(5000); // Simula 5 segundo de consulta a la BD

    const newUser = {
        id: parseInt(usersDB.length) + 1,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        state: true,
        createdAt: new Date().toISOString(),
    };

    usersDB.push(newUser);
    return newUser;
}

export const updateUser = async (id, userData) => {
    await esperarDB(5000); // Simula 5 segundo de consulta a la BD

    const index = usersDB.findIndex((u) => u.id == id);

    const user = usersDB[index];

    if (!user) {
        return user;
    }

    user.name = userData.name;
    user.email = userData.email;
    user.role = userData.role;

    return user;
}

export const deleteUser = async (id) => {
    await esperarDB(5000); // Simula 5 segundo de consulta a la BD

    usersDB.splice(id, 1);
    return true;
}
