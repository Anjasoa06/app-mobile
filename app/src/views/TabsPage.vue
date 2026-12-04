<template>
  <ion-page>
    <ion-tabs>
      <ion-header>
        <ion-toolbar>
          <ion-title class="logo-title">
            <img :src="logo" alt="Logo IFocus" class="navbar-logo" />
          </ion-title>

          <ion-buttons slot="end">
            
            <ion-button class="logout-button" @click="gererDeconnexion">
              <ion-icon :icon="logOutOutline" slot="start" />
              Déconnexion
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <ion-router-outlet />

      <ion-tab-bar slot="bottom" class="ifocus-tab-bar">
        <ion-tab-button tab="dashboard" href="/tabs/dashboard">
          <ion-icon :icon="homeOutline" />
          <ion-label>Accueil</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="profile" href="/tabs/matieres">
          <ion-icon :icon="bookOutline" />
          <ion-label>Matières</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tasks" href="/tabs/tasks">
          <ion-icon :icon="checkboxOutline" />
          <ion-label>Tâches</ion-label>
        </ion-tab-button>

      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

import {
  IonIcon,
  IonLabel,
  IonPage,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
} from '@ionic/vue';

import {
  bookOutline,
  checkboxOutline,
  homeOutline,
  statsChartOutline,
  logOutOutline,
} from 'ionicons/icons';

import { deconnecter } from '@/services/firebase';

import logo from '@/assets/images/focus-logo.webp';
import '@/theme/tabs.css';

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
