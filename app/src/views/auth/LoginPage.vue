<template>
    <ion-page>
        <ion-content class="auth-page">
            <div class="auth-shell">
                <div class="auth-card">

                    <img :src="logo" alt="Logo IFocus" class="auth-logo" />

                    <p class="auth-subtitle">
                        Organise tes études, atteins tes objectifs.
                    </p>

                    <h2 class="auth-heading">Bienvenue !</h2>
                    <p class="auth-description">
                        Connecte-toi à ton compte.
                    </p>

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
                            placeholder="Ton mot de passe"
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
                        @click="seConnecter"
                        :disabled="chargement"
                    >
                        {{ chargement ? 'Connexion...' : 'Se connecter' }}
                    </ion-button>

                    <p class="auth-footer">
                        Pas encore de compte ?
                        <a href="/register" class="auth-link">S'inscrire</a>
                    </p>

                    <p class="auth-decoration">
                        ✦ Un petit pas chaque jour ✦
                    </p>

                </div>
            </div>
        </ion-content>
    </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import {
    IonPage,
    IonContent,
    IonItem,
    IonInput,
    IonButton
} from '@ionic/vue';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { auth } from '@/services/firebase';

import logo from '@/assets/images/focus-logo.webp';
import '@/theme/auth.css';

import { useRouter } from 'vue-router';
const router = useRouter();

const email = ref('');
const password = ref('');
const erreur = ref('');
const succes = ref('');
const chargement = ref(false);

async function seConnecter() {
    erreur.value = '';
    succes.value = '';

    if (!email.value || !password.value) {
        erreur.value = 'Veuillez remplir tous les champs.';
        return;
    }

    if (!email.value.includes('@')) {
        erreur.value = 'Adresse e-mail invalide.';
        return;
    }

    if (password.value.length < 6) {
        erreur.value = 'Le mot de passe doit contenir au moins 6 caractères.';
        return;
    }

    chargement.value = true;

    try {
        await signInWithEmailAndPassword(
            auth,
            email.value,
            password.value
        );

        await router.replace('/tabs/dashboard');

        succes.value = 'Connexion réussie !';

    } catch (error) {
        if (error instanceof FirebaseError) {
            switch (error.code) {
                case 'auth/invalid-credential':
                    erreur.value = 'E-mail ou mot de passe incorrect.';
                    break;

                case 'auth/too-many-requests':
                    erreur.value = 'Trop de tentatives. Réessaie plus tard.';
                    break;

                case 'auth/network-request-failed':
                    erreur.value = 'Problème de connexion Internet.';
                    break;

                default:
                    erreur.value = 'Une erreur est survenue lors de la connexion.';
            }
        } else {
            erreur.value = 'Une erreur inattendue est survenue.';
        }
    } finally {
        chargement.value = false;
    }
}

</script>


<style scoped>
.login-container {
    max-width: 420px;
    margin: 60px auto;
}

h1 {
    text-align: center;
    font-size: 36px;
    font-weight: bold;
}

.login-link {
    text-align: center;
}
</style>
