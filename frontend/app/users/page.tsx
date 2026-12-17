"use client";

import {useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { UserX, UserCheck, AlertCircle } from "lucide-react";

import ModalUser from "@/app/users/_components/modal-user";
import ButtonConfirm from "@/app/users/_components/button-delete-user";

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
    const [reloadKey, setReloadKey] = useState<number>(0);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await fetch(`http://localhost:3000/users`, {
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
        };

        fetchUsers();
    }, [reloadKey]);

    const handleReload = () => {
        setReloadKey((prev) => prev + 1);
    };


    const handleDeleteClient = async (id: number, state: boolean) => {
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:3000/users/${id}/${state}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!result.ok) {
                // Imprime el status y el mensaje real del servidor para ver qué falló
                const errorData = await result.text();
                console.error(`Error ${result.status}:`, errorData);
                return;
            }

            console.log("Eliminado el " + id);
            setUsers((prev) => prev.map((user) =>
                user.id === id ? { ...user, state: false } : user
            ));

            handleReload();
        } catch (error) {
            console.error("Error de red o CORS:", error);
        }
    };

    if (error) {
        return (
            <main className="p-8 max-w-2xl mx-auto">
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Acceso denegado</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </main>
        );
    }

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Lista de Usuarios</h1>

            <ModalUser onSuccess={handleReload} />

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Código</TableHead>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Correo</TableHead>
                        <TableHead>Rol</TableHead>
                        <TableHead>Estatus</TableHead>
                        <TableHead>Acciones</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {loading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                            <TableRow key={i}>
                                {Array.from({ length: 6 }).map((_, j) => (
                                    <TableCell key={j}>
                                        <Skeleton className="h-4 w-20" />
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : (
                        users.map((user,index) => (
                            <TableRow key={user.id}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.role}</TableCell>
                                <TableCell>
                                    <Badge
                                        className={
                                            user.state
                                                ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                                                : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
                                        }
                                    >
                                        {user.state ? "Activo" : "Inactivo"}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    {user.state ? <ModalUser user={user} onSuccess={handleReload} /> : ""}

                                    <ButtonConfirm title={"¿Desea " + (user.state ? "desactivar" : "activar") + " el usuario?"} text={"Puedes cambiar el estado de esta cuenta nuevamente en cualquier momento."} onConfirm={() => handleDeleteClient(user.id,user.state)}>
                                        {user.state ? <UserX className="size-3.5" /> : <UserCheck className="size-3.5" />}
                                    </ButtonConfirm>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </main>
    );
}
