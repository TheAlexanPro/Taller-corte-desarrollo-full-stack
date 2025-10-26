CREATE DATABASE IF NOT EXISTS cards_db;
USE cards_db;
CREATE TABLE tipos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL
);
CREATE TABLE ciudades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);
CREATE TABLE cartas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  nivel_poder INT NOT NULL,
  tipo_id INT,
  ciudad_id INT,
  imagen_url VARCHAR(255),
  FOREIGN KEY (tipo_id) REFERENCES tipos(id),
  FOREIGN KEY (ciudad_id) REFERENCES ciudades(id)
);