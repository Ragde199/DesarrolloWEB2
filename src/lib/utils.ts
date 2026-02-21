export function formatPrice(price: number): string {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
    }).format(price);
}

export function formatDate(date: string): string {
    return new Intl.DateTimeFormat('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }).format(new Date(date));
}

export function formatDateTime(date: string): string {
    return new Intl.DateTimeFormat('es-MX', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(date));
}

export function getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
        PENDING: 'Pendiente',
        CONFIRMED: 'Confirmada',
        CANCELLED: 'Cancelada',
        COMPLETED: 'Completada',
        PAID: 'Pagado',
        SHIPPED: 'Enviado',
        DELIVERED: 'Entregado',
    };
    return labels[status] || status;
}

export function getStatusColor(status: string): string {
    const colors: Record<string, string> = {
        PENDING: 'bg-amber-100 text-amber-800',
        CONFIRMED: 'bg-blue-100 text-blue-800',
        CANCELLED: 'bg-red-100 text-red-800',
        COMPLETED: 'bg-green-100 text-green-800',
        PAID: 'bg-blue-100 text-blue-800',
        SHIPPED: 'bg-amber-100 text-amber-800',
        DELIVERED: 'bg-green-100 text-green-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
}

export function slugify(text: string): string {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
}

export function getSpeciesEmoji(species: string): string {
    const emojis: Record<string, string> = {
        'Perro': '🐕',
        'Gato': '🐈',
        'Ave': '🦜',
        'Conejo': '🐇',
        'Hamster': '🐹',
        'Pez': '🐟',
        'Reptil': '🦎',
    };
    return emojis[species] || '🐾';
}
