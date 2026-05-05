/*import React, { useState } from "react";
import "../styles/form.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);

  const handleNameChange = (e) => {
    setName(e.target.value);
    setErrors((prev) => ({
      ...prev,
      name: e.target.value.length >= 3 ? "" : "Nom utilisateur trop court (min 3 caractères)",
    }));
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setErrors((prev) => ({
      ...prev,
      email: validateEmail(e.target.value) ? "" : "Email invalide",
    }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      password: validatePassword(e.target.value)
        ? ""
        : "Mot de passe faible (Min 8 caractères, 1 majuscule, 1 chiffre)",
    }));
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      confirmPassword:
        e.target.value === password ? "" : "Les mots de passe ne correspondent pas",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Vérification des champs vides
    if (!name || !email || !password || !confirmPassword) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    // ✅ Vérification des erreurs
    if (errors.name || errors.email || errors.password || errors.confirmPassword) {
      alert("Veuillez corriger les erreurs avant de continuer.");
      return;
    }

    alert("Inscription réussie !");
  };

  return (
    <div className="form-container">
      <h2>Créer un compte</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom d'utilisateur :</label>
          <input type="text" value={name} onChange={handleNameChange} />
          {errors.name && <p style={{ color: "red", fontSize: "13px" }}>{errors.name}</p>}
        </div>

        <div>
          <label>Email :</label>
          <input type="email" value={email} onChange={handleEmailChange} />
          {errors.email && <p style={{ color: "red", fontSize: "13px" }}>{errors.email}</p>}
        </div>

        <div>
          <label>Mot de passe :</label>
          <input type="password" value={password} onChange={handlePasswordChange} />
          {errors.password && <p style={{ color: "red", fontSize: "13px" }}>{errors.password}</p>}
        </div>

        <div>
          <label>Confirmer le mot de passe :</label>
          <input type="password" value={confirmPassword} onChange={handleConfirmPasswordChange} />
          {errors.confirmPassword && (
            <p style={{ color: "red", fontSize: "13px" }}>{errors.confirmPassword}</p>
          )}
        </div>

        <button type="submit">S'inscrire</button>
      </form>

      <div className="form-footer">
        <p>
          Vous avez déjà un compte ? <a href="/login">Se connecter</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
*/


/*import React, { useState } from "react";
import axios from "axios";
import "../styles/form.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => /^(?=.*[A-Z])(?=.*\d).{10,}$/.test(password);

  const handleUsernameChange = (e) => {
    setName(e.target.value);
    setErrors((prev) => ({
      ...prev,
      name: e.target.value.length >= 3 ? "" : "Nom utilisateur trop court (min 3 caractères)",
    }));
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setErrors((prev) => ({
      ...prev,
      email: validateEmail(e.target.value) ? "" : "Email invalide",
    }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      password: validatePassword(e.target.value)
        ? ""
        : "Mot de passe faible (Min 10 caractères, 1 majuscule, 1 chiffre)",
    }));
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      confirmPassword:
        e.target.value === password ? "" : "Les mots de passe ne correspondent pas",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Vérif erreurs locales
    if (errors.name || errors.email || errors.password || errors.confirmPassword) {
      alert("Veuillez corriger les erreurs avant de continuer.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/register", {
        name,
        email,
        password,
      });

      setMessage(res.data.message || "Inscription réussie !");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message || "Erreur lors de l'inscription ❌"
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Créer un compte</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom d'utilisateur :</label>
          <input type="text" value={name} onChange={handleUsernameChange} />
          {errors.name && <p style={{ color: "red", fontSize: "13px" }}>{errors.name}</p>}
        </div>

        <div>
          <label>Email :</label>
          <input type="email" value={email} onChange={handleEmailChange} />
          {errors.email && <p style={{ color: "red", fontSize: "13px" }}>{errors.email}</p>}
        </div>

        <div>
          <label>Mot de passe :</label>
          <input type="password" value={password} onChange={handlePasswordChange} />
          {errors.password && <p style={{ color: "red", fontSize: "13px" }}>{errors.password}</p>}
        </div>

        <div>
          <label>Confirmer le mot de passe :</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
          />
          {errors.confirmPassword && (
            <p style={{ color: "red", fontSize: "13px" }}>{errors.confirmPassword}</p>
          )}
        </div>

        <button type="submit">S'inscrire</button>
      </form>

      {message && (
        <p style={{ marginTop: "10px", color: message.includes("✅") ? "green" : "red" }}>
          {message}
        </p>
      )}

      <div className="form-footer">
        <p>
          Vous avez déjà un compte ? <a href="/login">Se connecter</a>
        </p>
      </div>
    </div>
  );
}

export default Register;*/





/*
import React, { useState } from "react";
import axios from "axios";
import "../styles/form.css";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa"; 

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: "", type: "" });

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => /^(?=.*[A-Z])(?=.*\d).{10,}$/.test(password);

  const handleUsernameChange = (e) => {
    setName(e.target.value);
    setErrors((prev) => ({
      ...prev,
      name: e.target.value.length >= 3 ? "" : "Nom trop court (min 3 caractères)",
    }));
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setErrors((prev) => ({
      ...prev,
      email: validateEmail(e.target.value) ? "" : "Email invalide",
    }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      password: validatePassword(e.target.value)
        ? ""
        : "Mot de passe faible (Min 10 caractères, 1 majuscule, 1 chiffre)",
    }));
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      confirmPassword:
        e.target.value === password ? "" : "Les mots de passe ne correspondent pas",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (errors.name || errors.email || errors.password || errors.confirmPassword) {
      setMessage({ text: "Veuillez corriger les erreurs avant de continuer.", type: "error" });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/register", {
        name,
        email,
        password,
      });

      setMessage({ text: res.data.message || "Inscription réussie ", type: "success" });
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Erreur lors de l'inscription ",
        type: "error",
      });
    }
  };

  return (
    <div className="form-container">
      <h2>Créer un compte</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom d'utilisateur :</label>
          <input type="text" value={name} onChange={handleUsernameChange} />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div>
          <label>Email :</label>
          <input type="email" value={email} onChange={handleEmailChange} />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div>
          <label>Mot de passe :</label>
          <input type="password" value={password} onChange={handlePasswordChange} />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <div>
          <label>Confirmer le mot de passe :</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
          />
          {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
        </div>

        
        {message.text && (
          <div
            className={`message-box ${message.type === "success" ? "success" : "error"}`}
          >
            {message.type === "success" ? (
              <FaCheckCircle className="icon" />
            ) : (
              <FaExclamationCircle className="icon" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <button type="submit">S'inscrire</button>
      </form>

      <div className="form-footer">
        <p>
          Vous avez déjà un compte ? <a href="/login">Se connecter</a>
        </p>
      </div>
    </div>
  );
}

export default Register;*/

















import React, { useState } from "react";
import axios from "axios";
import "../styles/form.css";
import { FaCheckCircle, FaExclamationCircle } from "react-icons/fa"; 

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: "", type: "" });

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => /^(?=.*[A-Z])(?=.*\d).{10,}$/.test(password);

  const handleUsernameChange = (e) => {
    setName(e.target.value);
    setErrors((prev) => ({
      ...prev,
      name: e.target.value.length >= 3 ? "" : "Nom trop court (min 3 caractères)",
    }));
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setErrors((prev) => ({
      ...prev,
      email: validateEmail(e.target.value) ? "" : "Email invalide",
    }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      password: validatePassword(e.target.value)
        ? ""
        : "Mot de passe faible (Min 10 caractères, 1 majuscule, 1 chiffre)",
      // if confirmPassword exists, re-validate match
      confirmPassword:
        confirmPassword && e.target.value !== confirmPassword ? "Les mots de passe ne correspondent pas" : prev.confirmPassword,
    }));
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    setErrors((prev) => ({
      ...prev,
      confirmPassword:
        e.target.value === password ? "" : "Les mots de passe ne correspondent pas",
    }));
  };

  // ---------- HERE: updated submit to block empty confirmPassword ----------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear global message
    setMessage({ text: "", type: "" });

    // Final validation: force confirmPassword presence and matches
    const newErrors = { ...errors };

    if (!confirmPassword) {
      newErrors.confirmPassword = "Veuillez confirmer le mot de passe";
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    } else {
      newErrors.confirmPassword = "";
    }

    if (!name) newErrors.name = "Le nom est requis";
    if (!email) newErrors.email = "L'email est requis";
    if (!password) newErrors.password = "Le mot de passe est requis";

    setErrors(newErrors);

    // if any error remains, do not submit
    const hasError = Object.values(newErrors).some((v) => v && v.length > 0);
    if (hasError) {
      setMessage({ text: "Veuillez corriger les erreurs avant de continuer.", type: "error" });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/register", {
        name,
        email,
        password,
      });

      setMessage({ text: res.data.message || "Inscription réussie", type: "success" });
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setErrors({});
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Erreur lors de l'inscription",
        type: "error",
      });
    }
  };
  // -----------------------------------------------------------------------

  return (
    <div className="form-container">
      <h2>Créer un compte</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom d'utilisateur :</label>
          <input type="text" value={name} onChange={handleUsernameChange} />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div>
          <label>Email :</label>
          <input type="email" value={email} onChange={handleEmailChange} />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div>
          <label>Mot de passe :</label>
          <input type="password" value={password} onChange={handlePasswordChange} />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <div>
          <label>Confirmer le mot de passe :</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
          />
          {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
        </div>

        {message.text && (
          <div
            className={`message-box ${message.type === "success" ? "success" : "error"}`}
          >
            {message.type === "success" ? (
              <FaCheckCircle className="icon" />
            ) : (
              <FaExclamationCircle className="icon" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <button type="submit">S'inscrire</button>
      </form>

      <div className="form-footer">
        <p>
          Vous avez déjà un compte ? <a href="/login">Se connecter</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
































