<template>
    <ion-page>
        <ion-content class="ion-padding">
            <div class="login-container">

                <h1>FocusMe</h1>
                <p>Organise tes études, atteins tes objectifs.</p>

                <h2>Bienvenue !</h2>
                <p>Connecte-toi à ton compte.</p>

                <ion-item>
                    <ion-input v-model="email" label="Adresse e-mail" label-placement="floating" type="email"
                        placeholder="exemple@email.com" />
                </ion-item>

                <ion-item>
                    <ion-input v-model="password" label="Mot de passe" label-placement="floating" type="password"
                        placeholder="Ton mot de passe" />
                </ion-item>

                <p v-if="erreur" role="alert">
                    {{ erreur }}
                </p>

                <p v-if="succes" role="status">
                    {{ succes }}
                </p>
                <ion-button expand="block" @click="seConnecter" :disabled="chargement">
                    {{ chargement ? 'Connexion...' : 'Se connecter' }}
                </ion-button>

                <p class="register-link">
                    Pas encore de compte ?
                    <a href="/register">S'inscrire</a>
                </p>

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

        await router.replace('/tabs/tab1');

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
