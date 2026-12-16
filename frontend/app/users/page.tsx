"use client";


import { useEffect, useState } from "react";

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    state: boolean;
    createdAt: string;

}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);


    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await fetch("http://localhost:3000/users", {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.error || "Error al obtener los usuarios");
                }

                setUsers(data);
            } catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Error de conexión con el servidor");
                }
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();

    }, []);

    if (loading) return <p className="p-8">Cargando usuarios...</p>;

    // Si hubo un error (ej. "Falta la cabecera de autorización"), lo mostramos en rojo
    if (error) {
        return (
            <main className="p-8">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <strong>Acceso denegado:</strong> {error}
                </div>
            </main>
        );
    }

    return (
        <main className="p-8">

            <h1 className="text-2xl font-bold mb-4">Lista de Usuarios</h1>
            <ul>

                <ul>
                    {users.map((user) => (
                        <li key={user.id}>{user.name}</li>
                    ))}
                </ul>
            </ul>
        </main>
    );
}




