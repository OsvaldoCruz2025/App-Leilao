import styles from "./Header.module.css";
import logo from "../../assets/images/logo.png"
import FilterBar from "../../components/FilterBar/FilterBar";

export default function Header({setFilter}) {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <img className={styles.logo} src={logo} />
        <h1>Leilões Online</h1>
      </div>
      <p>Casas • Carros • Itens</p>
      <FilterBar setFilter={setFilter} />
    </header>
  );
}
