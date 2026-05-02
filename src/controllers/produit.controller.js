import { ProduitService } from "../services/produit.service.js";

const produitService = new ProduitService();

export class ProduitController {
  async getAll(req, res, next) {
    try {
      const data = await produitService.getAll();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const data = await produitService.getById(req.validated.params.id);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await produitService.create(req.validated.body, req.file);
      res.status(201).json({
        success: true,
        message: "Produit créé avec succès",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const data = await produitService.update(
        req.validated.params.id,
        req.validated.body,
        req.file
      );
      res.status(200).json({
        success: true,
        message: "Produit mis à jour avec succès",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await produitService.delete(req.validated.params.id);
      res.status(200).json({
        success: true,
        message: "Produit supprimé avec succès",
      });
    } catch (error) {
      next(error);
    }
  }

  async incrementStock(req, res, next) {
    try {
      const data = await produitService.incrementStock(
        req.validated.params.id,
        req.validated.body.quantite
      );
      res.status(200).json({
        success: true,
        message: `Stock incrémenté de ${req.validated.body.quantite} unités`,
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async decrementStock(req, res, next) {
    try {
      const data = await produitService.decrementStock(
        req.validated.params.id,
        req.validated.body.quantite
      );
      res.status(200).json({
        success: true,
        message: `Stock décrémenté de ${req.validated.body.quantite} unités`,
        data,
      });
    } catch (error) {
      next(error);
    }
  }
}
