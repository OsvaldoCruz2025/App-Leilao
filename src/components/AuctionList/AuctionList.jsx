import AuctionCard from "../AuctionCard";
import styles from "./AuctionList.module.css";


export default function AuctionList({ data }) {
  return (
    <div className={styles.auctionGrid}>
        {data.map((i) => (
          <AuctionCard key={i.id} item={i} />
        ))}
    </div>
  );
}
