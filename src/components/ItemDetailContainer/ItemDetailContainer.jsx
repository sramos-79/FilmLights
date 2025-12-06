import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { getProductById } from "../../services/products";

export const ItemDetailContainer = () => {
    const [detail, setDetail] = useState({});
    const {id} = useParams();

    useEffect(() => {
        getProductById(id)
        .then((data) => {
            if(data){
              setDetail(data);
            }else{
              throw new Error("No encontrado");
            }
        })    
        .catch((err) => {
        console.log(err);
      });
    }, [id]);

 return (
    <main className="detail-container">
      {Object.keys(detail).length ? (
        <ItemDetail detail={detail} />
      ) : (
        <p >Cargando...</p>
      )}
    </main>
 );

};