
<template>
    <ion-page>
        <ion-content class="auth-page">
            <div class="auth-shell">
                <div class="auth-card">

                    <img :src="logo" alt="Logo IFocus" class="auth-logo" />

                    <p class="auth-subtitle">
                        Organise tes études, atteins tes objectifs.
                    </p>

                    <h2 class="auth-heading">Créer un compte</h2>
                    <p class="auth-description">
                        Rejoins IFocus et organise tes études.
                    </p>

                    <ion-item class="auth-field">
                        <ion-input
                            v-model="nom"
                            label="Nom complet"
                            label-placement="floating"
                            type="text"
                            placeholder="Ton nom"
                        />
                    </ion-item>

                    <ion-item class="auth-field">
                        <ion-input
                            v-model="email"
                            label="Adresse e-mail"
                            label-placement="floating"
                            type="email"
                            placeholder="exemple@email.com"
                        />
                    </ion-item>

                    <ion-item class="auth-field">
                        <ion-input
                            v-model="password"
                            label="Mot de passe"
                            label-placement="floating"
                            type="password"
                        />
                    </ion-item>

                    <ion-item class="auth-field">
                        <ion-input
                            v-model="confirmation"
                            label="Confirmer le mot de passe"
                            label-placement="floating"
                            type="password"
                        />
                    </ion-item>

                    <p v-if="erreur" class="auth-error" role="alert">
                        {{ erreur }}
                    </p>

                    <p v-if="succes" class="auth-success" role="status">
                        {{ succes }}
                    </p>

                    <ion-button
                        expand="block"
                        class="auth-submit"
                        :disabled="chargement"
                        @click="inscrire"
                    >
                        {{ chargement ? 'Inscription...' : 'Créer mon compte' }}
                    </ion-button>

                    <p class="auth-footer">
                        Déjà inscrit ?
                        <a
                            href="/login"
                            class="auth-link"
                            @click.prevent="router.push('/login')"
                        >
                            Se connecter
                        </a>
                    </p>

                    <p class="auth-decoration">
                        ✦ Ton organisation commence ici ✦
                    </p>

                </div>
            </div>
        </ion-content>
    </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import {
    createUserWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';

import { auth } from '@/services/firebase';
import { creerProfilUtilisateur } from '@/services/utilisateur';

import {
    IonPage,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonRefresher,
    IonRefresherContent
} from '@ionic/vue';

import logo from '@/assets/images/focus-logo.webp';
import '@/theme/auth.css';

const router = useRouter();

const nom = ref('');
const email = ref('');
const password = ref('');
const confirmation = ref('');

const erreur = ref('');
const succes = ref('');
const chargement = ref(false);

function validerFormulaire(): boolean {
    erreur.value = '';

    if (!nom.value || !email.value || !password.value || !confirmation.value) {
        erreur.value = 'Veuillez remplir tous les champs.';
        return false;
    }

    if (!email.value.includes('@')) {
        erreur.value = 'Adresse e-mail invalide.';
        return false;
    }

    if (password.value.length < 6) {
        erreur.value = 'Le mot de passe doit contenir au moins 6 caractères.';
        return false;
    }

    if (password.value !== confirmation.value) {
        erreur.value = 'Les mots de passe ne correspondent pas.';
        return false;
    }

    return true;
}

async function inscrire(): Promise<void> {
    if (!validerFormulaire()) {
        return;
    }

    chargement.value = true;
    erreur.value = '';
    succes.value = '';

    try {
        const resultat = await createUserWithEmailAndPassword(
            auth,
            email.value.trim(),
            password.value
        );

        await updateProfile(resultat.user, {
            displayName: nom.value.trim()
        });

        await creerProfilUtilisateur();

        succes.value = 'Compte créé avec succès !';

        await router.replace('/tabs/dashboard');

    } catch (e) {
        console.error('Erreur inscription :', e);
        erreur.value = 'Une erreur est survenue lors de la création du compte.';
    } finally {
        chargement.value = false;
    }
}
</script>
