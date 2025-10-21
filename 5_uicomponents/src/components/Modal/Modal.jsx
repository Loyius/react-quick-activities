import { useState } from "react";
import styles from "./Modal.module.css";

const Modal = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <div className={styles.container}>
        <button onClick={() => setOpen(true)} className={styles.button}>
          Abrir Modal
        </button>
        {isOpen && (
          <div className={styles.modal}>
            <div className={styles.modalContent}>
              <h2>Titulo do modal</h2>
              <p>Conteúdo do modal</p>
              <button
                onClick={() => setOpen(false)}
                className={styles.closeButton}
              >
                Fechar
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Modal;
