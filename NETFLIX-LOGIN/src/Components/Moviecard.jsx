import React from "react";

function Moviecard({ image }) {
  return (
    <div
      style={{
        width: "300px",
        height: "200px",
        backgroundColor: "#222",
        borderRadius: "10px",
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        cursor: "pointer",
        transition: "transform 0.3s ease",
        flex: "0 0 auto", 
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.07)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
    />
  );
}

export default Moviecard;
