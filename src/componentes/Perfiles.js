import React from 'react';

const titulo = {color: "#0d6efd"};

const Perfiles = ({ foto, nombre, cargo, descripcion, color }) => {
  return (
    
  <div className="container mt-4">
    <div className="row justify-content-center">

      <div className="col-md-9">
        <div
          className="shadow-sm p-4"
          style={{
            borderRadius: "20px",
            border: "1px solid #e0e0e0",
            backgroundColor: color
          }}
        >
          <div className="row align-items-center">

            <div className="col-md-3 text-center">
              <img
                className="rounded-circle"
                src={foto}
                alt={nombre}
                width="140"
                height="140"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className="col-md-9">
              <h2 style={titulo} className="fw-bold mb-1">
                {nombre}
              </h2>

              <h5 className="text-secondary mb-3">
                {cargo}
              </h5>

              <p className="mb-0">
                {descripcion}
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  </div>

    
  );
};

export default Perfiles;