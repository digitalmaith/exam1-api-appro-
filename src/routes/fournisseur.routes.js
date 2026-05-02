import { Router } from "express";
import { FournisseurController } from "../controllers/fournisseur.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
  createFournisseurSchema,
  updateFournisseurSchema,
  fournisseurIdSchema,
} from "../validations/fournisseur.validation.js";

const router = Router();
const fournisseurController = new FournisseurController();

// Toutes les routes nécessitent une authentification
router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Fournisseurs
 *   description: Gestion des fournisseurs
 */

/**
 * @swagger
 * /api/fournisseurs:
 *   post:
 *     summary: Créer un nouveau fournisseur
 *     tags: [Fournisseurs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FournisseurInput'
 *           example:
 *             nom: "SONATEL Distribution"
 *             telephone: "+221771234567"
 *             adresse: "Rue 10, Dakar Plateau"
 *     responses:
 *       201:
 *         description: Fournisseur créé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Fournisseur créé avec succès"
 *                 data:
 *                   $ref: '#/components/schemas/Fournisseur'
 *       400:
 *         description: Données invalides
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Non authentifié
 */
router.post(
  "/",
  validate(createFournisseurSchema),
  fournisseurController.create
);

/**
 * @swagger
 * /api/fournisseurs:
 *   get:
 *     summary: Récupérer la liste de tous les fournisseurs
 *     tags: [Fournisseurs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des fournisseurs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Fournisseur'
 *       401:
 *         description: Non authentifié
 */
router.get("/", fournisseurController.getAll);

/**
 * @swagger
 * /api/fournisseurs/{id}:
 *   get:
 *     summary: Récupérer un fournisseur par son identifiant
 *     tags: [Fournisseurs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: Fournisseur trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Fournisseur'
 *       404:
 *         description: Fournisseur introuvable
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get(
  "/:id",
  validate(fournisseurIdSchema),
  fournisseurController.getById
);

/**
 * @swagger
 * /api/fournisseurs/{id}:
 *   put:
 *     summary: Modifier les informations d'un fournisseur
 *     tags: [Fournisseurs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FournisseurInput'
 *           example:
 *             nom: "SONATEL Distribution (modifié)"
 *             telephone: "+221779876543"
 *             adresse: "Avenue Bourguiba, Dakar"
 *     responses:
 *       200:
 *         description: Fournisseur mis à jour
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Fournisseur mis à jour avec succès"
 *                 data:
 *                   $ref: '#/components/schemas/Fournisseur'
 *       404:
 *         description: Fournisseur introuvable
 */
router.put(
  "/:id",
  validate(updateFournisseurSchema),
  fournisseurController.update
);

/**
 * @swagger
 * /api/fournisseurs/{id}:
 *   delete:
 *     summary: Supprimer un fournisseur
 *     tags: [Fournisseurs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: Fournisseur supprimé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *       404:
 *         description: Fournisseur introuvable
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete(
  "/:id",
  validate(fournisseurIdSchema),
  fournisseurController.delete
);

export default router;
