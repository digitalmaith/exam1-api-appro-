import { ApprovisionnementRepository } from "../repository/approvisionnement.repository.js";
import { FournisseurRepository } from "../repository/fournisseur.repository.js";
import { ProduitRepository } from "../repository/produit.repository.js";
import { NotFoundError } from "../utils/AppError.js";
import { prisma } from "../config/database.js";

const approRepo = new ApprovisionnementRepository();
const fournisseurRepo = new FournisseurRepository();
const produitRepo = new ProduitRepository();

export class ApprovisionnementService {
  async getAll() {
    return approRepo.findAll();
  }

  async getById(id) {
    const appro = await approRepo.findById(id);
    if (!appro) throw new NotFoundError("Approvisionnement");
    return appro;
  }

  /**
   * Crée un approvisionnement et incrémente automatiquement le stock du produit.
   * Les deux opérations sont effectuées dans une transaction Prisma pour garantir la cohérence.
   */
  async create(data) {
    const { date, quantite, fournisseurId, produitId } = data;

    // Vérification des entités liées
    const fournisseur = await fournisseurRepo.findById(fournisseurId);
    if (!fournisseur) throw new NotFoundError("Fournisseur");

    const produit = await produitRepo.findById(produitId);
    if (!produit) throw new NotFoundError("Produit");

    // Transaction : création approvisionnement + mise à jour stock
    const result = await prisma.$transaction(async (tx) => {
      const appro = await tx.approvisionnement.create({
        data: {
          date: new Date(date),
          quantite,
          fournisseurId,
          produitId,
        },
        include: {
          fournisseur: true,
          produit: true,
        },
      });

      await tx.produit.update({
        where: { id: produitId },
        data: { quantiteStock: { increment: quantite } },
      });

      return appro;
    });

    return result;
  }

  async update(id, data) {
    const appro = await approRepo.findById(id);
    if (!appro) throw new NotFoundError("Approvisionnement");

    const updateData = {};
    if (data.date !== undefined) updateData.date = new Date(data.date);
    if (data.quantite !== undefined) updateData.quantite = data.quantite;

    if (data.fournisseurId !== undefined) {
      const fournisseur = await fournisseurRepo.findById(data.fournisseurId);
      if (!fournisseur) throw new NotFoundError("Fournisseur");
      updateData.fournisseurId = data.fournisseurId;
    }

    if (data.produitId !== undefined) {
      const produit = await produitRepo.findById(data.produitId);
      if (!produit) throw new NotFoundError("Produit");
      updateData.produitId = data.produitId;
    }

    return approRepo.update(id, updateData);
  }

  async delete(id) {
    const appro = await approRepo.findById(id);
    if (!appro) throw new NotFoundError("Approvisionnement");
    await approRepo.delete(id);
  }
}
