export interface Utilisateur {
    uid: string;
    nom: string;
    email: string;
    dateCreation: string;
}

export interface Matiere {
    id: string;
    nom: string;
    description: string;
    couleur: string;
    dateCreation: string;
}

export type PrioriteTache = 'faible' | 'moyenne' | 'elevee';
export type StatutTache = 'a-faire' | 'en-cours' | 'terminee';

export interface Tache {
    id: string;
    titre: string;
    description: string;
    matiereId: string;
    matiereNom: string;
    dateLimite: string;
    priorite: PrioriteTache;
    statut: StatutTache;
    dateCreation: string;
}