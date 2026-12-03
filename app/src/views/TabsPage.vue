<template>
  <ion-page>
    <ion-tabs>

      <ion-header>
        <ion-toolbar>
          <ion-title>IFocus</ion-title>
          <ion-label v-if="utilisateur">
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
        <ion-tab-button tab="tab1" href="/tabs/tab1">
          <ion-icon aria-hidden="true" :icon="triangle" />
          <ion-label>Tab 1</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab2" href="/tabs/tab2">
          <ion-icon aria-hidden="true" :icon="ellipse" />
          <ion-label>Tab 2</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab3" href="/tabs/tab3">
          <ion-icon aria-hidden="true" :icon="square" />
          <ion-label>Tab 3</ion-label>
        </ion-tab-button>
      </ion-tab-bar>

    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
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

import { ellipse, square, triangle, logOutOutline } from 'ionicons/icons';
import { deconnecter } from '@/services/firebase';

import { recupererProfilUtilisateur } from '@/services/utilisateur';
import type { Utilisateur } from '@/types/ifocus';
import { ref, onMounted } from 'vue';

const utilisateur = ref<Utilisateur | null>(null);

onMounted(async () => {
  utilisateur.value = await recupererProfilUtilisateur();
});

const router = useRouter();

async function gererDeconnexion(): Promise<void> {
  try {
    await deconnecter();
    await router.replace('/login');
  } catch (erreur) {
    console.error('Erreur lors de la déconnexion :', erreur);
  }
}
</script>