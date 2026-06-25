

import React, { useState } from "react";

export default function App() {
  const [country, setCountry] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    if (!country) return;

    setLoading(true);

    try {
      const res = await fetch(
        `https://disease.sh/v3/covid-19/countries/${country}`
      );

      const result = await res.json();
      setData(result);
    } catch (error) {
      alert("Country Not Found");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a,#06b6d4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
        padding: "20px"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(15px)",
          borderRadius: "25px",
          padding: "30px",
          color: "white",
          textAlign: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)"
        }}
      >
        <h1 style={{ fontSize: "2.5rem" }}>
          🌍 COVID Health Tracker
        </h1>

        <p>Real-Time Country Health Statistics</p>

        <div style={{ marginTop: "25px" }}>
          <input
            type="text"
            placeholder="Enter Country Name"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            style={{
              padding: "15px",
              width: "70%",
              borderRadius: "12px",
              border: "none",
              fontSize: "16px"
            }}
          />

          <button
            onClick={getData}
            style={{
              marginLeft: "10px",
              padding: "15px 25px",
              border: "none",
              borderRadius: "12px",
              background: "#22c55e",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Search
          </button>
        </div>

        {loading && (
          <h2 style={{ marginTop: "20px" }}>Loading...</h2>
        )}

        {data && (
          <div style={{ marginTop: "30px" }}>
            <img
              src={data.countryInfo.flag}
              alt="flag"
              style={{
                width: "120px",
                borderRadius: "10px"
              }}
            />

            <h2 style={{ marginTop: "15px" }}>
              {data.country}
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
                gap: "15px",
                marginTop: "25px"
              }}
            >
              <div
                style={{
                  background: "#3b82f6",
                  padding: "20px",
                  borderRadius: "15px"
                }}
              >
                <h3>Total Cases</h3>
                <h2>{data.cases.toLocaleString()}</h2>
              </div>

              <div
                style={{
                  background: "#22c55e",
                  padding: "20px",
                  borderRadius: "15px"
                }}
              >
                <h3>Recovered</h3>
                <h2>{data.recovered.toLocaleString()}</h2>
              </div>

              <div
                style={{
                  background: "#ef4444",
                  padding: "20px",
                  borderRadius: "15px"
                }}
              >
                <h3>Deaths</h3>
                <h2>{data.deaths.toLocaleString()}</h2>
              </div>

              <div
                style={{
                  background: "#f59e0b",
                  padding: "20px",
                  borderRadius: "15px"
                }}
              >
                <h3>Active</h3>
                <h2>{data.active.toLocaleString()}</h2>
              </div>
            </div>

            <div
              style={{
                marginTop: "25px",
                padding: "15px",
                borderRadius: "12px",
                fontWeight: "bold",
                background:
                  data.cases > 10000000
                    ? "#dc2626"
                    : "#16a34a"
              }}
            >
              {data.cases > 10000000
                ? "⚠️ High Risk Country"
                : "✅ Safe Risk Level"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
