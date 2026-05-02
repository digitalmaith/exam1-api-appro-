import { Router } from "express";
import { ProduitController } from "../controllers/produit.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { uploadSingle } from "../middlewares/upload.middleware.js";
import {
  createProduitSchema,
  updateProduitSchema,
  produitIdSchema,
  stockUpdateSchema,
} from "../validations/produit.validation.js";

const router = Router();
const produitController = new ProduitController();

// Toutes les routes nécessitent une authentification
router.use(authenticate);

/**
 * @swagger
 * tags:
 *   name: Produits
 *   description: Gestion des produits et du stock
 */

/**
 * @swagger
 * /api/produits:
 *   post:
 *     summary: Créer un nouveau produit avec upload d'image sur Cloudinary
 *     tags: [Produits]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/ProduitInput'
 *           example:
 *             libelle: "Riz Brisé 25kg"
 *             prixUnitaire: 15000
 *             quantiteStock: 100
 *     responses:
 *       201:
 *         description: Produit créé avec succès. L'image est uploadée sur Cloudinary et le lien est enregistré.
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
 *                   example: "Produit créé avec succès"
 *                 data:
 *                   $ref: '#/components/schemas/Produit'
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Non authentifié
 */
router.post(
  "/",
  uploadSingle("image"),
  validate(createProduitSchema),
  produitController.create
);

/**
 * @swagger
 * /api/produits:
 *   get:
 *     summary: Récupérer la liste de tous les produits
 *     tags: [Produits]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des produits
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
 *                     $ref: '#/components/schemas/Produit'
 */
router.get("/", produitController.getAll);

/**
 * @swagger
 * /api/produits/{id}:
 *   get:
 *     summary: Récupérer un produit par son identifiant
 *     tags: [Produits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: Produit trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   $ref: '#/components/schemas/Produit'
 *       404:
 *         description: Produit introuvable
 */
router.get("/:id", validate(produitIdSchema), produitController.getById);

/**
 * @swagger
 * /api/produits/{id}:
 *   put:
 *     summary: Modifier les informations d'un produit
 *     tags: [Produits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               libelle:
 *                 type: string
 *                 example: "Riz Parfumé 25kg"
 *               prixUnitaire:
 *                 type: number
 *                 example: 17500
 *               quantiteStock:
 *                 type: integer
 *                 example: 150
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: "Nouvelle image (optionnel) — remplace l'ancienne sur Cloudinary"
 *     responses:
 *       200:
 *         description: Produit mis à jour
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
 *                   example: "Produit mis à jour avec succès"
 *                 data:
 *                   $ref: '#/components/schemas/Produit'
 *       404:
 *         description: Produit introuvable
 */
router.put(
  "/:id",
  uploadSingle("image"),
  validate(updateProduitSchema),
  produitController.update
);

/**
 * @swagger
 * /api/produits/{id}:
 *   delete:
 *     summary: Supprimer un produit
 *     tags: [Produits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     responses:
 *       200:
 *         description: Produit supprimé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *       404:
 *         description: Produit introuvable
 */
router.delete("/:id", validate(produitIdSchema), produitController.delete);

/**
 * @swagger
 * /api/produits/{id}/increment:
 *   patch:
 *     summary: Incrémenter la quantité en stock d'un produit
 *     tags: [Produits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StockUpdateInput'
 *           example:
 *             quantite: 10
 *     responses:
 *       200:
 *         description: Stock incrémenté avec succès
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
 *                   example: "Stock incrémenté de 10 unités"
 *                 data:
 *                   $ref: '#/components/schemas/Produit'
 *       404:
 *         description: Produit introuvable
 */
router.patch(
  "/:id/increment",
  validate(stockUpdateSchema),
  produitController.incrementStock
);

/**
 * @swagger
 * /api/produits/{id}/decrement:
 *   patch:
 *     summary: Décrémenter la quantité en stock d'un produit
 *     description: |
 *       Réduit le stock du produit de la quantité indiquée.
 *       **Règle métier** : si la quantité à décrémenter dépasse le stock disponible,
 *       l'opération est refusée avec un HTTP 400.
 *     tags: [Produits]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/idParam'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StockUpdateInput'
 *           example:
 *             quantite: 5
 *     responses:
 *       200:
 *         description: Stock décrémenté avec succès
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
 *                   example: "Stock décrémenté de 5 unités"
 *                 data:
 *                   $ref: '#/components/schemas/Produit'
 *       400:
 *         description: Stock insuffisant
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               success: false
 *               message: "Stock insuffisant. Stock actuel : 3, quantité demandée : 5"
 *       404:
 *         description: Produit introuvable
 */
router.patch(
  "/:id/decrement",
  validate(stockUpdateSchema),
  produitController.decrementStock
);

export default router;
