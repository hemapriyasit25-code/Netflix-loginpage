import React, { useRef } from "react";
import Moviecard from "./Moviecard.jsx";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function MovieRow({ title, movies }) {
  const rowRef = useRef();
  const scrollLeft = () => rowRef.current.scrollBy({ left: -320, behavior: "smooth" });
  const scrollRight = () => rowRef.current.scrollBy({ left: 320, behavior: "smooth" });


  return (
    <div style =
          {{ 
              marginTop: "40px", 
              position: "relative" 
          }}>
      <h3 style = 
           {{ 
              marginBottom: "10px" 
            }}>{title}
      </h3>

      {/* Scrollable row with fade edges */}
      <div style={{ position: "relative" }}>
        {/* Fade edges */}
        <div style = 
             {{
                 position: "absolute",
                 left: 0,
                 top: 0,
                 bottom: 0,
                 width: "80px",
                 background: "linear-gradient(to right, black, transparent)",
                 pointerEvents: "none",
                 zIndex: 2
             }}/>
        <div style = 
              {{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: "80px",
                  background: "linear-gradient(to left, black, transparent)",
                  pointerEvents: "none",
                  zIndex: 2
              }}/>

        {/* Scrollable row */}
        <div ref={rowRef}
             style = 
              {{
                 display: "flex",
                 gap: "20px",
                 overflowX: "auto",
                 scrollBehavior: "smooth",
                 paddingBottom: "10px",
                 scrollbarWidth: "none", 
                 msOverflowStyle: "none", 
                 paddingBottom:'50px'
               }}
          className="scroll-row">
          {movies.map((img, idx) => (
            <Moviecard key={idx} image={img} />
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick = {scrollLeft}
          style =
          {{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0,0,0,0.5)",
            border: "none",
            borderRadius: "50%",
            color: "white",
            cursor: "pointer",
            padding: "10px",
            zIndex: 5,
          }}>
          <FaChevronLeft />
        </button>

        <button
          onClick = {scrollRight}
          style =
          {{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0,0,0,0.5)",
            border: "none",
            borderRadius: "50%",
            color: "white",
            cursor: "pointer",
            padding: "10px",
            zIndex: 5,
          }}>
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

export default MovieRow;
