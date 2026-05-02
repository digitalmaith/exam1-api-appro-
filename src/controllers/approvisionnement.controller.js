import { ApprovisionnementService } from "../services/approvisionnement.service.js";

const approService = new ApprovisionnementService();

export class ApprovisionnementController {
  async getAll(req, res, next) {
    try {
      const data = await approService.getAll();
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const data = await approService.getById(req.validated.params.id);
      res.status(200).json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await approService.create(req.validated.body);
      res.status(201).json({
        success: true,
        message: "Approvisionnement enregistré avec succès. Le stock a été mis à jour.",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const data = await approService.update(
        req.validated.params.id,
        req.validated.body
      );
      res.status(200).json({
        success: true,
        message: "Approvisionnement mis à jour avec succès",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await approService.delete(req.validated.params.id);
      res.status(200).json({
        success: true,
        message: "Approvisionnement supprimé avec succès",
      });
    } catch (error) {
      next(error);
    }
  }
}
