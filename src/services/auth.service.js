import { UserRepository } from "../repository/user.repository.js";
import { hashPassword, comparePassword } from "../utils/password.js";
import TokenGenerator from "../config/jwt.js";
import {
  ConflictError,
  UnauthorizedError,
  NotFoundError,
} from "../utils/AppError.js";

const userRepo = new UserRepository();
const tokenGenerator = new TokenGenerator();

export class AuthService {
  async register(data) {
    const { nom, email, password } = data;

    const existing = await userRepo.findByEmail(email);
    if (existing) {
      throw new ConflictError("Un compte avec cet email existe déjà");
    }

    const hashedPassword = await hashPassword(password);
    const user = await userRepo.create({ nom, email, password: hashedPassword });

    const payload = { id: user.id, email: user.email };
    const accessToken = tokenGenerator.sign(payload);
    const refreshToken = tokenGenerator.signRefresh(payload);

    return {
      user: { id: user.id, nom: user.nom, email: user.email, createdAt: user.createdAt },
      accessToken,
      refreshToken,
    };
  }

  async login(data) {
    const { email, password } = data;

    const user = await userRepo.findByEmail(email);
    if (!user) {
      throw new UnauthorizedError("Email ou mot de passe incorrect");
    }

    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      throw new UnauthorizedError("Email ou mot de passe incorrect");
    }

    const payload = { id: user.id, email: user.email };
    const accessToken = tokenGenerator.sign(payload);
    const refreshToken = tokenGenerator.signRefresh(payload);

    return {
      user: { id: user.id, nom: user.nom, email: user.email, createdAt: user.createdAt },
      accessToken,
      refreshToken,
    };
  }

  async me(userId) {
    const user = await userRepo.findByIdSafe(userId);
    if (!user) throw new NotFoundError("Utilisateur");
    return user;
  }
}
