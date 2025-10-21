import "./App.css";
import Clock from "./components/Clock/Clock";
import Modal from "./components/Modal/Modal";
import ContactForm from "./components/ContactForm/ContactForm";
import Accordion from "./components/Accordion/Accordion";

function App() {
  return (
    <>
      <h1>UI Components</h1>
      <Clock />
      <hr />
      <h2>Modal</h2>
      <Modal></Modal>
      <hr />

      <h2>Formulário</h2>
      <ContactForm />
      <hr />
      <h2>Acordião</h2>
      <Accordion />
    </>
  );
}

export default App;
