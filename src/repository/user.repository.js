import { prisma } from "../config/database.js";
import { BaseRepository } from "./base.repository.js";

export class UserRepository extends BaseRepository {
  constructor() {
    super(prisma.user);
  }

  findByEmail(email) {
    return prisma.user.findUnique({ where: { email } });
  }

  findByIdSafe(id) {
    return prisma.user.findUnique({
      where: { id },
      select: { id: true, nom: true, email: true, createdAt: true, updatedAt: true },
    });
  }
}
