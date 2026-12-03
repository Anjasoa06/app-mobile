import type { Utilisateur, Matiere, Tache } from '@/types/ifocus';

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

export function estTache(x: unknown): x is Tache {
    if (typeof x !== 'object' || x === null) {
        return false;
    }

    const tache = x as Record<string, unknown>;

    return (
        typeof tache.id === 'string'
        && tache.id.trim().length > 0
        && typeof tache.titre === 'string'
        && tache.titre.trim().length > 0
        && typeof tache.description === 'string'
        && typeof tache.matiereId === 'string'
        && typeof tache.matiereNom === 'string'
        && typeof tache.dateLimite === 'string'
        && !Number.isNaN(Date.parse(tache.dateLimite))
        && ['faible', 'moyenne', 'elevee'].includes(String(tache.priorite))
        && ['a-faire', 'en-cours', 'terminee'].includes(String(tache.statut))
        && typeof tache.dateCreation === 'string'
        && !Number.isNaN(Date.parse(tache.dateCreation))
    );
}