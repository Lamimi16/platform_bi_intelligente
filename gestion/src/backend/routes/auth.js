/*const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcrypt");

// Route d'inscription
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  // Vérification des champs
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Tous les champs sont requis" });
  }

  try {
    // Crypter le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insérer dans la base
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, hashedPassword], (err, result) => {
      if (err) {
        console.error("Erreur MySQL :", err);
        return res.status(500).json({ message: "Erreur serveur" });
      }
      res.status(201).json({ message: "Utilisateur créé avec succès ✅" });
    });

  } catch (err) {
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
});

module.exports = router;
*/







const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcrypt");

// Route d'inscription
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Tous les champs sont requis" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, hashedPassword], (err, result) => {
      if (err) {
        console.error("Erreur MySQL :", err);
        return res.status(500).json({ message: "Erreur serveur" });
      }
      res.status(201).json({ message: "Utilisateur créé avec succès" });
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
});

module.exports = router;
