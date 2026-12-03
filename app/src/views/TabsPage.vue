
<template>
  <ion-page>
    <ion-tabs>

      <ion-header>
        <ion-toolbar>
          <ion-title>IFocus</ion-title>

          <ion-label v-if="utilisateur" class="salutation">
            Bonjour {{ utilisateur.nom }} !
          </ion-label>

          <ion-buttons slot="end">
            <ion-button @click="gererDeconnexion">
              <ion-icon :icon="logOutOutline" slot="start" />
              Déconnexion
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <ion-router-outlet></ion-router-outlet>

      <ion-tab-bar slot="bottom">

        <ion-tab-button tab="dashboard" href="/tabs/dashboard">
          <ion-icon :icon="homeOutline" />
          <ion-label>Accueil</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="matieres" href="/tabs/matieres">
          <ion-icon :icon="bookOutline" />
          <ion-label>Matières</ion-label>
        </ion-tab-button>

      </ion-tab-bar>

    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

import {
  IonTabBar,
  IonTabButton,
  IonTabs,
  IonLabel,
  IonIcon,
  IonPage,
  IonRouterOutlet,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton
} from '@ionic/vue';

import {
  homeOutline,
  bookOutline,
  logOutOutline
} from 'ionicons/icons';

import { deconnecter } from '@/services/firebase';
import { recupererProfilUtilisateur } from '@/services/utilisateur';
import type { Utilisateur } from '@/types/ifocus';

const utilisateur = ref<Utilisateur | null>(null);
const router = useRouter();

onMounted(async () => {
  utilisateur.value = await recupererProfilUtilisateur();
});

async function gererDeconnexion(): Promise<void> {
  try {
    await deconnecter();
    await router.replace('/login');
  } catch (erreur) {
    console.error('Erreur lors de la déconnexion :', erreur);
  }
}
</script>
