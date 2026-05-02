import { prisma } from "../config/database.js";
import TokenGenerator from "../config/jwt.js";
import { UnauthorizedError, AppError } from "../utils/AppError.js";

const tokenGenerator = new TokenGenerator();

/**
 * Middleware d'authentification.
 * Vérifie le JWT Bearer et attache req.user.
 */
export const authenticate = async (req, _res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      throw new UnauthorizedError("Token manquant ou format invalide");
    }

    const token = header.split(" ")[1];
    const decoded = tokenGenerator.verify(token);

    const currentUser = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        nom: true,
        email: true,
      },
    });

    if (!currentUser) {
      throw new UnauthorizedError(
        "Token appartient à un utilisateur qui n'existe plus"
      );
    }

    req.user = currentUser;
    next();
  } catch (err) {
    next(
      err instanceof AppError
        ? err
        : new UnauthorizedError("Token invalide ou session expirée")
    );
  }
};
