import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { sendPasswordResetEmail } from "@/lib/email";
import crypto from "crypto";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email } = body;

        if (!email) {
            return NextResponse.json({ error: "Email requis" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            return NextResponse.json({
                message: "Si cet email existe, un lien de réinitialisation a été envoyé."
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");
        const expires = new Date(Date.now() + 3600000); 

        await prisma.verificationToken.create({
            data: {
                identifier: email,
                token: resetToken,
                expires,
            },
        });

        try {
            await sendPasswordResetEmail(email, resetToken);
        } catch (emailError) {
            console.error("Failed to send email:", emailError);
            await prisma.verificationToken.delete({
                where: {
                    identifier_token: {
                        identifier: email,
                        token: resetToken,
                    },
                },
            });
            return NextResponse.json(
                { error: "Erreur lors de l'envoi de l'email" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            message: "Si cet email existe, un lien de réinitialisation a été envoyé."
        });
    } catch (err) {
        console.error("Forgot password error:", err);
        return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
    }
}
