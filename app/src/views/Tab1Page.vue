<template>
  <ion-page>
    <ion-content :fullscreen="true" class="dashboard-content">
      <main class="dashboard">
        <header class="topbar">
          <div class="brand">
            <div class="brand-mark">i</div>
            <span>iFocus</span>
          </div>
          <button class="icon-button" aria-label="Notifications">
            <ion-icon :icon="notificationsOutline" />
            <span class="notification-dot"></span>
          </button>
        </header>

        <section class="welcome">
          <p class="eyebrow">{{ todayLabel }}</p>
          <h1>Bonjour<span class="wave"> </span></h1>
          <p class="welcome-subtitle">Prêt à faire avancer tes objectifs ?</p>
        </section>

        <section class="progress-card">
          <div class="progress-top">
            <div>
              <p class="card-kicker">TA JOURNÉE</p>
              <h2>Tu avances bien !</h2>
            </div>
            <div class="progress-number">{{ completion }}<span>%</span></div>
          </div>

          <div class="progress-track">
            <div
              class="progress-fill"
              :style="{ width: `${completion}%` }"
            ></div>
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
            <strong>{{ tasks.length }}</strong>
            <span class="stat-note">tâches prévues</span>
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
            <span class="stat-note">à faire aujourd'hui</span>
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

          <div class="task-list">
            <article
              v-for="task in tasks"
              :key="task.id"
              class="task-row"
              :class="{ done: task.done }"
            >
              <button
                class="task-check"
                :class="{ checked: task.done }"
                :aria-label="task.done
                  ? 'Marquer comme non terminée'
                  : 'Marquer comme terminée'"
                @click="toggleTask(task.id)"
              >
                <ion-icon v-if="task.done" :icon="checkmarkOutline" />
              </button>

              <div class="task-info">
                <strong>{{ task.title }}</strong>
                <span>
                  <ion-icon :icon="timeOutline" />
                  {{ task.time }}
                </span>
              </div>

              <span class="task-tag" :class="task.categoryClass">
                {{ task.category }}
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
import '@/theme/dashboard.css';

import {
  IonContent,
  IonIcon,
  IonPage,
} from '@ionic/vue';

import {
  addOutline,
  checkmarkCircleOutline,
  checkmarkOutline,
  listOutline,
  notificationsOutline,
  sparklesOutline,
  timeOutline,
} from 'ionicons/icons';

type Task = {
  id: number;
  title: string;
  time: string;
  category: string;
  categoryClass: string;
  done: boolean;
};

const router = useRouter();

const tasks = ref<Task[]>([
  {
    id: 1,
    title: 'Terminer le devoir de programmation',
    time: '09:00',
    category: 'Études',
    categoryClass: 'tag-violet',
    done: true,
  },
  {
    id: 2,
    title: 'Réviser le cours de base de données',
    time: '11:00',
    category: 'Études',
    categoryClass: 'tag-violet',
    done: false,
  },
  {
    id: 3,
    title: 'Faire une séance de sport',
    time: '16:30',
    category: 'Personnel',
    categoryClass: 'tag-green',
    done: false,
  },
]);

const todayLabel = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date());

const completedCount = computed(() =>
  tasks.value.filter((task) => task.done).length
);

const remainingCount = computed(() =>
  tasks.value.length - completedCount.value
);

const completion = computed(() =>
  tasks.value.length
    ? Math.round((completedCount.value / tasks.value.length) * 100)
    : 0
);

function toggleTask(id: number) {
  const task = tasks.value.find((item) => item.id === id);

  if (task) {
    task.done = !task.done;
  }
}

function goToTasks() {
  void router.push('/tabs/tasks');
}
</script>
