import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { token, password } = body;

        if (!token || !password) {
            return NextResponse.json(
                { error: "Token et mot de passe requis" },
                { status: 400 }
            );
        }

        const verificationToken = await prisma.verificationToken.findUnique({
            where: { token },
        });

        if (!verificationToken) {
            return NextResponse.json(
                { error: "Token invalide ou expiré" },
                { status: 400 }
            );
        }

        if (verificationToken.expires < new Date()) {
            await prisma.verificationToken.delete({
                where: { token },
            });
            return NextResponse.json(
                { error: "Token expiré" },
                { status: 400 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { email: verificationToken.identifier },
        });

        if (!user) {
            return NextResponse.json(
                { error: "Utilisateur non trouvé" },
                { status: 404 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await prisma.user.update({
            where: { id: user.id },
            data: { hashedPassword },
        });

        await prisma.verificationToken.delete({
            where: { token },
        });

        return NextResponse.json({
            message: "Mot de passe réinitialisé avec succès",
        });
    } catch (err) {
        console.error("Reset password error:", err);
        return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
    }
}
