import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, '../data/vetcare.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const hashPassword = (pw) => bcrypt.hashSync(pw, 12);

const nombres = [
  'Ana López', 'Pedro Martínez', 'Lucía Hernández', 'Jorge Ramírez', 'Sofía García',
  'Miguel Ángel Torres', 'Valentina Cruz', 'Fernando Díaz', 'Camila Morales', 'Diego Sánchez',
  'Isabella Flores', 'Andrés Vargas', 'Mariana Reyes', 'Roberto Jiménez', 'Gabriela Ruiz',
  'Carlos Mendoza', 'Daniela Ortiz', 'Alejandro Castillo', 'Paula Guerrero', 'Luis Romero',
  'Fernanda Navarro', 'Eduardo Ramos', 'Natalia Peña', 'Sergio Delgado', 'Adriana Aguilar',
  'Raúl Vega', 'Mónica Herrera', 'Javier Medina', 'Elena Molina', 'Óscar Domínguez',
  'Claudia Suárez', 'Ignacio Álvarez', 'Patricia Guzmán', 'Manuel Castro', 'Lorena Contreras',
  'Ricardo Silva', 'Karla Espinoza', 'Emilio Fuentes', 'Verónica Cordero', 'Tomás Salazar',
  'Paola Ríos', 'Arturo Sandoval', 'Catalina Paredes', 'Francisco Lara', 'Beatriz Campos',
  'Hugo Valdez', 'Sandra Estrada', 'Iván Rojas', 'Teresa Montes', 'Guillermo Pacheco'
];

const mascotas = [
  { name: 'Max', species: 'Perro', breed: 'Labrador Retriever', age: 3, weight: 28.5 },
  { name: 'Luna', species: 'Gato', breed: 'Siamés', age: 2, weight: 4.2 },
  { name: 'Rocky', species: 'Perro', breed: 'Pastor Alemán', age: 5, weight: 34.0 },
  { name: 'Mimi', species: 'Gato', breed: 'Persa', age: 4, weight: 5.1 },
  { name: 'Toby', species: 'Perro', breed: 'Golden Retriever', age: 2, weight: 30.0 },
  { name: 'Coco', species: 'Perro', breed: 'Chihuahua', age: 6, weight: 2.8 },
  { name: 'Nala', species: 'Gato', breed: 'Maine Coon', age: 3, weight: 6.5 },
  { name: 'Bruno', species: 'Perro', breed: 'Bulldog Francés', age: 4, weight: 12.3 },
  { name: 'Pelusa', species: 'Gato', breed: 'Angora', age: 1, weight: 3.8 },
  { name: 'Thor', species: 'Perro', breed: 'Rottweiler', age: 3, weight: 40.2 },
  { name: 'Simba', species: 'Gato', breed: 'Bengalí', age: 2, weight: 5.0 },
  { name: 'Estrella', species: 'Perro', breed: 'Poodle', age: 7, weight: 8.5 },
  { name: 'Pikachu', species: 'Hamster', breed: 'Sirio', age: 1, weight: 0.15 },
  { name: 'Bobby', species: 'Perro', breed: 'Beagle', age: 4, weight: 11.0 },
  { name: 'Kitty', species: 'Gato', breed: 'Ragdoll', age: 3, weight: 5.8 },
  { name: 'Rex', species: 'Perro', breed: 'Dóberman', age: 2, weight: 35.0 },
  { name: 'Mía', species: 'Gato', breed: 'Abisinio', age: 5, weight: 4.0 },
  { name: 'Firulais', species: 'Perro', breed: 'Mestizo', age: 3, weight: 15.0 },
  { name: 'Canela', species: 'Perro', breed: 'Cocker Spaniel', age: 6, weight: 13.5 },
  { name: 'Rayito', species: 'Ave', breed: 'Periquito', age: 2, weight: 0.03 },
  { name: 'Duque', species: 'Perro', breed: 'Gran Danés', age: 4, weight: 55.0 },
  { name: 'Princesa', species: 'Gato', breed: 'Sphynx', age: 3, weight: 3.5 },
  { name: 'Manchas', species: 'Perro', breed: 'Dálmata', age: 2, weight: 24.0 },
  { name: 'Bigotes', species: 'Gato', breed: 'Europeo', age: 8, weight: 5.5 },
  { name: 'Sparky', species: 'Perro', breed: 'Jack Russell', age: 3, weight: 7.0 },
  { name: 'Cotton', species: 'Conejo', breed: 'Holland Lop', age: 2, weight: 1.8 },
  { name: 'Nina', species: 'Perro', breed: 'Schnauzer', age: 5, weight: 9.0 },
  { name: 'Tigre', species: 'Gato', breed: 'Atigrado', age: 4, weight: 4.8 },
  { name: 'Sasha', species: 'Perro', breed: 'Husky Siberiano', age: 3, weight: 22.0 },
  { name: 'Lola', species: 'Perro', breed: 'Yorkshire', age: 6, weight: 3.2 },
  { name: 'Pancho', species: 'Perro', breed: 'Boxer', age: 4, weight: 28.0 },
  { name: 'Whiskers', species: 'Gato', breed: 'British Shorthair', age: 2, weight: 5.3 },
  { name: 'Motas', species: 'Perro', breed: 'Shih Tzu', age: 5, weight: 6.0 },
  { name: 'Oliver', species: 'Gato', breed: 'Scottish Fold', age: 3, weight: 4.5 },
  { name: 'Lucky', species: 'Perro', breed: 'Border Collie', age: 2, weight: 18.0 },
  { name: 'Nemo', species: 'Pez', breed: 'Goldfish', age: 1, weight: 0.05 },
  { name: 'Benito', species: 'Perro', breed: 'Pug', age: 4, weight: 8.0 },
  { name: 'Michi', species: 'Gato', breed: 'Birmano', age: 6, weight: 5.7 },
  { name: 'Botas', species: 'Perro', breed: 'San Bernardo', age: 3, weight: 62.0 },
  { name: 'Peludo', species: 'Perro', breed: 'Chow Chow', age: 5, weight: 25.0 },
  { name: 'Copito', species: 'Conejo', breed: 'Rex', age: 1, weight: 2.0 },
  { name: 'Zeus', species: 'Perro', breed: 'Pitbull', age: 3, weight: 30.0 },
  { name: 'Clarita', species: 'Ave', breed: 'Canario', age: 2, weight: 0.02 },
  { name: 'Kira', species: 'Perro', breed: 'Akita Inu', age: 4, weight: 32.0 },
  { name: 'Salem', species: 'Gato', breed: 'Bombay', age: 3, weight: 4.3 },
  { name: 'Draco', species: 'Reptil', breed: 'Gecko Leopardo', age: 2, weight: 0.07 },
  { name: 'Chispas', species: 'Perro', breed: 'Weimaraner', age: 5, weight: 30.0 },
  { name: 'Oreo', species: 'Gato', breed: 'Tuxedo', age: 1, weight: 3.0 },
  { name: 'Brandy', species: 'Perro', breed: 'Basset Hound', age: 7, weight: 25.0 },
  { name: 'Bolita', species: 'Hamster', breed: 'Roborovski', age: 1, weight: 0.03 },
];

const insertUser = db.prepare(
  'INSERT INTO users (name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, ?)'
);
const insertPet = db.prepare(
  'INSERT INTO pets (user_id, name, species, breed, age, weight) VALUES (?, ?, ?, ?, ?, ?)'
);

const telefonos = () => `55${String(Math.floor(Math.random() * 90000000 + 10000000))}`;
const colonias = [
  'Col. Centro', 'Col. Roma Norte', 'Col. Condesa', 'Col. Polanco', 'Col. Del Valle',
  'Col. Narvarte', 'Col. Coyoacán', 'Col. San Ángel', 'Col. Juárez', 'Col. Santa Fe',
  'Col. Lindavista', 'Col. Anzures', 'Col. Doctores', 'Col. Reforma', 'Col. Escandón'
];

const pw = hashPassword('cliente123');

console.log('Insertando 50 clientes con sus mascotas...\n');

const insertAll = db.transaction(() => {
  for (let i = 0; i < 50; i++) {
    const nombre = nombres[i];
    const email = nombre.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '.') + '@email.com';
    const phone = telefonos();
    const address = `Calle ${Math.floor(Math.random() * 200 + 1)} #${Math.floor(Math.random() * 500 + 1)}, ${colonias[Math.floor(Math.random() * colonias.length)]}`;

    const result = insertUser.run(nombre, email, pw, phone, address, 'CLIENT');
    const userId = result.lastInsertRowid;

    const pet = mascotas[i];
    insertPet.run(userId, pet.name, pet.species, pet.breed, pet.age, pet.weight);

    console.log(`  ✅ ${nombre} → 🐾 ${pet.name} (${pet.species} - ${pet.breed})`);
  }
});

insertAll();

console.log('\n🎉 ¡50 clientes y 50 mascotas insertados exitosamente!');
db.close();
