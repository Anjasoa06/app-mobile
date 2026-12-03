<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet />

      <ion-tab-bar slot="bottom" class="ifocus-tab-bar">
        <ion-tab-button tab="dashboard" href="/tabs/dashboard">
          <ion-icon :icon="homeOutline" />
          <ion-label>Accueil</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="profile" href="/tabs/matieres">
          <ion-icon :icon="bookOutline" />
          <ion-label>Matieres</ion-label>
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
import {
  IonIcon,
  IonLabel,
  IonPage,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/vue';

import {
  bookOutline,
  checkboxOutline,
  homeOutline,
  personOutline,
  statsChartOutline,
} from 'ionicons/icons';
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
</style>
