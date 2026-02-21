import type { APIRoute } from 'astro';
import db from '../../../lib/db';
import { comparePassword, generateToken } from '../../../lib/auth';

export const POST: APIRoute = async ({ request }) => {
    try {
        const { email, password } = await request.json();
        if (!email || !password) {
            return new Response(JSON.stringify({ error: 'Email y contraseña requeridos' }), { status: 400 });
        }

        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;
        if (!user) {
            return new Response(JSON.stringify({ error: 'Credenciales inválidas' }), { status: 401 });
        }

        if (!comparePassword(password, user.password)) {
            return new Response(JSON.stringify({ error: 'Credenciales inválidas' }), { status: 401 });
        }

        const token = generateToken({ id: user.id, email: user.email, name: user.name, role: user.role });
        return new Response(JSON.stringify({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } }), { status: 200 });
    } catch (e) {
        return new Response(JSON.stringify({ error: 'Error del servidor' }), { status: 500 });
    }
};
