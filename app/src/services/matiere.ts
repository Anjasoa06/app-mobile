import {
    collection,
    doc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc
} from 'firebase/firestore';

import { auth, db } from '@/services/firebase';
import type { Matiere } from '@/types/ifocus';
import { estMatiere } from '@/utils/validation';

export async function creerMatiere(
    nom: string,
    description: string,
    couleur: string
): Promise<void> {
    const utilisateur = auth.currentUser;

    if (!utilisateur) {
        throw new Error('Aucun utilisateur connecté.');
    }

    const reference = doc(collection(db, 'users', utilisateur.uid, 'matieres'));

    const matiere: Matiere = {
        id: reference.id,
        nom: nom.trim(),
        description: description.trim(),
        couleur,
        dateCreation: new Date().toISOString()
    };

    if (!estMatiere(matiere)) {
        throw new Error('Les données de la matière sont invalides.');
    }

    await setDoc(reference, matiere);
}

export async function recupererMatieres(): Promise<Matiere[]> {
    const utilisateur = auth.currentUser;

    if (!utilisateur) {
        throw new Error('Aucun utilisateur connecté.');
    }

    const reference = collection(db, 'users', utilisateur.uid, 'matieres');
    const resultat = await getDocs(reference);

    const matieres: Matiere[] = [];

    resultat.forEach((document) => {
        const donnees: unknown = document.data();

        if (estMatiere(donnees)) {
            matieres.push(donnees);
        }
    });

    return matieres;
}

export async function modifierMatiere(
    id: string,
    nom: string,
    description: string,
    couleur: string
): Promise<void> {
    const utilisateur = auth.currentUser;

    if (!utilisateur) {
        throw new Error('Aucun utilisateur connecté.');
    }

    const reference = doc(db, 'users', utilisateur.uid, 'matieres', id);

    const matiereModifiee = {
        nom: nom.trim(),
        description: description.trim(),
        couleur
    };

    await updateDoc(reference, matiereModifiee);
}

export async function supprimerMatiere(id: string): Promise<void> {
    const utilisateur = auth.currentUser;

    if (!utilisateur) {
        throw new Error('Aucun utilisateur connecté.');
    }

    const reference = doc(db, 'users', utilisateur.uid, 'matieres', id);

    await deleteDoc(reference);
}