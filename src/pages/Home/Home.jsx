import Header from "../../components/Header";
import AuctionList from "../../components/AuctionList";
import Footer from "../../components/Footer";

export default function Home({ data }) {
  return (
    <>
      <Header />
      <AuctionList data={data} />
      <Footer />
    </>
  );
}
