import {
    doc,
    setDoc,
    getDoc
} from 'firebase/firestore';

import { auth, db } from '@/services/firebase';
import type { Utilisateur } from '@/types/ifocus';
import { estUtilisateur } from '@/utils/validation';

export async function creerProfilUtilisateur(): Promise<void> {
    const utilisateurFirebase = auth.currentUser;

    if (!utilisateurFirebase) {
        throw new Error('Aucun utilisateur connecté.');
    }

    const utilisateur: Utilisateur = {
        uid: utilisateurFirebase.uid,
        nom: utilisateurFirebase.displayName ?? '',
        email: utilisateurFirebase.email ?? '',
        dateCreation: utilisateurFirebase.metadata.creationTime
            ?? new Date().toISOString()
    };

    if (!estUtilisateur(utilisateur)) {
        throw new Error('Les données du profil sont invalides.');
    }

    await setDoc(
        doc(db, 'users', utilisateur.uid),
        utilisateur
    );
}

export async function recupererProfilUtilisateur(): Promise<Utilisateur | null> {
    const utilisateurFirebase = auth.currentUser;

    if (!utilisateurFirebase) {
        return null;
    }

    const reference = doc(db, 'users', utilisateurFirebase.uid);
    const resultat = await getDoc(reference);

    if (!resultat.exists()) {
        return null;
    }

    const donnees: unknown = resultat.data();

    if (!estUtilisateur(donnees)) {
        throw new Error('Les données du profil sont invalides.');
    }

    return donnees;
}