"use client";

import React, { useState } from "react";
import { RegisterDialog } from "@/components/ui/auth/register-dialog";

interface RegisterButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    onRegisterSuccess?: () => void;
}

export function RegisterButton({
    children = "Register",
    onRegisterSuccess,
    ...props
}: RegisterButtonProps) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className={`rounded-full px-5 py-2 font-medium shadow bg-white text-black hover:bg-gray-100 hover:text-blue-700 transition-colors ${props.className || ''}`}
                {...props}
            >
                {children}
            </button>
            <RegisterDialog
                isOpen={open}
                onClose={() => setOpen(false)}
                onSuccess={() => {
                    setTimeout(() => {
                        setOpen(false);
                        if (onRegisterSuccess) {
                            onRegisterSuccess();
                        }
                    }, 3000); // 3秒延迟
                }}
            />
        </>
    );
}
