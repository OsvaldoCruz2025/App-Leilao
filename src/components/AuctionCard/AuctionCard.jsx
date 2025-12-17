import styles from "./AuctionCard.module.css";

export default function AuctionCard({ item }) {
  return (
    <div className={styles.card}>
      <img src={item.imagem} alt={item.titulo} className={styles.cardImg} />

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{item.titulo}</h3>

        <p className={styles.cardDesc}>{item.descricao}</p>

        <div className={styles.cardInfo}>
          <div className={styles.innerCardBody}>
            <div className={styles.priceBox}>
              <span className={styles.priceLabel}>Preço inicial:</span>
              <span className={styles.priceValue}>R$ {item.precoInicial.toLocaleString()}</span>
            </div>

            <div className={styles.timeBox}>
              <span className={styles.timeLabel}>Tempo restante:</span>
              <span className={styles.timeValue}>{item.tempoRestante}</span>
            </div>
          </div>

          <span className={styles.tag}>{item.categoria.toUpperCase()}</span>

          <button className={styles.btnLance}>Dar Lance</button>
        </div>

      </div>
    </div>
  );
}
