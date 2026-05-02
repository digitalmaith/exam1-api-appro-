import { ProduitRepository } from "../repository/produit.repository.js";
import { NotFoundError, BadRequestError } from "../utils/AppError.js";
import MediaUploader from "../utils/uploader.js";

const produitRepo = new ProduitRepository();

export class ProduitService {
  async getAll() {
    return produitRepo.findAll();
  }

  async getById(id) {
    const produit = await produitRepo.findById(id);
    if (!produit) throw new NotFoundError("Produit");
    return produit;
  }

  async create(data, file = null) {
    const { libelle, prixUnitaire, quantiteStock = 0 } = data;

    let imageUrl = null;
    let imagePublicId = null;

    if (file) {
      const uploader = new MediaUploader();
      const result = await uploader.upload(file, "appro/produits", `produit_${Date.now()}`);
      imageUrl = result?.url || null;
      imagePublicId = result?.public_id || null;
    }

    try {
      return await produitRepo.create({
        libelle,
        prixUnitaire,
        quantiteStock,
        imageUrl,
        imagePublicId,
      });
    } catch (error) {
      // Rollback Cloudinary si erreur base de données
      if (imagePublicId) {
        const uploader = new MediaUploader();
        await uploader.deleteByPublicId(imagePublicId).catch(() => {});
      }
      throw error;
    }
  }

  async update(id, data, file = null) {
    const produit = await produitRepo.findById(id);
    if (!produit) throw new NotFoundError("Produit");

    let updateData = { ...data };

    if (file) {
      const uploader = new MediaUploader();
      const result = await uploader.upload(
        file,
        "appro/produits",
        `produit_${id}_${Date.now()}`
      );

      if (result) {
        updateData.imageUrl = result.url;
        updateData.imagePublicId = result.public_id;

        // Supprimer l'ancienne image Cloudinary
        if (produit.imagePublicId) {
          await uploader.deleteByPublicId(produit.imagePublicId).catch(() => {});
        }
      }
    }

    return produitRepo.update(id, updateData);
  }

  async delete(id) {
    const produit = await produitRepo.findById(id);
    if (!produit) throw new NotFoundError("Produit");

    // Supprimer l'image Cloudinary si elle existe
    if (produit.imagePublicId) {
      const uploader = new MediaUploader();
      await uploader.deleteByPublicId(produit.imagePublicId).catch(() => {});
    }

    await produitRepo.delete(id);
  }

  async incrementStock(id, quantite) {
    const produit = await produitRepo.findById(id);
    if (!produit) throw new NotFoundError("Produit");
    return produitRepo.incrementStock(id, quantite);
  }

  async decrementStock(id, quantite) {
    const produit = await produitRepo.findById(id);
    if (!produit) throw new NotFoundError("Produit");

    if (produit.quantiteStock < quantite) {
      throw new BadRequestError(
        `Stock insuffisant. Stock actuel : ${produit.quantiteStock}, quantité demandée : ${quantite}`
      );
    }

    return produitRepo.decrementStock(id, quantite);
  }
}
