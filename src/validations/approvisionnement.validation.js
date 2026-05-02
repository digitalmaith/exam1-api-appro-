import { z } from "zod";

const uuidSchema = z.string().uuid("Identifiant invalide");

const dateSchema = z
  .string()
  .or(z.date())
  .refine((val) => !isNaN(new Date(val).getTime()), { message: "Date invalide" });

export const createApprovisionnementSchema = z.object({
  body: z.object({
    date: dateSchema,
    quantite: z.coerce
      .number()
      .int("La quantité doit être un entier")
      .positive("La quantité doit être supérieure à 0"),
    fournisseurId: uuidSchema,
    produitId: uuidSchema,
  }),
});

export const updateApprovisionnementSchema = z.object({
  params: z.object({ id: uuidSchema }),
  body: z
    .object({
      date: dateSchema.optional(),
      quantite: z.coerce.number().int().positive().optional(),
      fournisseurId: uuidSchema.optional(),
      produitId: uuidSchema.optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "Au moins un champ doit être fourni",
    }),
});

export const approvisionnementIdSchema = z.object({
  params: z.object({ id: uuidSchema }),
});
