"use client";
import { useState, SubmitEvent } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";




export default function FormEvent() {
    // Router
    const router = useRouter();

    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);


    const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        setLoading(true);
        setError("");
        try {
            const formData = new FormData(event.currentTarget);
            const res = await fetch("http://localhost:3000/users/auth", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(Object.fromEntries(formData)),
            });
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Error al obtener los usuarios");
            }

            localStorage.setItem("token", data.token);
            router.replace("/users");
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


    return (
        <main className="min-h-screen flex items-center justify-center p-4 bg-muted/40">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-2xl">Iniciar Sesión</CardTitle>
                    <CardDescription>
                        Ingresa tus credenciales para acceder a la lista de usuarios.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={onSubmit} className="space-y-4">
                        {/* Campo 1: Label vinculado al Input mediante htmlFor e id */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Nombre</Label>
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Carlos Mendoza"
                                required
                            />
                        </div>

                        {/* Campo 2 */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Correo electrónico</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="correo@ejemplo.com"
                                required
                            />
                        </div>

                        {/* Alerta destructiva de shadcn si Express devuelve error */}
                        {error && (
                            <Alert variant="destructive">
                                <AlertTitle>Error de autenticación</AlertTitle>
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}

                        {/* Botón de ancho completo (w-full) */}
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? "Verificando..." : "Entrar"}
                        </Button>
                    </form>
                </CardContent>

            </Card>
        </main>
    );
}
