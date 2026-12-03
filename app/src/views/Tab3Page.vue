<template>
  <ion-page>
    <ion-content :fullscreen="true" class="simple-content">
      <main class="simple-page">
        <p class="eyebrow">TON ÉVOLUTION</p>
        <h1>Statistiques</h1>
        <p class="subtitle">
          Visualise tes progrès et garde ta motivation.
        </p>

        <div class="empty-card">
          <div class="empty-icon">
            <ion-icon :icon="statsChartOutline" />
          </div>

          <h2>Les statistiques arrivent bientôt</h2>

          <p>
            Cette page affichera ton taux de réalisation, ton historique
            et ton temps consacré aux tâches.
          </p>
        </div>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonContent,
  IonIcon,
  IonPage,
} from '@ionic/vue';

import { statsChartOutline } from 'ionicons/icons';
</script>

<style scoped>
.simple-content {
  --background: #f7f8fc;
}

.simple-page {
  max-width: 760px;
  margin: auto;
  padding: max(35px, env(safe-area-inset-top)) 22px 30px;
  color: #20243a;
}

.eyebrow {
  color: #898da1;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 1.25px;
}

h1 {
  margin: 8px 0;
  font-size: 32px;
  letter-spacing: -1px;
}

.subtitle {
  color: #85899b;
  font-size: 14px;
}

.empty-card {
  margin-top: 28px;
  padding: 28px 22px;
  border: 1px solid #eeeef4;
  border-radius: 20px;
  background: white;
  text-align: center;
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin: 0 auto 14px;
  border-radius: 16px;
  background: #f0eeff;
  color: #6658e8;
  font-size: 25px;
}

h2 {
  font-size: 17px;
}

.empty-card p {
  max-width: 380px;
  margin: 8px auto 0;
  color: #85899b;
  font-size: 13px;
  line-height: 1.6;
}
</style>