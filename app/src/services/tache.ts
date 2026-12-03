import {
    collection,
    deleteDoc,
    doc,
    getDocs,
    setDoc,
    updateDoc,
} from 'firebase/firestore';

import { auth, db } from '@/services/firebase';
import type { PrioriteTache, StatutTache, Tache } from '@/types/ifocus';
import { estTache } from '@/utils/validation';

function verifierUtilisateur(): string {
    const utilisateur = auth.currentUser;

    if (!utilisateur) {
        throw new Error('Aucun utilisateur connecté.');
    }

    return utilisateur.uid;
}

export async function creerTache(
    titre: string,
    description: string,
    matiereId: string,
    matiereNom: string,
    dateLimite: string,
    priorite: PrioriteTache,
    statut: StatutTache,
): Promise<void> {
    const uid = verifierUtilisateur();
    const reference = doc(collection(db, 'users', uid, 'taches'));

    const tache: Tache = {
        id: reference.id,
        titre: titre.trim(),
        description: description.trim(),
        matiereId,
        matiereNom,
        dateLimite,
        priorite,
        statut,
        dateCreation: new Date().toISOString(),
    };

    if (!estTache(tache)) {
        throw new Error('Les données de la tâche sont invalides.');
    }

    await setDoc(reference, tache);
}

export async function recupererTaches(): Promise<Tache[]> {
    const uid = verifierUtilisateur();
    const reference = collection(db, 'users', uid, 'taches');
    const resultat = await getDocs(reference);
    const taches: Tache[] = [];

    resultat.forEach((document) => {
        const donnees: unknown = document.data();

        if (estTache(donnees)) {
            taches.push(donnees);
        }
    });

    return taches.sort((a, b) => {
        const dateA = Date.parse(a.dateLimite);
        const dateB = Date.parse(b.dateLimite);
        return dateA - dateB;
    });
}

export async function modifierTache(
    id: string,
    titre: string,
    description: string,
    matiereId: string,
    matiereNom: string,
    dateLimite: string,
    priorite: PrioriteTache,
    statut: StatutTache,
): Promise<void> {
    const uid = verifierUtilisateur();
    const reference = doc(db, 'users', uid, 'taches', id);

    await updateDoc(reference, {
        titre: titre.trim(),
        description: description.trim(),
        matiereId,
        matiereNom,
        dateLimite,
        priorite,
        statut,
    });
}

export async function changerStatutTache(id: string, statut: StatutTache): Promise<void> {
    const uid = verifierUtilisateur();
    const reference = doc(db, 'users', uid, 'taches', id);
    await updateDoc(reference, { statut });
}

export async function supprimerTache(id: string): Promise<void> {
    const uid = verifierUtilisateur();
    const reference = doc(db, 'users', uid, 'taches', id);
    await deleteDoc(reference);
}
