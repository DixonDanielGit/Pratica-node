import type {useState ,ReactNode } from "react"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type ButtonProps = {
    text?: string;
    onConfirm: () => void | Promise<void>;
    children?: ReactNode;
};


export default function ButtonConfirm({ text = "¿Esta seguro que desea realizar esta operacion?.", onConfirm, children }: ButtonProps) {
    return (
        <AlertDialog>
            <AlertDialogTrigger  render={<Button variant="outline">{children}</Button>} />
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Desea desactivar el usuario.?</AlertDialogTitle>
                    <AlertDialogDescription>
                        {text}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={onConfirm}>Confirmar</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
