"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert,AlertTitle,AlertDescription } from "@/components/ui/alert";

import { Pencil, UserPlus } from "lucide-react";

interface User {
    id?: number;
    name: string;
    email: string;
    role: string;
}

interface ModalUserProps {
    id?: number;
    user?: User; // Si viene definido = Modo Editar | Si es undefined = Modo Agregar
    onSuccess?: () => void;
}

export default function ModalUser({ user, onSuccess }: ModalUserProps) {
    const [open, setOpen] = useState(false); // Controla si el modal está abierto o cerrado
    const [loading, setLoading] = useState(false);
    const [error,  setError] = useState("");
    const isEditing = Boolean(user);

    const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        try {
            setLoading(true);
            const formData = new FormData(event.currentTarget);
            const payload = Object.fromEntries(formData);
            const token = localStorage.getItem("token");

            // Cambia URL y método automáticamente según si estás editando o creando
            const url = isEditing
                ? `http://localhost:3000/users/${user?.id}`
                : "http://localhost:3000/users";
            const method = isEditing ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            console.log(res)

            if (res.ok) {
                setOpen(false); // Cierra el modal automáticamente al guardar
                onSuccess?.(); // Avisa a la tabla que recargue los datos
            }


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

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            {/* El botón disparador cambia según si recibió un usuario o no */}
            {isEditing ? (
                <DialogTrigger
                    render={
                        <Button className="mr-1"  variant="outline">
                            <Pencil className="size-3.5" />
                        </Button>
                    }
                />
            ) : (
                <DialogTrigger
                    render={
                        <Button className="mb-4">
                            <UserPlus className="size-4" />
                            Agregar
                        </Button>
                    }
                />
            )}

            <DialogContent className="sm:max-w-sm">
                {/* El <form> va DENTRO de DialogContent */}
                <form onSubmit={onSubmit}>
                    <DialogHeader>
                        <DialogTitle>
                            {isEditing ? "Editar usuario" : "Nuevo usuario"}
                        </DialogTitle>
                        <DialogDescription>
                            {isEditing
                                ? "Modifica los datos del usuario y guarda los cambios."
                                : "Completa los datos para registrar un nuevo usuario."}
                        </DialogDescription>
                    </DialogHeader>

                    {error && (
                        <Alert variant="destructive">
                            <AlertTitle>Error del servidor</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    <FieldGroup className="my-4">
                        <Field>
                            <Label htmlFor="name">Nombre</Label>
                            <Input
                                id="name"
                                name="name"
                                defaultValue={user?.name || ""}
                                required
                            />
                        </Field>
                        <Field>
                            <Label htmlFor="email">Correo</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                defaultValue={user?.email || ""}
                                required
                            />
                        </Field>
                        <Field>
                            <Label htmlFor="role">Rol</Label>
                            <Input
                                id="role"
                                name="role"
                                defaultValue={user?.role || "user"}
                            />
                        </Field>
                    </FieldGroup>

                    <DialogFooter>
                        <DialogClose render={<Button variant="outline">Cancelar</Button>} />
                        <Button type="submit" disabled={loading}>
                            {loading
                                ? isEditing
                                    ? "Guardando..."
                                    : "Creando..."
                                : isEditing
                                    ? "Guardar cambios"
                                    : "Crear usuario"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
