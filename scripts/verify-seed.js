import Database from 'better-sqlite3';
const db = new Database('./data/vetcare.db');
const c = db.prepare("SELECT COUNT(*) as c FROM users WHERE role='CLIENT'").get();
const p = db.prepare('SELECT COUNT(*) as c FROM pets').get();
console.log('Clientes:', c.c, '| Mascotas:', p.c);
const sample = db.prepare("SELECT u.name, p.name as pet_name, p.species FROM users u JOIN pets p ON p.user_id = u.id WHERE u.role='CLIENT' ORDER BY u.id DESC LIMIT 5").all();
console.log('\nÚltimos 5:');
sample.forEach(r => console.log(`  ${r.name} → ${r.pet_name} (${r.species})`));
db.close();
