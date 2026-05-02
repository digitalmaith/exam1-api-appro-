import app from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/database.js";

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log("✅ Connexion à la base de données réussie");

    app.listen(env.PORT, () => {
      console.log(`\n🚀 Serveur démarré sur http://localhost:${env.PORT}`);
      console.log(
        `📚 Documentation Swagger : http://localhost:${env.PORT}/api-docs`,
      );
      console.log(`🌍 Environnement : ${env.NODE_ENV}\n`);
    });
  } catch (error) {
    console.error("❌ Erreur au démarrage :", error.message);
    await prisma.$disconnect();
    process.exit(1);
  }
};

startServer();
