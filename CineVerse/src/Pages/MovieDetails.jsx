import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const[movie, setMovie] = useEffect([]);

 useEffect(()=>{
   const fetchMovie = async () =>{
      
   }
 })





  return (
    <div>
      <h1>Movie ID: {id}</h1>
    </div>
  );
}