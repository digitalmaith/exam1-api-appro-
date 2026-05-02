import { prisma } from "../config/database.js";
import { BaseRepository } from "./base.repository.js";

export class FournisseurRepository extends BaseRepository {
  constructor() {
    super(prisma.fournisseur);
  }

  findAll() {
    return prisma.fournisseur.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id) {
    return prisma.fournisseur.findUnique({ where: { id } });
  }

  create(data) {
    return prisma.fournisseur.create({ data });
  }

  update(id, data) {
    return prisma.fournisseur.update({ where: { id }, data });
  }

  delete(id) {
    return prisma.fournisseur.delete({ where: { id } });
  }
}
