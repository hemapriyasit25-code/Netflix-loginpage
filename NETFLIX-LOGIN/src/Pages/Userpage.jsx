import React from "react";
import MovieRow from "../Components/MovieRow.jsx";
import new1 from '../assets/new-img1.jpg';
import new2 from '../assets/new-img2.jpg';
import new3 from '../assets/new-img3.jpg';
import new4 from '../assets/new-img4.jpg';
import img1 from "../assets/inter-img1.jpg";
import img2 from "../assets/inter-img2.jpg";
import img3 from "../assets/inter-img3.jpg";
import img4 from "../assets/inter-img4.jpg";
import img5 from "../assets/inter-img5.jpg";
import img6 from "../assets/inter-img6.jpg";
import img7 from "../assets/inter-img7.jpg";
import img8 from "../assets/inter-img8.jpg";
import act1 from '../assets/act-img1.jpg';
import act2 from '../assets/act-img2.jpg';
import act3 from '../assets/act-img3.jpg';
import act4 from '../assets/act-img4.jpg';
import act5 from '../assets/act-img5.jpg';
import act6 from '../assets/act-img6.jpg';
import act7 from '../assets/act-img7.jpg';
import act8 from '../assets/act-img8.jpg';
import ani1 from '../assets/ani-img1.jpg';
import ani2 from '../assets/ani-img2.jpg';
import ani3 from '../assets/ani-img3.jpg';
import ani4 from '../assets/ani-img4.jpg';
import ani5 from '../assets/ani-img5.jpg';
import ani6 from '../assets/ani-img6.jpg';
import ani7 from '../assets/ani-img7.jpg';
import ani8 from '../assets/ani-img8.jpg';
import ani9 from '../assets/ani-img9.jpg';
import ind1 from '../assets/ind-img1.jpg';
import ind2 from '../assets/ind-img2.jpg';
import ind3 from '../assets/ind-img3.jpg';
import ind4 from '../assets/ind-img4.jpg';
import ind5 from '../assets/ind-img5.jpg';
import ind6 from '../assets/ind-img6.jpg';
import ind7 from '../assets/ind-img7.jpg';
import ind8 from '../assets/ind-img8.jpg';



function Userpage() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "black", color: "white", padding: "30px" }}>
      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        padding: "20px 30px",
        backgroundColor: "black",
        zIndex: 10,
      }}>
        <h1 style={{ color: "red", fontSize: "40px" }}>NETFLIX</h1>
        <button
          style = 
          {{
            padding: "10px 20px",
            backgroundColor: "transparent",
            border: "1px solid white",
            borderRadius: "10px",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
          onClick = {() => { localStorage.removeItem("user"); window.location.href = "/"; }}>
          Join Now
        </button>
        <button
          style = 
          {{
            padding: "10px 20px",
            backgroundColor: "red",
            border: "none",
            borderRadius: "10px",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
          }}
          onClick = {() => { localStorage.removeItem("user"); window.location.href = "/"; }}>
          Sign Out
        </button>
      </div>

      <div style = 
            {{ 
                marginTop: "120px" 
            }}>
        <h2>Welcome User 👋 Start watching your favourite movies!</h2>
        

        {/* Movie rows */}
        <MovieRow
          title = "New on Netflix"
          movies = 
          {[
            "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SL1024_.jpg",
            new1,new2,new3,new4
          ]}/>

        <MovieRow
          title = "International Movies"
          movies = {[img1, img2, img3, img4, img5, img6, img7, img8]}/>

        <MovieRow 
           title = "Action & Adventure Movies"
           movies = {[act1,act2,act3,act4,act5,act6,act7,act8]}/>

        <MovieRow 
           title = "Anime for Beginners"
           movies = {[ani1,ani8,ani2,ani3,ani4,ani5,ani6,ani7,ani9]}/>

        <MovieRow 
           title = "Indian Movies"
           movies = {[ind7,ind5,ind2,ind3,ind8,ind6,ind4,ind1,ind8]}/>
        
      </div>
    </div>
  );
}

export default Userpage;
