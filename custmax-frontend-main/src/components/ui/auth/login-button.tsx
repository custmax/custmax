"use client";

import React, { useState } from "react";
import { LoginDialog } from "@/components/ui/auth/login-dialog";
interface LoginButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    onLoginSuccess?: () => void;
}

export function LoginButton({
    children = "Login",
    onLoginSuccess,
    ...props
}: LoginButtonProps) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className={`rounded-full px-5 py-2 font-medium shadow bg-white text-black hover:bg-gray-100 hover:text-blue-700 transition-colors ${props.className || ''}`}
                {...props}
            >{children}
            </button>
            <LoginDialog
                isOpen={open}
                onOpenChange ={setOpen}
                onSuccess={() => {
                    setTimeout(() => {
                        setOpen(false);
                        if (onLoginSuccess) {
                            onLoginSuccess();
                        }
                    }, 3000);
                }}
            />
        </>
    );
}