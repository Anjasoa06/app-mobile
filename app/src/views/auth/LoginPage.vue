
<template>
    <ion-page>
        <ion-content class="auth-page">
            <div class="auth-shell">
                <div class="auth-card">

                    <img :src="logo" alt="Logo IFocus" class="auth-logo" />

                    <p class="auth-subtitle">
                        Organise tes études, atteins tes objectifs.
                    </p>

                    <h2 class="auth-heading">Bienvenue sur IFocus</h2>
                    <p class="auth-description">
                        Connecte-toi pour retrouver ton espace de travail.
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
                        />
                    </ion-item>

                    <p v-if="erreur" class="auth-error" role="alert">
                        {{ erreur }}
                    </p>

                    <ion-button
                        expand="block"
                        class="auth-submit"
                        :disabled="chargement"
                        @click="connecter"
                    >
                        {{ chargement ? 'Connexion...' : 'Se connecter' }}
                    </ion-button>

                    <p class="auth-footer">
                        Pas encore de compte ?
                        <a
                            href="/register"
                            class="auth-link"
                            @click.prevent="router.push('/register')"
                        >
                            Créer un compte
                        </a>
                    </p>

                    <p class="auth-decoration">
                        ✦ Chaque session te rapproche de tes objectifs ✦
                    </p>

                </div>
            </div>
        </ion-content>
    </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/services/firebase';

import {
    IonPage,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
} from '@ionic/vue';

import logo from '@/assets/images/focus-logo.webp';
import '@/theme/auth.css';

const router = useRouter();

const email = ref('');
const password = ref('');

const erreur = ref('');
const chargement = ref(false);

async function connecter(): Promise<void> {
    erreur.value = '';

    if (!email.value || !password.value) {
        erreur.value = 'Veuillez remplir tous les champs.';
        return;
    }

    chargement.value = true;

    try {
        await signInWithEmailAndPassword(
            auth,
            email.value.trim(),
            password.value
        );

        await router.replace('/tabs/dashboard');

    } catch (e) {
        console.error('Erreur connexion :', e);
        erreur.value = 'Adresse e-mail ou mot de passe incorrect.';
    } finally {
        chargement.value = false;
    }
}
</script>
