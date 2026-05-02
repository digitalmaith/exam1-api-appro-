import { FournisseurRepository } from "../repository/fournisseur.repository.js";
import { NotFoundError } from "../utils/AppError.js";

const fournisseurRepo = new FournisseurRepository();

export class FournisseurService {
  async getAll() {
    return fournisseurRepo.findAll();
  }

  async getById(id) {
    const fournisseur = await fournisseurRepo.findById(id);
    if (!fournisseur) throw new NotFoundError("Fournisseur");
    return fournisseur;
  }

  async create(data) {
    const { nom, telephone, adresse } = data;
    return fournisseurRepo.create({ nom, telephone, adresse });
  }

  async update(id, data) {
    const fournisseur = await fournisseurRepo.findById(id);
    if (!fournisseur) throw new NotFoundError("Fournisseur");
    return fournisseurRepo.update(id, data);
  }

  async delete(id) {
    const fournisseur = await fournisseurRepo.findById(id);
    if (!fournisseur) throw new NotFoundError("Fournisseur");
    await fournisseurRepo.delete(id);
  }
}
