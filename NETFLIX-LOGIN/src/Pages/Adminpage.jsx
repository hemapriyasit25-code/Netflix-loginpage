import React from "react";
import { useState, useEffect } from "react";

function Adminpage() {
      const [boxAnimate, setBoxAnimate] = useState(false); 

      useEffect(() => {
         const timer = setTimeout(() => setBoxAnimate(true), 200);
         return () => clearTimeout(timer);
       }, []);
  return (
    <div style =
           {{ 
              display: "flex", 
              height: "100vh", 
              backgroundColor: "#111" 
            }}>

  {/* SIDEBAR */}
      <div
        style = 
        {{
          width: "250px",
          backgroundColor: "#000",
          color: "white",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}>
        <h2 style = 
            {{ 
                color: "red", 
                textAlign: "center" 
              }}>ADMIN
        </h2>

        <button style = {btnStyle} 
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.93)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>Dashboard
        </button>
        <button style = {btnStyle} 
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.93)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>Users
        </button>
        <button style = {btnStyle} 
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.93)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>Movies
        </button>
        <button style = {btnStyle} 
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.93)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>Settings
        </button>

        <button
          style = 
          {{
            marginTop: "auto",
            ...btnStyle,
            backgroundColor: "red",
            fontWeight: "bold",
          }}
          onClick = {() => (window.location.href = "/")}>
          Logout
        </button>
      </div>

  {/*  MAIN CONTENT */}
      <div style = 
           {{ 
              flex: 1, 
              padding: "30px", 
              color: "white" 
            }}>
        <h1 style = 
            {{ 
                marginBottom: "20px" 
            }}>Admin Dashboard
        </h1>

        <div style = 
               {{   display: "flex", 
                    gap: "20px", 
                    marginBottom: "30px",
                    transform: boxAnimate ? "translateY(0)" : "translateY(220px)",
                    opacity: boxAnimate ? 1 : 0,
                    transition:
                            "transform 1s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.5s ease",
                }}>
          {statCard("Total Users", "320")}
          {statCard("Active Users", "289")}
          {statCard("Movies Uploaded", "140")}
          {statCard("Reports", "12")}
        </div>

        {/* USERS TABLE */}
        <h2 style = 
             {{ 
                 marginBottom: "10px" 
              }}>User List
        </h2>

        <table
          style =
          {{
            width: "100%",
            borderCollapse: "collapse",
            backgroundColor: "#1a1a1a",
            borderRadius: "12px",
            overflow: "hidden",
          }}>
          <thead style={{ backgroundColor: "#333" }}>
            <tr>
              {["ID", "Email", "Status", "Action"].map((head, i) => (
                <th
                  key={i}
                  style={{
                    ...thStyle,
                     }}>{head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {[
              { id: 1, email: "user1@gmail.com", status: "Active" },
              { id: 2, email: "user2@gmail.com", status: "Blocked" },
              { id: 3, email: "user3@gmail.com", status: "Active" },
            ].map((u) => (
              <tr key={u.id}>
                <td style = 
                     {{
                        borderBottom: "1px solid #333",
                        padding: "12px",
                        textAlign: "center",
                      }}>{u.id}
                </td>
                <td style = 
                    {{
                      borderBottom: "1px solid #333",
                      padding: "12px",
                      textAlign: "center",
                    }}>{u.email}
                </td>
                <td style = 
                    {{
                      borderBottom: "1px solid #333",
                      padding: "12px",
                      textAlign: "center",
                    }}>{u.status}
                </td>
                <td style = 
                    {{
                      borderBottom: "1px solid #333",
                      padding: "12px",
                      textAlign: "center",
                    }}>
                  <button
                    style = 
                    {{
                      padding: "5px 10px",
                      backgroundColor: "red",
                      border: "none",
                      borderRadius: "6px",
                      color: "white",
                      cursor: "pointer",
                    }}>Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/*STYLES*/

const btnStyle = 
{
  backgroundColor: "#222",
  border: "none",
  padding: "12px",
  borderRadius: "10px",
  color: "white",
  textAlign: "left",
  cursor: "pointer",
  fontSize: "16px",
};

const thStyle = 
{
  borderBottom: "1px solid #444",
  padding: "12px",
  textAlign: "center",
};

const statCard = (title, value) => (
  <div
    style = 
    {{
      backgroundColor: "#222",
      padding: "20px",
      borderRadius: "12px",
      width: "200px",
      textAlign: "center",
    }}>
    <h3 style={{ marginBottom: "10px" }}>{title}</h3>
    <h1 style={{ color: "red" }}>{value}</h1>
  </div>
);



export default Adminpage;
