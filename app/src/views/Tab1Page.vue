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

<style scoped>
.dashboard-content {
  --background: #f7f8fc;
}

.dashboard {
  width: min(100%, 760px);
  margin: 0 auto;
  padding: max(22px, env(safe-area-inset-top)) 22px 34px;
  color: #20243a;
}

.topbar,
.brand,
.section-heading,
.progress-top,
.progress-bottom,
.task-row,
.task-info span,
.dashboard-footer {
  display: flex;
  align-items: center;
}

.topbar,
.section-heading,
.progress-top,
.progress-bottom {
  justify-content: space-between;
}

.brand {
  gap: 10px;
  font-size: 19px;
  font-weight: 750;
  letter-spacing: -0.5px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 11px;
  background: #6658e8;
  color: white;
  font-weight: 800;
}

.icon-button {
  position: relative;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 1px solid #ececf3;
  border-radius: 14px;
  background: #fff;
  color: #555b70;
  font-size: 20px;
}

.notification-dot {
  position: absolute;
  top: 9px;
  right: 9px;
  width: 7px;
  height: 7px;
  border: 1px solid #fff;
  border-radius: 50%;
  background: #ef8067;
}

.welcome {
  margin: 34px 0 22px;
}

.eyebrow,
.card-kicker {
  margin: 0 0 8px;
  color: #898da1;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 1.25px;
  text-transform: uppercase;
}

.welcome h1 {
  margin: 0;
  font-size: clamp(29px, 7vw, 36px);
  letter-spacing: -1.2px;
  font-weight: 780;
}

.welcome-subtitle {
  margin: 8px 0 0;
  color: #85899b;
  font-size: 14px;
}

.progress-card {
  padding: 22px;
  border-radius: 22px;
  background: #6658e8;
  color: #fff;
  box-shadow: 0 12px 28px rgba(102, 88, 232, .16);
}

.card-kicker {
  color: #aaa3ff;
}

.progress-card h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 650;
}

.progress-number {
  font-size: 30px;
  font-weight: 780;
  letter-spacing: -1px;
}

.progress-number span {
  font-size: 16px;
}

.progress-track {
  height: 8px;
  margin: 20px 0 11px;
  border-radius: 20px;
  background: rgba(255,255,255,.2);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: inherit;
  background: #fff;
  transition: width .25s ease;
}

.progress-bottom {
  color: #e1deff;
  font-size: 11px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 11px;
  margin: 16px 0 30px;
}

.stat-card {
  min-width: 0;
  padding: 15px 13px;
  border: 1px solid #eeeef4;
  border-radius: 18px;
  background: #fff;
}

.stat-icon {
  display: grid;
  place-items: center;
  width: 31px;
  height: 31px;
  margin-bottom: 12px;
  border-radius: 10px;
  font-size: 17px;
}

.violet {
  background: #f0eeff;
  color: #6658e8;
}

.green {
  background: #e8f8ef;
  color: #36a66b;
}

.orange {
  background: #fff2e7;
  color: #e58b43;
}

.stat-label {
  margin: 0 0 4px;
  color: #85899b;
  font-size: 11px;
}

.stat-card strong {
  display: block;
  font-size: 23px;
  line-height: 1.2;
}

.stat-note {
  display: block;
  margin-top: 4px;
  color: #a0a3b1;
  font-size: 10px;
  white-space: nowrap;
}

.tasks-section {
  margin-top: 4px;
}

.section-heading {
  margin-bottom: 14px;
}

.section-heading h2 {
  margin: 0;
  font-size: 19px;
  letter-spacing: -.45px;
}

.text-button {
  padding: 8px 0 8px 8px;
  border: 0;
  background: transparent;
  color: #6658e8;
  font-size: 12px;
  font-weight: 700;
}

.task-list {
  overflow: hidden;
  border: 1px solid #eeeef4;
  border-radius: 18px;
  background: #fff;
}

.task-row {
  gap: 12px;
  min-height: 72px;
  padding: 13px 14px;
  border-bottom: 1px solid #f0f0f5;
}

.task-row:last-child {
  border-bottom: 0;
}

.task-check {
  display: grid;
  flex: 0 0 22px;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 1.5px solid #d6d7e2;
  border-radius: 8px;
  background: #fff;
  color: #fff;
  font-size: 14px;
}

.task-check.checked {
  border-color: #6658e8;
  background: #6658e8;
}

.task-info {
  flex: 1;
  min-width: 0;
}

.task-info strong {
  display: block;
  overflow: hidden;
  color: #303449;
  font-size: 12px;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.task-info span {
  gap: 5px;
  margin-top: 6px;
  color: #989bac;
  font-size: 10px;
}

.task-info span ion-icon {
  font-size: 12px;
}

.done .task-info strong {
  color: #a4a6b2;
  text-decoration: line-through;
}

.task-tag {
  padding: 5px 8px;
  border-radius: 7px;
  font-size: 9px;
  font-weight: 700;
  white-space: nowrap;
}

.tag-violet {
  background: #f0eeff;
  color: #6b5de8;
}

.tag-green {
  background: #e8f8ef;
  color: #329b63;
}

.add-task-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  margin-top: 12px;
  padding: 13px;
  border: 1px dashed #c9c5f8;
  border-radius: 14px;
  background: #f2f0ff;
  color: #6658e8;
  font-size: 12px;
  font-weight: 700;
}

.add-task-button ion-icon {
  font-size: 17px;
}

.dashboard-footer {
  justify-content: center;
  gap: 7px;
  margin-top: 24px;
  color: #a0a2af;
  font-size: 10px;
}

.dashboard-footer ion-icon {
  color: #9a90f2;
  font-size: 14px;
}

@media (min-width: 600px) {
  .dashboard {
    padding-top: 34px;
  }

  .welcome {
    margin-top: 42px;
  }

  .stats-grid {
    gap: 16px;
  }

  .stat-card {
    padding: 18px;
  }
}
</style>