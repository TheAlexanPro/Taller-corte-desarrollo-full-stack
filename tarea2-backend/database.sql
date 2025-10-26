CREATE DATABASE IF NOT EXISTS panini_db;
USE panini_db;

CREATE TABLE equipos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pais VARCHAR(100) NOT NULL,
  confederacion VARCHAR(50) NOT NULL,
  campeonatos INT DEFAULT 0,
  escudo_url VARCHAR(255)
);

CREATE TABLE jugadores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad INT NOT NULL,
  imagen_url VARCHAR(255),
  dribbling INT NOT NULL,
  velocidad INT NOT NULL,
  regate INT NOT NULL,
  fuerza INT NOT NULL,
  pase INT NOT NULL,
  equipo_id INT,
  FOREIGN KEY (equipo_id) REFERENCES equipos(id)
);