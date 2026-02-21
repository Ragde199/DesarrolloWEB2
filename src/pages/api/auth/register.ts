import type { APIRoute } from 'astro';
import db from '../../../lib/db';
import { hashPassword } from '../../../lib/auth';

export const POST: APIRoute = async ({ request }) => {
    try {
        const { name, email, password, phone } = await request.json();
        if (!name || !email || !password) {
            return new Response(JSON.stringify({ error: 'Nombre, email y contraseña son requeridos' }), { status: 400 });
        }
        if (password.length < 6) {
            return new Response(JSON.stringify({ error: 'La contraseña debe tener al menos 6 caracteres' }), { status: 400 });
        }

        const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        if (existing) {
            return new Response(JSON.stringify({ error: 'Este email ya está registrado' }), { status: 400 });
        }

        const hashed = hashPassword(password);
        const result = db.prepare('INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)').run(name, email, hashed, phone || '', 'CLIENT');

        return new Response(JSON.stringify({ message: 'Cuenta creada exitosamente', userId: result.lastInsertRowid }), { status: 201 });
    } catch (e) {
        return new Response(JSON.stringify({ error: 'Error del servidor' }), { status: 500 });
    }
};
