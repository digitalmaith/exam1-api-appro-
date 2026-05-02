import { prisma } from "../config/database.js";
import { BaseRepository } from "./base.repository.js";

export class ProduitRepository extends BaseRepository {
  constructor() {
    super(prisma.produit);
  }

  findAll() {
    return prisma.produit.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id) {
    return prisma.produit.findUnique({ where: { id } });
  }

  create(data) {
    return prisma.produit.create({ data });
  }

  update(id, data) {
    return prisma.produit.update({ where: { id }, data });
  }

  delete(id) {
    return prisma.produit.delete({ where: { id } });
  }

  /**
   * Incrémente le stock d'un produit de la quantité donnée.
   */
  incrementStock(id, quantite) {
    return prisma.produit.update({
      where: { id },
      data: { quantiteStock: { increment: quantite } },
    });
  }

  /**
   * Décrémente le stock d'un produit de la quantité donnée.
   * N'effectue pas la vérification métier (stock >= 0) — c'est le service qui s'en charge.
   */
  decrementStock(id, quantite) {
    return prisma.produit.update({
      where: { id },
      data: { quantiteStock: { decrement: quantite } },
    });
  }
}
