<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>
          <h1>Bonjour<span v-if="nomUtilisateur">, {{ nomUtilisateur }}</span> !</h1>
        </ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="dashboard-content">
      <ion-refresher slot="fixed" @ionRefresh="actualiser">
        <ion-refresher-content pulling-text="Tirer pour actualiser" refreshing-spinner="crescent"
          refreshing-text="Actualisation..." />
      </ion-refresher>

      <main class="dashboard">

        <section class="welcome">
          <p class="eyebrow">{{ todayLabel }}</p>
          <h1>Bonjour<span v-if="nomUtilisateur">, {{ nomUtilisateur }}</span> !</h1>
          <p class="welcome-subtitle">
            Prêt à faire avancer tes objectifs ?
          </p>
        </section>

        <section class="progress-card">
          <div class="progress-top">
            <div>
              <p class="card-kicker">TA JOURNÉE</p>
              <h2>Tu avances bien !</h2>
            </div>

            <div class="progress-number">
              {{ completion }}<span>%</span>
            </div>
          </div>

          <div class="progress-track">
            <div class="progress-fill" :style="{ width: `${completion}%` }"></div>
          </div>

          <div class="progress-bottom">
            <span>{{ completedCount }} tâche(s) terminée(s)</span>
            <span>{{ remainingCount }} restante(s)</span>
          </div>
        </section>

        <section class="stats-grid" aria-label="Résumé des tâches">
          <article class="stat-card">
            <div class="stat-icon violet">
              <ion-icon :icon="listOutline" />
            </div>
            <p class="stat-label">Total</p>
            <strong>{{ tasksToday.length }}</strong>
            <span class="stat-note">tâches du jour</span>
          </article>

          <article class="stat-card">
            <div class="stat-icon green">
              <ion-icon :icon="checkmarkCircleOutline" />
            </div>
            <p class="stat-label">Terminées</p>
            <strong>{{ completedCount }}</strong>
            <span class="stat-note">bien joué !</span>
          </article>

          <article class="stat-card">
            <div class="stat-icon orange">
              <ion-icon :icon="timeOutline" />
            </div>
            <p class="stat-label">En attente</p>
            <strong>{{ remainingCount }}</strong>
            <span class="stat-note">à terminer</span>
          </article>
        </section>

        <section class="tasks-section">
          <div class="section-heading">
            <div>
              <p class="card-kicker">GARDE LE RYTHME</p>
              <h2>Mes tâches du jour</h2>
            </div>

            <button class="text-button" @click="goToTasks">
              Tout voir
            </button>
          </div>

          <p v-if="chargement" class="dashboard-message">
            Chargement des tâches...
          </p>

          <p v-else-if="erreur" class="dashboard-error">
            {{ erreur }}
          </p>

          <div v-else-if="tasksToday.length === 0" class="dashboard-empty">
            <ion-icon :icon="calendarOutline" />
            <strong>Aucune tâche prévue aujourd'hui</strong>
            <p>
              Ajoute une tâche avec une date limite fixée à aujourd'hui
              pour la voir apparaître ici.
            </p>
          </div>

          <div v-else class="task-list">
            <article v-for="task in tasksToday" :key="task.id" class="task-row"
              :class="{ done: task.statut === 'terminee' }">
              <button class="task-check" :class="{ checked: task.statut === 'terminee' }" :aria-label="task.statut === 'terminee'
                ? 'Marquer comme non terminée'
                : 'Marquer comme terminée'" @click="toggleTask(task)">
                <ion-icon v-if="task.statut === 'terminee'" :icon="checkmarkOutline" />
              </button>

              <div class="task-info">
                <strong>{{ task.titre }}</strong>
                <span>
                  <ion-icon :icon="bookOutline" />
                  {{ task.matiereNom || 'Sans matière' }}
                </span>
              </div>

              <span class="task-tag" :class="task.statut === 'terminee'
                ? 'tag-green'
                : 'tag-violet'">
                {{ task.statut === 'terminee' ? 'Terminée' : libellePriorite(task.priorite) }}
              </span>
            </article>
          </div>

          <button class="add-task-button" @click="goToTasks">
            <ion-icon :icon="addOutline" />
            Ajouter une tâche
          </button>
        </section>

        <footer class="dashboard-footer">
          <ion-icon :icon="sparklesOutline" />
          <span>Un petit pas chaque jour fait la différence.</span>
        </footer>

      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { onIonViewWillEnter } from '@ionic/vue';

import {
  IonContent,
  IonIcon,
  IonPage,
  IonRefresher,
  IonRefresherContent
} from '@ionic/vue';

import {
  addOutline,
  bookOutline,
  calendarOutline,
  checkmarkCircleOutline,
  checkmarkOutline,
  listOutline,
  notificationsOutline,
  sparklesOutline,
  timeOutline,
} from 'ionicons/icons';

import type { PrioriteTache, StatutTache, Tache } from '@/types/ifocus';

import {
  changerStatutTache,
  recupererTaches,
} from '@/services/tache';

import type { Utilisateur } from '@/types/ifocus';
import { recupererProfilUtilisateur } from '@/services/utilisateur';
import { IonHeader, IonToolbar, IonTitle } from '@ionic/vue';

import '@/theme/dashboard.css';
const router = useRouter();

const tasks = ref<Tache[]>([]);
const chargement = ref(false);
const erreur = ref('');
const utilisateur = ref<Utilisateur | null>(null);

async function chargerProfil(): Promise<void> {
  try {
    utilisateur.value = await recupererProfilUtilisateur();
  } catch (e) {
    console.error('Erreur lors du chargement du profil :', e);
  }
}

const nomUtilisateur = computed(() =>
  utilisateur.value?.nom?.trim() ?? ''
);

const todayLabel = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date());

// Retourne une date au format YYYY-MM-DD selon l'heure locale.
function dateLocale(date: Date): string {
  const annee = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, '0');
  const jour = String(date.getDate()).padStart(2, '0');

  return `${annee}-${mois}-${jour}`;
}

const todayKey = dateLocale(new Date());

// Seules les tâches dont la date limite est aujourd'hui apparaissent ici.
const tasksToday = computed(() =>
  tasks.value.filter((task) =>
    dateLocale(new Date(task.dateLimite)) === todayKey
  )
);

const completedCount = computed(() =>
  tasksToday.value.filter((task) => task.statut === 'terminee').length
);

const remainingCount = computed(() =>
  tasksToday.value.filter((task) => task.statut !== 'terminee').length
);

const completion = computed(() =>
  tasksToday.value.length
    ? Math.round((completedCount.value / tasksToday.value.length) * 100)
    : 0
);

async function chargerTaches(): Promise<void> {
  chargement.value = true;
  erreur.value = '';

  try {
    tasks.value = await recupererTaches();
  } catch (e) {
    console.error('Erreur lors du chargement du dashboard :', e);
    erreur.value = 'Impossible de charger les tâches.';
  } finally {
    chargement.value = false;
  }
}

async function actualiser(event: CustomEvent): Promise<void> {
  try {
    await chargerTaches();
  } finally {
    (event.target as HTMLIonRefresherElement).complete();
  }
}

async function toggleTask(task: Tache): Promise<void> {
  const ancienStatut = task.statut;

  const nouveauStatut: StatutTache =
    ancienStatut === 'terminee' ? 'a-faire' : 'terminee';

  try {
    await changerStatutTache(task.id, nouveauStatut);
    task.statut = nouveauStatut;
  } catch (e) {
    console.error('Erreur lors du changement de statut :', e);
    erreur.value = 'Impossible de modifier le statut de cette tâche.';
  }
}

function libellePriorite(priorite: PrioriteTache): string {
  return {
    faible: 'Faible',
    moyenne: 'Moyenne',
    elevee: 'Élevée',
  }[priorite];
}

function goToTasks(): void {
  void router.push('/tabs/tasks');
}

// Ionic rappelle ce hook chaque fois que l'utilisateur revient sur l'onglet.
onIonViewWillEnter(() => {
  void chargerProfil();
  void chargerTaches();
});
</script>
