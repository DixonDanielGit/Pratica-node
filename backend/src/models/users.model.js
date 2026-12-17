import db from "../../db.js";

const stmtList = db.prepare(
    'SELECT id, name, email, role, state, createdAt FROM users ORDER BY id'
);

const stmtUserAndEmail = db.prepare(
    'SELECT id, name, role, state FROM users WHERE name = ? AND email = ? '
);
const stmtCrear = db.prepare(
    'INSERT INTO users (name, email, role, state) VALUES (?, ?, ?, ?)'
);
const stmtActualizar = db.prepare(
    'UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?'
);
const stmtEliminar = db.prepare('UPDATE users SET state = ? WHERE id = ?');



// Ejemplo de consulta simulada asíncrona (suelta el hilo con await)
export const allUsers = () => {
    return stmtList.all();
};

export const startSession =  (userData) => {
    return stmtUserAndEmail.get(userData.name, userData.email);
};


export const saveUser =  (userData) => {
    const info = stmtCrear.run(userData.name, userData.email, userData.role, 1);
    return info.lastInsertRowid;
}

export const updateUser = (id, userData) => {

    const info = stmtActualizar.run(userData.name, userData.email, userData.role, Number(id));
    return info.changes > 0 ? id : null;
}

export const deleteUser = (id,state) => {
    const isActive = state === 1 || state === "1" || state === true || state === "true";
    const changeState = isActive ? 0 : 1;
    const info = stmtEliminar.run(changeState, Number(id));
    return info.changes > 0 ? id : null;
}
