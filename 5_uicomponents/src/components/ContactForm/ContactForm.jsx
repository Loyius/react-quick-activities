import { use, useState } from "react";
import styles from "./ContactForm.module.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulário enviado", formData);
    alert("Mensagem enviada com Sucesso");
    setFormData({ nome: "", email: "", mensagem: "" });
  };

  return (
    <>
      <form action="" className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="nome"
          placeholder="Nome"
          className={styles.input}
          value={formData.nome}
          onChange={handleChange}
          required="true"
        />

        <input
          type="text"
          name="email"
          placeholder="E-mail"
          className={styles.input}
          value={formData.email}
          onChange={handleChange}
          required="true"
        />
        <textarea
          name="mensagem"
          placeholder="Mensagem"
          className={styles.textarea}
          value={formData.mensagem}
          onChange={handleChange}
          required="true"
        ></textarea>

        <button type="submit" className={styles.button}>
          Enviar
        </button>
      </form>
    </>
  );
};

export default ContactForm;
