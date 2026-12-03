<template>
  <ion-page>
    <ion-tabs>
      <ion-header>
        <ion-toolbar>
          <ion-title>IFocus</ion-title>

          <ion-buttons slot="end">
            <ion-button @click="gererDeconnexion">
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

        <ion-tab-button tab="stats" href="/tabs/stats">
          <ion-icon :icon="statsChartOutline" />
          <ion-label>Stats</ion-label>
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

<style>
.ifocus-tab-bar {
  --background: #ffffff;
  --border: 1px solid #eeeeF4;
  --color: #a1a4b3;
  --color-selected: #6658e8;

  padding-top: 7px;
  padding-bottom: max(7px, env(safe-area-inset-bottom));

  box-shadow: 0 -5px 18px rgba(31, 35, 59, .035);
}

.ifocus-tab-bar ion-tab-button {
  --ripple-color: #eeeaff;
  font-size: 10px;
}

.ifocus-tab-bar ion-tab-button ion-icon {
  font-size: 20px;
}

.ifocus-tab-bar ion-tab-button ion-label {
  margin-top: 4px;
  font-weight: 600;
}

ion-toolbar {
  --background: #ffffff;
  --color: #25243a;
}

ion-toolbar ion-button {
  --color: #6658e8;
  font-size: 12px;
  font-weight: 600;
}
</style>
