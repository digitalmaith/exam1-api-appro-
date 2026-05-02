import { FournisseurService } from "../services/fournisseur.service.js";

const fournisseurService = new FournisseurService();

export class FournisseurController {
  async getAll(req, res, next) {
    try {
      const data = await fournisseurService.getAll();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const data = await fournisseurService.getById(req.validated.params.id);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await fournisseurService.create(req.validated.body);
      res.status(201).json({
        success: true,
        message: "Fournisseur créé avec succès",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const data = await fournisseurService.update(
        req.validated.params.id,
        req.validated.body
      );
      res.status(200).json({
        success: true,
        message: "Fournisseur mis à jour avec succès",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await fournisseurService.delete(req.validated.params.id);
      res.status(200).json({
        success: true,
        message: "Fournisseur supprimé avec succès",
      });
    } catch (error) {
      next(error);
    }
  }
}
