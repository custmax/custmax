"use client";

import { useState } from "react";
import { inviteCodeAPI } from "@/lib/api";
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
import { AlertCircle, CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface InviteCodeDialogProps {
    isOpen: boolean;
    onClose: () => void;
}

interface InviteCodeFormData {
    email: string;
}

export function InviteCodeDialog({ isOpen, onClose }: InviteCodeDialogProps) {
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [claimedCode, setClaimedCode] = useState<string | null>(null);
    const [codeExisted, setCodeExisted] = useState<boolean>(false);

    const { register, handleSubmit, formState: { errors }, reset } = useForm<InviteCodeFormData>();

    const onSubmit = async (data: InviteCodeFormData) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await inviteCodeAPI.claimInviteCode({
                email: data.email
            });
            
            setClaimedCode(response.code);
            setCodeExisted(response.existed);
        } catch (e: any) {
            setError(e.message || "Failed to claim invite code");
        } finally {
            setIsLoading(false);
        }
    };

    const handleClose = () => {
        reset();
        setError(null);
        setClaimedCode(null);
        setCodeExisted(false);
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Get Invite Code</DialogTitle>
                    <DialogDescription>
                        {claimedCode ? 
                            "Your request has been processed!" : 
                            "Enter your email to get an invite code"
                        }
                    </DialogDescription>
                </DialogHeader>

                {!claimedCode ? (
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {error && (
                            <Alert variant="destructive" className="mb-4">
                                <AlertCircle className="h-4 w-4" />
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}

                        <div className="space-y-4 py-2">
                            <div className="space-y-2">
                                <Label htmlFor="invite-email">Email</Label>
                                <Input
                                    id="invite-email"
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
                        </div>

                        <DialogFooter className="mt-4">
                            <Button type="button" variant="outline" onClick={handleClose}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isLoading}>
                                {isLoading ? "Getting Code..." : "Get Invite Code"}
                            </Button>
                        </DialogFooter>
                    </form>
                ) : (
                    <div className="space-y-4 py-2">
                        <Alert variant="default" className="mb-4">
                            <CheckCircle className="h-4 w-4" />
                            <AlertDescription>
                                {codeExisted ? 
                                    "An invite code already exists for this email address. Please wait patiently for the invitation code to be sent." : 
                                    "You have successfully obtained an invite code! Please wait patiently for the invitation code to be sent."
                                }
                            </AlertDescription>
                        </Alert>

                        <DialogFooter className="mt-4">
                            <Button onClick={handleClose}>
                                Close
                            </Button>
                        </DialogFooter>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
