import { prisma } from "../config/database.js";
import { BaseRepository } from "./base.repository.js";

export class ApprovisionnementRepository extends BaseRepository {
  constructor() {
    super(prisma.approvisionnement);
  }

  findAll() {
    return prisma.approvisionnement.findMany({
      include: {
        fournisseur: true,
        produit: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id) {
    return prisma.approvisionnement.findUnique({
      where: { id },
      include: {
        fournisseur: true,
        produit: true,
      },
    });
  }

  create(data) {
    return prisma.approvisionnement.create({
      data,
      include: {
        fournisseur: true,
        produit: true,
      },
    });
  }

  update(id, data) {
    return prisma.approvisionnement.update({
      where: { id },
      data,
      include: {
        fournisseur: true,
        produit: true,
      },
    });
  }

  delete(id) {
    return prisma.approvisionnement.delete({ where: { id } });
  }
}
