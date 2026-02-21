import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from './db';

const JWT_SECRET = 'vetcare-secret-key-2024-change-in-production';

export interface UserPayload {
    id: number;
    email: string;
    name: string;
    role: string;
}

export function hashPassword(password: string): string {
    return bcrypt.hashSync(password, 12);
}

export function comparePassword(password: string, hash: string): boolean {
    return bcrypt.compareSync(password, hash);
}

export function generateToken(user: UserPayload): string {
    return jwt.sign(
        { id: user.id, email: user.email, name: user.name, role: user.role },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
}

export function verifyToken(token: string): UserPayload | null {
    try {
        return jwt.verify(token, JWT_SECRET) as UserPayload;
    } catch {
        return null;
    }
}

export function getUserFromRequest(request: Request): UserPayload | null {
    const cookie = request.headers.get('cookie');
    if (!cookie) return null;

    const match = cookie.match(/vetcare_token=([^;]+)/);
    if (!match) return null;

    return verifyToken(match[1]);
}

export function requireAuth(request: Request): UserPayload {
    const user = getUserFromRequest(request);
    if (!user) {
        throw new Error('No autorizado');
    }
    return user;
}

export function requireAdmin(request: Request): UserPayload {
    const user = requireAuth(request);
    if (user.role !== 'ADMIN') {
        throw new Error('Acceso denegado');
    }
    return user;
}
