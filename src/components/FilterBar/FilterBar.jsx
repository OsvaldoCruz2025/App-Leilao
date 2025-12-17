import styles from "./FilterBar.module.css";

export default function FilterBar({ setFilter }) {
  return (
    <div className={styles.filterBar}>
      <button onClick={() => setFilter("todos")}>Todos</button>
      <button onClick={() => setFilter("casa")}>Casas</button>
      <button onClick={() => setFilter("carro")}>Carros</button>
      <button onClick={() => setFilter("item")}>Itens</button>
    </div>
  );
}
