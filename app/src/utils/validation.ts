import type { Utilisateur } from '@/types/ifocus';

export function estUtilisateur(x: unknown): x is Utilisateur {
    return (
        typeof x === 'object'
        && x !== null
        && 'uid' in x
        && typeof x.uid === 'string'
        && x.uid.trim().length > 0
        && 'nom' in x
        && typeof x.nom === 'string'
        && x.nom.trim().length > 0
        && 'email' in x
        && typeof x.email === 'string'
        && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email)
        && 'dateCreation' in x
        && typeof x.dateCreation === 'string'
        && !Number.isNaN(Date.parse(x.dateCreation))
    );
}