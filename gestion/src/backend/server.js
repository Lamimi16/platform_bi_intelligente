/*const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());


const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);


app.get("/", (req, res) => {
  res.send("Backend API OK ✅");
});


app.get("/test-db", (req, res) => {
  db.query("SELECT 1 + 1 AS result", (err, rows) => {
    if (err) return res.status(500).send("Erreur MySQL");
    res.send("Connexion MySQL OK ✅ Résultat: " + rows[0].result);
  });
});

app.listen(5000, () => {
  console.log("✅ Serveur backend lancé sur http://localhost:5000");
});

*/





const express = require("express");
const cors = require("cors");
const app = express();
const authRoutes = require("./routes/auth"); // ✅ import de la route
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", authRoutes); // ✅ ici on dit que toutes les routes de auth.js commencent par /api

// Test route
app.get("/", (req, res) => {
  res.send("Serveur backend opérationnel ✅");
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
