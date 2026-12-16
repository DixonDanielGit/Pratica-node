"use client";
import {useState, SubmitEvent } from "react";
import { useRouter } from "next/navigation";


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

            alert("listo.")
            localStorage.setItem("token", data.token);
            router.push("/users");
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

    if (loading) return <p className="p-8">Enviando datos...</p>;


    return (
        <div className="mb-6">
            <form onSubmit={onSubmit} className="flex gap-2">
                <input
                    type="text"
                    name="name"
                    placeholder="Nombre del usuario"
                    className="border p-2 rounded"
                />

                <input
                    type="text"
                    name="email"
                    placeholder="Correo del usuario"
                    className="border p-2 rounded"
                />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                    Submit
                </button>
            </form>

            {error && (
                <div className="mt-3 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    <strong>Algo falló en el envío:</strong> {error}
                </div>
            )}
        </div>
    );
}
