import { Router } from "express";
import { ApprovisionnementController } from "../controllers/approvisionnement.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
  createApprovisionnementSchema,
  updateApprovisionnementSchema,
  approvisionnementIdSchema,
} from "../validations/approvisionnement.validation.js";

const router = Router();
const approController = new ApprovisionnementController();

// Toutes les routes nécessitent une authentification
router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Approvisionnements
 *   description: Gestion des approvisionnements (mise à jour automatique du stock)
 */

/**
 * @swagger
 * /api/approvisionnements:
 *   post:
 *     summary: Enregistrer un nouvel approvisionnement
 *     description: |
 *       Crée un approvisionnement et **incrémente automatiquement** le stock du produit
 *       concerné de la quantité indiquée. Les deux opérations sont atomiques (transaction).
 *     tags: [Approvisionnements]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ApprovisionnementInput'
 *           example:
 *             date: "2024-11-15T08:00:00.000Z"
 *             quantite: 50
 *             fournisseurId: "uuid-du-fournisseur"
 *             produitId: "uuid-du-produit"
 *     responses:
 *       201:
 *         description: Approvisionnement enregistré et stock mis à jour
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
 *                   example: "Approvisionnement enregistré avec succès. Le stock a été mis à jour."
 *                 data:
 *                   $ref: '#/components/schemas/Approvisionnement'
 *       400:
 *         description: Données invalides
 *       404:
 *         description: Fournisseur ou produit introuvable
 *       401:
 *         description: Non authentifié
 */
router.post(
  "/",
  validate(createApprovisionnementSchema),
  approController.create
);

/**
 * @swagger
 * /api/approvisionnements:
 *   get:
 *     summary: Récupérer la liste de tous les approvisionnements
 *     tags: [Approvisionnements]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des approvisionnements avec fournisseur et produit inclus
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
 *                     $ref: '#/components/schemas/Approvisionnement'
 */
router.get("/", approController.getAll);

/**
 * @swagger
 * /api/approvisionnements/{id}:
 *   get:
 *     summary: Récupérer un approvisionnement par son identifiant
 *     tags: [Approvisionnements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: Approvisionnement trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Approvisionnement'
 *       404:
 *         description: Approvisionnement introuvable
 */
router.get(
  "/:id",
  validate(approvisionnementIdSchema),
  approController.getById
);

/**
 * @swagger
 * /api/approvisionnements/{id}:
 *   put:
 *     summary: Modifier un approvisionnement
 *     tags: [Approvisionnements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-12-01T10:00:00.000Z"
 *               quantite:
 *                 type: integer
 *                 example: 75
 *               fournisseurId:
 *                 type: string
 *                 format: uuid
 *               produitId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Approvisionnement mis à jour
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
 *                   example: "Approvisionnement mis à jour avec succès"
 *                 data:
 *                   $ref: '#/components/schemas/Approvisionnement'
 *       404:
 *         description: Approvisionnement introuvable
 */
router.put(
  "/:id",
  validate(updateApprovisionnementSchema),
  approController.update
);

/**
 * @swagger
 * /api/approvisionnements/{id}:
 *   delete:
 *     summary: Supprimer un approvisionnement
 *     tags: [Approvisionnements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: Approvisionnement supprimé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *       404:
 *         description: Approvisionnement introuvable
 */
router.delete(
  "/:id",
  validate(approvisionnementIdSchema),
  approController.delete
);

export default router;
