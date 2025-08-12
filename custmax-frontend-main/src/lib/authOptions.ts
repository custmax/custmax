import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { userAPI } from "@/lib/api";

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials.password) {
                    return null;
                }

                try {
                    const loginResponse = await userAPI.login({
                        email: credentials.email,
                        password: credentials.password,
                    });

                    if (loginResponse && loginResponse.token) {
                        return {
                            id: loginResponse.id.toString(),
                            name: loginResponse.username,
                            email: credentials.email,
                            token: loginResponse.token,
                            status: loginResponse.status,
                        };
                    }
                    return null;
                } catch (error) {
                    console.error("Login failed:", error);
                    return null;
                }
            },
        }),
    ],
    session: {
        strategy: "jwt",
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.accessToken = (user as any).token;
                token.status = (user as any).status;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                (session.user as any).id = token.id;
                (session.user as any).token = token.accessToken;
                (session.user as any).status = token.status;
            }
            return session;
        },
    },
    secret: process.env.NEXTAUTH_SECRET,
};