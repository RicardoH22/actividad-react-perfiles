import React from 'react';
import Perfiles from './componentes/Perfiles';
import './App.css';

import foto1 from './img/1.jpg';
import foto2 from './img/2.jpg';
import foto3 from './img/3.avif';

function App() {
  return (
    <div>
      <div className="text-center mb-5">
    <h1 className="display-4 fw-bold" 
    style={{ color: "#070707" }}>
      
       Tech Solutions Team
    </h1>

    <p className="lead text-muted mx-auto" style={{ maxWidth: "900px" }}>
      Somos un equipo multidisciplinario dedicado al desarrollo de
      aplicaciones web innovadoras, combinando diseño, programación y
      experiencia de usuario para crear soluciones digitales de alta calidad.
    </p>
  </div>

      <Perfiles
        foto={foto1}
        nombre="Gisele Smith"
        cargo="Web Developer y UI-UX Designer"
        descripcion="Profesional con más de 5 años de experiencia en el desarrollo de aplicaciones web modernas. Especializada en React, Bootstrap y diseño de interfaces intuitivas. Ha participado en proyectos de comercio electrónico, plataformas educativas y sistemas empresariales, enfocándose siempre en la experiencia del usuario y la accesibilidad"
        color="#FFF3E0"
      />

      <Perfiles
        foto={foto2}
        nombre="Carlos Pérez"
        cargo="Frontend Developer"
        descripcion="Desarrollador frontend apasionado por la creación de interfaces dinámicas y responsivas. Domina JavaScript, React y CSS avanzado. Cuenta con experiencia integrando APIs REST y optimizando el rendimiento de aplicaciones web para ofrecer una experiencia fluida a los usuarios."
        color="#F3E5F5"
      />

      <Perfiles
        foto={foto3}
        nombre="Ana Rodríguez"
        cargo="Diseñadora UX"
        descripcion="Diseñadora especializada en experiencia e interfaz de usuario. Experta en la creación de wireframes, prototipos interactivos y estudios de usabilidad. Su objetivo es transformar necesidades de negocio en soluciones visuales atractivas, funcionales y centradas en el usuario."
        color="#FCE4EC"
      />

    </div>
  );
}

export default App;