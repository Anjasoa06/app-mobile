import type { Utilisateur, Matiere } from '@/types/ifocus';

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

export function estMatiere(x: unknown): x is Matiere {
    return (
        typeof x === 'object'
        && x !== null
        && 'id' in x
        && typeof x.id === 'string'
        && x.id.trim().length > 0
        && 'nom' in x
        && typeof x.nom === 'string'
        && x.nom.trim().length > 0
        && 'description' in x
        && typeof x.description === 'string'
        && 'couleur' in x
        && typeof x.couleur === 'string'
        && /^#[0-9A-Fa-f]{6}$/.test(x.couleur)
        && 'dateCreation' in x
        && typeof x.dateCreation === 'string'
        && !Number.isNaN(Date.parse(x.dateCreation))
    );
}