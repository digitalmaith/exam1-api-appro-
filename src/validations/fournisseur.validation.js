import { z } from "zod";

const uuidSchema = z.string().uuid("Identifiant invalide");

export const createFournisseurSchema = z.object({
  body: z.object({
    nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    telephone: z.string().min(8, "Numéro de téléphone invalide"),
    adresse: z.string().min(3, "L'adresse doit contenir au moins 3 caractères"),
  }),
});

export const updateFournisseurSchema = z.object({
  params: z.object({ id: uuidSchema }),
  body: z
    .object({
      nom: z.string().min(2).optional(),
      telephone: z.string().min(8).optional(),
      adresse: z.string().min(3).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "Au moins un champ doit être fourni",
    }),
});

export const fournisseurIdSchema = z.object({
  params: z.object({ id: uuidSchema }),
});
