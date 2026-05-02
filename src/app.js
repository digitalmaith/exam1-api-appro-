import express from "express";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

import { swaggerOptions } from "./config/swagger.js";
import {
  notFoundHandler,
  errorHandler,
} from "./middlewares/error.middleware.js";

import authRoutes from "./routes/auth.routes.js";
import fournisseurRoutes from "./routes/fournisseur.routes.js";
import produitRoutes from "./routes/produit.routes.js";
import approvisionnementRoutes from "./routes/approvisionnement.routes.js";

const app = express();

// ─── Middlewares globaux ───────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Swagger ──────────────────────────────────────────────────
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "API Approvisionnements — ESP 221",
    swaggerOptions: {
      persistAuthorization: true,
    },
  }),
);

// ─── Routes ───────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/fournisseurs", fournisseurRoutes);
app.use("/api/produits", produitRoutes);
app.use("/api/approvisionnements", approvisionnementRoutes);

// ─── Route de santé ───────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API Gestion des Approvisionnements — ESP 221",
    version: "1.0.0",
    docs: "/api-docs",
  });
});

// ─── Gestion des erreurs ──────────────────────────────────────
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
