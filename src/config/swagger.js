import { env } from "./env.js";

export const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Gestion des Approvisionnements",
      version: "1.0.0",
      description:
        "API RESTful pour la gestion des approvisionnements d'une boutique. Gère les fournisseurs, produits et approvisionnements.",
      contact: {
        name: "Licence 3 Génie Logiciel — ESP 221",
      },
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}`,
        description: "Serveur de développement",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        // ─── Communs ──────────────────────────────────────────
        Error: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string", example: "Erreur de validation" },
          },
        },
        Success: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Opération réussie" },
          },
        },

        // ─── Auth ─────────────────────────────────────────────
        RegisterInput: {
          type: "object",
          required: ["nom", "email", "password"],
          properties: {
            nom: { type: "string", example: "Amadou Diallo" },
            email: { type: "string", format: "email", example: "amadou@esp.sn" },
            password: { type: "string", minLength: 6, example: "Secret123!" },
          },
        },
        LoginInput: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", format: "email", example: "amadou@esp.sn" },
            password: { type: "string", example: "Secret123!" },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string", example: "Connexion réussie" },
            data: {
              type: "object",
              properties: {
                user: { $ref: "#/components/schemas/User" },
                accessToken: { type: "string", example: "eyJhbGciOiJIUzI1..." },
                refreshToken: { type: "string", example: "eyJhbGciOiJIUzI1..." },
              },
            },
          },
        },
        User: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            nom: { type: "string", example: "Amadou Diallo" },
            email: { type: "string", format: "email" },
            createdAt: { type: "string", format: "date-time" },
          },
        },

        // ─── Fournisseur ──────────────────────────────────────
        Fournisseur: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            nom: { type: "string", example: "SONATEL Distribution" },
            telephone: { type: "string", example: "+221771234567" },
            adresse: { type: "string", example: "Rue 10, Dakar" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        FournisseurInput: {
          type: "object",
          required: ["nom", "telephone", "adresse"],
          properties: {
            nom: { type: "string", example: "SONATEL Distribution" },
            telephone: { type: "string", example: "+221771234567" },
            adresse: { type: "string", example: "Rue 10, Dakar" },
          },
        },

        // ─── Produit ──────────────────────────────────────────
        Produit: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            libelle: { type: "string", example: "Riz Brisé 25kg" },
            prixUnitaire: { type: "number", format: "float", example: 15000 },
            quantiteStock: { type: "integer", example: 100 },
            imageUrl: { type: "string", nullable: true, example: "https://res.cloudinary.com/..." },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        ProduitInput: {
          type: "object",
          required: ["libelle", "prixUnitaire"],
          properties: {
            libelle: { type: "string", example: "Riz Brisé 25kg" },
            prixUnitaire: { type: "number", example: 15000 },
            quantiteStock: { type: "integer", default: 0, example: 100 },
            image: { type: "string", format: "binary", description: "Image du produit (multipart/form-data)" },
          },
        },
        StockUpdateInput: {
          type: "object",
          required: ["quantite"],
          properties: {
            quantite: { type: "integer", minimum: 1, example: 10 },
          },
        },

        // ─── Approvisionnement ────────────────────────────────
        Approvisionnement: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            date: { type: "string", format: "date-time" },
            quantite: { type: "integer", example: 50 },
            fournisseurId: { type: "string", format: "uuid" },
            produitId: { type: "string", format: "uuid" },
            fournisseur: { $ref: "#/components/schemas/Fournisseur" },
            produit: { $ref: "#/components/schemas/Produit" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        ApprovisionnementInput: {
          type: "object",
          required: ["date", "quantite", "fournisseurId", "produitId"],
          properties: {
            date: { type: "string", format: "date-time", example: "2024-11-15T08:00:00.000Z" },
            quantite: { type: "integer", minimum: 1, example: 50 },
            fournisseurId: { type: "string", format: "uuid", example: "uuid-fournisseur" },
            produitId: { type: "string", format: "uuid", example: "uuid-produit" },
          },
        },
      },

      // ─── Paramètres réutilisables ──────────────────────────
      parameters: {
        idParam: {
          in: "path",
          name: "id",
          required: true,
          schema: { type: "string", format: "uuid" },
          description: "Identifiant unique (UUID)",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.js"],
};
