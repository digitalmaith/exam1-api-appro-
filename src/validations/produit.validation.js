import { z } from "zod";

const uuidSchema = z.string().uuid("Identifiant invalide");

export const createProduitSchema = z.object({
  body: z.object({
    libelle: z.string().min(2, "Le libellé doit contenir au moins 2 caractères"),
    prixUnitaire: z.coerce
      .number()
      .positive("Le prix unitaire doit être positif"),
    quantiteStock: z.coerce.number().int().min(0).default(0).optional(),
  }),
});

export const updateProduitSchema = z.object({
  params: z.object({ id: uuidSchema }),
  body: z
    .object({
      libelle: z.string().min(2).optional(),
      prixUnitaire: z.coerce.number().positive().optional(),
      quantiteStock: z.coerce.number().int().min(0).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "Au moins un champ doit être fourni",
    }),
});

export const produitIdSchema = z.object({
  params: z.object({ id: uuidSchema }),
});

export const stockUpdateSchema = z.object({
  params: z.object({ id: uuidSchema }),
  body: z.object({
    quantite: z.coerce
      .number()
      .int("La quantité doit être un entier")
      .positive("La quantité doit être supérieure à 0"),
  }),
});
