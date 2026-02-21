import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, '../data/vetcare.db');
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL, phone TEXT DEFAULT '', address TEXT DEFAULT '',
    role TEXT DEFAULT 'CLIENT', created_at DATETIME DEFAULT CURRENT_TIMESTAMP, updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS pets (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, name TEXT NOT NULL,
    species TEXT NOT NULL, breed TEXT DEFAULT '', age INTEGER DEFAULT 0, weight REAL DEFAULT 0,
    photo_url TEXT DEFAULT '', created_at DATETIME DEFAULT CURRENT_TIMESTAMP, updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
  CREATE TABLE IF NOT EXISTS medical_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT, pet_id INTEGER NOT NULL, type TEXT DEFAULT 'NOTE',
    title TEXT NOT NULL, description TEXT DEFAULT '', file_url TEXT DEFAULT '', date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE
  );
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, description TEXT DEFAULT '',
    price REAL NOT NULL, duration_min INTEGER DEFAULT 30, active INTEGER DEFAULT 1
  );
  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, pet_id INTEGER NOT NULL,
    service_id INTEGER NOT NULL, date_time DATETIME NOT NULL, status TEXT DEFAULT 'PENDING',
    notes TEXT DEFAULT '', created_at DATETIME DEFAULT CURRENT_TIMESTAMP, updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id)
  );
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, slug TEXT UNIQUE NOT NULL, image_url TEXT DEFAULT ''
  );
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT, category_id INTEGER NOT NULL, name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL, description TEXT DEFAULT '', price REAL NOT NULL, stock INTEGER DEFAULT 0,
    image_url TEXT DEFAULT '', active INTEGER DEFAULT 1, created_at DATETIME DEFAULT CURRENT_TIMESTAMP, updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, total REAL NOT NULL,
    status TEXT DEFAULT 'PENDING', shipping_address TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER NOT NULL, product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL, unit_price REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE, FOREIGN KEY (product_id) REFERENCES products(id)
  );
`);

// Seed data
const userCount = db.prepare('SELECT COUNT(*) as c FROM users').get();
if (userCount.c === 0) {
    console.log('Seeding database...');

    const adminHash = bcrypt.hashSync('admin123', 12);
    const clientHash = bcrypt.hashSync('cliente123', 12);

    db.prepare('INSERT INTO users (name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, ?)').run('Dr. Carlos Admin', 'admin@vetcare.com', adminHash, '555-0100', 'Clinica VetCare, Calle Principal #123', 'ADMIN');
    db.prepare('INSERT INTO users (name, email, password, phone, address, role) VALUES (?, ?, ?, ?, ?, ?)').run('Maria Garcia', 'cliente@ejemplo.com', clientHash, '555-0200', 'Av. Reforma #456, Ciudad', 'CLIENT');

    const insertService = db.prepare('INSERT INTO services (name, description, price, duration_min) VALUES (?, ?, ?, ?)');
    insertService.run('Consulta General', 'Revisión médica general para tu mascota', 500, 30);
    insertService.run('Vacunación', 'Aplicación de vacunas según calendario', 350, 20);
    insertService.run('Cirugía Menor', 'Procedimientos quirúrgicos menores', 2500, 90);
    insertService.run('Baño y Estética', 'Baño, corte de pelo y arreglo de uñas', 400, 60);
    insertService.run('Urgencia', 'Atención de emergencia veterinaria', 800, 45);
    insertService.run('Desparasitación', 'Tratamiento contra parásitos', 300, 15);
    insertService.run('Limpieza Dental', 'Profilaxis dental profesional', 1200, 60);

    db.prepare('INSERT INTO pets (user_id, name, species, breed, age, weight) VALUES (?, ?, ?, ?, ?, ?)').run(2, 'Luna', 'Perro', 'Golden Retriever', 3, 28.5);
    db.prepare('INSERT INTO pets (user_id, name, species, breed, age, weight) VALUES (?, ?, ?, ?, ?, ?)').run(2, 'Mishi', 'Gato', 'Siamés', 2, 4.2);

    const insertRecord = db.prepare('INSERT INTO medical_records (pet_id, type, title, description) VALUES (?, ?, ?, ?)');
    insertRecord.run(1, 'VACCINE', 'Vacuna Antirrábica', 'Aplicación anual de vacuna antirrábica');
    insertRecord.run(1, 'TREATMENT', 'Desparasitación', 'Tratamiento trimestral contra parásitos');
    insertRecord.run(2, 'VACCINE', 'Triple Felina', 'Vacuna triple felina anual');

    const insertCategory = db.prepare('INSERT INTO categories (name, slug) VALUES (?, ?)');
    insertCategory.run('Alimentos', 'alimentos');
    insertCategory.run('Medicamentos', 'medicamentos');
    insertCategory.run('Accesorios', 'accesorios');
    insertCategory.run('Higiene', 'higiene');

    const insertProduct = db.prepare('INSERT INTO products (category_id, name, slug, description, price, stock) VALUES (?, ?, ?, ?, ?, ?)');
    insertProduct.run(1, 'Croquetas Premium Perro 15kg', 'croquetas-premium-perro-15kg', 'Alimento premium para perros adultos de todas las razas. Rico en proteínas y nutrientes esenciales.', 899.99, 25);
    insertProduct.run(1, 'Croquetas Gato Adulto 10kg', 'croquetas-gato-adulto-10kg', 'Alimento balanceado para gatos adultos. Fórmula con omega 3 y 6.', 649.99, 18);
    insertProduct.run(1, 'Alimento Húmedo Perro Pack 6', 'alimento-humedo-perro-pack-6', 'Pack de 6 latas de alimento húmedo premium para perros.', 329.99, 30);
    insertProduct.run(2, 'Desparasitante Oral', 'desparasitante-oral', 'Tabletas desparasitantes para perros y gatos. Amplio espectro.', 189.99, 40);
    insertProduct.run(2, 'Vitaminas Multivitamínicas', 'vitaminas-multivitaminicas', 'Suplemento multivitamínico para mascotas. Fortalece huesos y pelaje.', 259.99, 35);
    insertProduct.run(3, 'Collar Antipulgas Ajustable', 'collar-antipulgas', 'Collar antipulgas y garrapatas de larga duración (8 meses).', 349.99, 20);
    insertProduct.run(3, 'Cama Ortopédica Grande', 'cama-ortopedica-grande', 'Cama ortopédica con espuma de memoria para mascotas grandes.', 1299.99, 8);
    insertProduct.run(3, 'Juguete Interactivo Kong', 'juguete-kong', 'Juguete interactivo rellenable para perros. Material ultra resistente.', 299.99, 15);
    insertProduct.run(4, 'Shampoo Medicado', 'shampoo-medicado', 'Shampoo medicado para pieles sensibles. Alivia comezón.', 199.99, 22);
    insertProduct.run(4, 'Kit de Limpieza Dental', 'kit-limpieza-dental', 'Kit completo con cepillo y pasta dental para mascotas.', 149.99, 28);

    // Sample appointment for tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0);
    db.prepare('INSERT INTO appointments (user_id, pet_id, service_id, date_time, status, notes) VALUES (?, ?, ?, ?, ?, ?)').run(2, 1, 1, tomorrow.toISOString(), 'CONFIRMED', 'Revisión de rutina anual');

    console.log('Database seeded!');
    console.log('Admin: admin@vetcare.com / admin123');
    console.log('Client: cliente@ejemplo.com / cliente123');
}

db.close();
console.log('Done!');
