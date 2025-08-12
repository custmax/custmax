"use client";

import { useState } from "react";
import { userAPI } from "@/lib/api";
import { useForm } from "react-hook-form";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { InviteCodeDialog } from "./invite-code-dialog";

interface RegisterDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

interface RegisterFormData {
    email: string;
    password: string;
    confirmPassword: string;
    nickname: string;
    inviteCode: string;
}

export function RegisterDialog({ isOpen, onClose, onSuccess }: RegisterDialogProps) {
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showInviteCodeDialog, setShowInviteCodeDialog] = useState(false);

    const { register, handleSubmit, formState: { errors }} = useForm<RegisterFormData>();

    const onSubmit = async (data: RegisterFormData) => {
        setIsLoading(true);
        setError(null);

        if (data.password !== data.confirmPassword) {
            setError("Passwords do not match");
            setIsLoading(false);
            return;
        }


        try {
            await userAPI.register({
                email: data.email,
                password: data.password,
                nickname: data.nickname, 
                inviteCode: data.inviteCode 
            });
            onSuccess?.();
            onClose();
        } catch (e: any) {
            setError(e.message || "Registration failed");
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create your account</DialogTitle>
                    <DialogDescription>
                        Enter your email and password to register
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)}>
                    {error && (
                        <Alert variant="destructive" className="mb-4">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}

                    <div className="space-y-4 py-2">
                        <div className="space-y-2">
                            <Label htmlFor="register-email">Email</Label>
                            <Input
                                id="register-email"
                                type="email"
                                placeholder="your@email.com"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: "Invalid email address"
                                    }
                                })}
                            />
                            {errors.email && (
                                <p className="text-sm text-red-500">{errors.email.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="register-password">Password</Label>
                            <Input
                                id="register-password"
                                type="password"
                                {...register("password", { required: "Password is required" })}
                            />
                            {errors.password && (
                                <p className="text-sm text-red-500">{errors.password.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="register-confirm-password">Confirm Password</Label>
                            <Input
                                id="register-confirm-password"
                                type="password"
                                {...register("confirmPassword", { required: "Please confirm your password" })}
                            />
                            {errors.confirmPassword && (
                                <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="register-nickname">Nickname</Label>
                            <Input
                                id="register-nickname"
                                type="text"
                                placeholder="Your nickname"
                                {...register("nickname", { required: "Nickname is required" })}
                            />
                            {errors.nickname && (
                                <p className="text-sm text-red-500">{errors.nickname.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="register-invite-code">Invite Code</Label>
                            <div className="flex gap-2">
                                <Input
                                    id="register-invite-code"
                                    type="text"
                                    placeholder="Enter invite code"
                                    {...register("inviteCode", { required: "Invite code is required" })}
                                />
                                <Button 
                                    type="button" 
                                    variant="outline" 
                                    onClick={() => setShowInviteCodeDialog(true)}
                                    disabled={isLoading}
                                >
                                    Get Code
                                </Button>
                            </div>
                            {errors.inviteCode && (
                                <p className="text-sm text-red-500">{errors.inviteCode.message}</p>
                            )}
                        </div>
                    </div>

                    <DialogFooter className="mt-4">
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? "Registering..." : "Register"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
            
            <InviteCodeDialog
                isOpen={showInviteCodeDialog}
                onClose={() => setShowInviteCodeDialog(false)}
            />
        </Dialog>
    );
}