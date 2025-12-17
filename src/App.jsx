import { useState, useEffect } from "react";
import Home from "./pages/Home";

export default function App() {
  const [filtro, setFilter] = useState("todos");
  const [data,setData] = useState([]);
  
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("auctions.json");
      if (!res.ok) {
        throw new Error(`Erro HTTP: ${res.status}`);
      }

      const data = await res.json();

      setData(data);
    } catch (ex) {
      console.error(ex);
    }
  };
  
  const filtrados =
    filtro === "todos" ? data : data.filter((item) => item.categoria === filtro);

  return (
    <>
      <Home data={filtrados} setFilter={setFilter}/>
    </>
  );
}
