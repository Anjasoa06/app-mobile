<template>
  <ion-page>
    <ion-modal class="modal-tache" :is-open="formulaireOuvert" @didDismiss="fermerFormulaire">
      <ion-header>
        <ion-toolbar>
          <ion-title>{{ tacheEnModification ? 'Modifier la tâche' : 'Nouvelle tâche' }}</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="fermerFormulaire">Fermer</ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <ion-content class="ion-padding">
        <ion-item>
          <ion-input v-model="titre" label="Titre" label-placement="floating" placeholder="Ex : Réviser les fonctions" />
        </ion-item>

        <ion-item>
          <ion-textarea v-model="description" label="Description" label-placement="floating" :auto-grow="true" />
        </ion-item>

        <ion-item>
          <ion-select v-model="matiereSelectionnee" label="Matière" interface="popover">
            <ion-select-option value="">Sans matière</ion-select-option>
            <ion-select-option v-for="matiere in matieres" :key="matiere.id" :value="matiere.id">
              {{ matiere.nom }}
            </ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item>
          <ion-input v-model="dateLimite" label="Date limite" label-placement="floating" type="date" />
        </ion-item>

        <ion-item>
          <ion-select v-model="priorite" label="Priorité" interface="popover">
            <ion-select-option value="faible">Faible</ion-select-option>
            <ion-select-option value="moyenne">Moyenne</ion-select-option>
            <ion-select-option value="elevee">Élevée</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item>
          <ion-select v-model="statut" label="Statut" interface="popover">
            <ion-select-option value="a-faire">À faire</ion-select-option>
            <ion-select-option value="en-cours">En cours</ion-select-option>
            <ion-select-option value="terminee">Terminée</ion-select-option>
          </ion-select>
        </ion-item>

        <p v-if="erreur" class="taches-erreur">{{ erreur }}</p>

        <ion-button expand="block" class="bouton-ajouter" :disabled="chargement" @click="enregistrerTache">
          {{ tacheEnModification ? 'Enregistrer les modifications' : 'Ajouter la tâche' }}
        </ion-button>
      </ion-content>
    </ion-modal>

    <ion-content :fullscreen="true" class="taches-page">
      <main class="taches-contenu">
        <header class="taches-header">
          <div>
            <p class="eyebrow">ORGANISATION</p>
            <h1>Mes tâches</h1>
          </div>
          <button class="bouton-flottant" aria-label="Ajouter une tâche" @click="ouvrirCreation">
            <ion-icon :icon="addOutline" />
          </button>
        </header>

        <section class="resume-taches">
          <article><strong>{{ taches.length }}</strong><span>Total</span></article>
          <article><strong>{{ nombreTerminees }}</strong><span>Terminées</span></article>
          <article><strong>{{ nombreRestantes }}</strong><span>À faire</span></article>
        </section>

        <div class="filtres-taches">
          <button :class="{ actif: filtre === 'toutes' }" @click="filtre = 'toutes'">Toutes</button>
          <button :class="{ actif: filtre === 'a-faire' }" @click="filtre = 'a-faire'">À faire</button>
          <button :class="{ actif: filtre === 'en-cours' }" @click="filtre = 'en-cours'">En cours</button>
          <button :class="{ actif: filtre === 'terminee' }" @click="filtre = 'terminee'">Terminées</button>
        </div>

        <p v-if="chargement" class="taches-message">Chargement des tâches...</p>
        <p v-else-if="erreur && taches.length === 0" class="taches-erreur">{{ erreur }}</p>
        <p v-else-if="tachesFiltrees.length === 0" class="taches-message">Aucune tâche dans cette catégorie.</p>

        <section v-else class="liste-taches">
          <article v-for="tache in tachesFiltrees" :key="tache.id" class="tache-card">
            <button
              class="tache-check"
              :class="{ terminee: tache.statut === 'terminee' }"
              :aria-label="tache.statut === 'terminee' ? 'Rouvrir la tâche' : 'Marquer comme terminée'"
              @click="basculerTerminee(tache)"
            >
              <ion-icon v-if="tache.statut === 'terminee'" :icon="checkmarkOutline" />
            </button>

            <div class="tache-corps">
              <div class="tache-titre-ligne">
                <h2 :class="{ termine: tache.statut === 'terminee' }">{{ tache.titre }}</h2>
                <span class="badge-priorite" :class="`priorite-${tache.priorite}`">{{ libellePriorite(tache.priorite) }}</span>
              </div>
              <p v-if="tache.description">{{ tache.description }}</p>
              <div class="tache-meta">
                <span><ion-icon :icon="bookOutline" />{{ tache.matiereNom || 'Sans matière' }}</span>
                <span><ion-icon :icon="calendarOutline" />{{ afficherDate(tache.dateLimite) }}</span>
              </div>
            </div>

            <div class="tache-actions">
              <ion-button fill="clear" @click="ouvrirModification(tache)"><ion-icon :icon="createOutline" /></ion-button>
              <ion-button fill="clear" color="danger" @click="confirmerSuppression(tache)"><ion-icon :icon="trashOutline" /></ion-button>
            </div>
          </article>
        </section>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import {
  IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonInput, IonItem,
  IonModal, IonPage, IonSelect, IonSelectOption, IonTextarea, IonTitle, IonToolbar,
} from '@ionic/vue';
import { addOutline, bookOutline, calendarOutline, checkmarkOutline, createOutline, trashOutline } from 'ionicons/icons';

import type { Matiere, PrioriteTache, StatutTache, Tache } from '@/types/ifocus';
import { recupererMatieres } from '@/services/matiere';
import { changerStatutTache, creerTache, modifierTache, recupererTaches, supprimerTache } from '@/services/tache';
import '@/theme/tache.css';

const taches = ref<Tache[]>([]);
const matieres = ref<Matiere[]>([]);
const chargement = ref(false);
const erreur = ref('');
const formulaireOuvert = ref(false);
const tacheEnModification = ref<Tache | null>(null);
const filtre = ref<'toutes' | StatutTache>('toutes');

const titre = ref('');
const description = ref('');
const matiereSelectionnee = ref('');
const dateLimite = ref('');
const priorite = ref<PrioriteTache>('moyenne');
const statut = ref<StatutTache>('a-faire');

const nombreTerminees = computed(() => taches.value.filter((tache) => tache.statut === 'terminee').length);
const nombreRestantes = computed(() => taches.value.filter((tache) => tache.statut !== 'terminee').length);
const tachesFiltrees = computed(() => filtre.value === 'toutes'
  ? taches.value
  : taches.value.filter((tache) => tache.statut === filtre.value));

async function chargerDonnees(): Promise<void> {
  chargement.value = true;
  erreur.value = '';

  try {
    const [tachesChargees, matieresChargees] = await Promise.all([
      recupererTaches(),
      recupererMatieres(),
    ]);
    taches.value = tachesChargees;
    matieres.value = matieresChargees;
  } catch (e) {
    console.error('Erreur lors du chargement des tâches :', e);
    erreur.value = 'Impossible de charger les tâches.';
  } finally {
    chargement.value = false;
  }
}

function ouvrirCreation(): void {
  tacheEnModification.value = null;
  titre.value = '';
  description.value = '';
  matiereSelectionnee.value = '';
  dateLimite.value = new Date().toISOString().slice(0, 10);
  priorite.value = 'moyenne';
  statut.value = 'a-faire';
  erreur.value = '';
  formulaireOuvert.value = true;
}

function ouvrirModification(tache: Tache): void {
  tacheEnModification.value = tache;
  titre.value = tache.titre;
  description.value = tache.description;
  matiereSelectionnee.value = tache.matiereId;
  dateLimite.value = tache.dateLimite.slice(0, 10);
  priorite.value = tache.priorite;
  statut.value = tache.statut;
  erreur.value = '';
  formulaireOuvert.value = true;
}

function fermerFormulaire(): void {
  formulaireOuvert.value = false;
}

async function enregistrerTache(): Promise<void> {
  if (!titre.value.trim()) {
    erreur.value = 'Le titre de la tâche est obligatoire.';
    return;
  }

  if (!dateLimite.value) {
    erreur.value = 'La date limite est obligatoire.';
    return;
  }

  const matiere = matieres.value.find((item) => item.id === matiereSelectionnee.value);

  try {
    chargement.value = true;

    if (tacheEnModification.value) {
      await modifierTache(
        tacheEnModification.value.id,
        titre.value,
        description.value,
        matiere?.id ?? '',
        matiere?.nom ?? 'Sans matière',
        new Date(`${dateLimite.value}T12:00:00`).toISOString(),
        priorite.value,
        statut.value,
      );
    } else {
      await creerTache(
        titre.value,
        description.value,
        matiere?.id ?? '',
        matiere?.nom ?? 'Sans matière',
        new Date(`${dateLimite.value}T12:00:00`).toISOString(),
        priorite.value,
        statut.value,
      );
    }

    formulaireOuvert.value = false;
    await chargerDonnees();
  } catch (e) {
    console.error('Erreur lors de l’enregistrement de la tâche :', e);
    erreur.value = 'Impossible d’enregistrer la tâche.';
  } finally {
    chargement.value = false;
  }
}

async function basculerTerminee(tache: Tache): Promise<void> {
  const nouveauStatut: StatutTache = tache.statut === 'terminee' ? 'a-faire' : 'terminee';

  try {
    await changerStatutTache(tache.id, nouveauStatut);
    tache.statut = nouveauStatut;
  } catch (e) {
    console.error('Erreur lors du changement de statut :', e);
    erreur.value = 'Impossible de modifier le statut.';
  }
}

async function confirmerSuppression(tache: Tache): Promise<void> {
  if (!window.confirm(`Voulez-vous vraiment supprimer « ${tache.titre} » ?`)) {
    return;
  }

  try {
    await supprimerTache(tache.id);
    await chargerDonnees();
  } catch (e) {
    console.error('Erreur lors de la suppression :', e);
    erreur.value = 'Impossible de supprimer la tâche.';
  }
}

function afficherDate(date: string): string {
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(new Date(date));
}

function libellePriorite(valeur: PrioriteTache): string {
  return { faible: 'Faible', moyenne: 'Moyenne', elevee: 'Élevée' }[valeur];
}

onMounted(() => {
  void chargerDonnees();
});
</script>

<style scoped>
.simple-content {
  --background: #f7f8fc;
}

.taches-page {
  --background: #f7f8fc;
}

.taches-contenu {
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

.taches-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.bouton-flottant {
  --ion-color-base: #6658e8;
  --ion-color-on-base: #fff;
  position: relative;
  padding: 0;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--ion-color-base);
  color: var(--ion-color-on-base);
  font-size: 28px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.bouton-flottant:hover {
  transform: translateY(-2px);
}

.resume-taches {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.resume-taches article {
  padding: 16px;
  border: 1px solid #eeeef4;
  border-radius: 12px;
  background: white;
  text-align: center;
}

.resume-taches strong {
  display: block;
  font-size: 24px;
  color: #20243a;
}

.filtres-taches {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24px;
}

.filtres-taches button {
  flex: 1;
  margin-right: 8px;
  padding: 12px;
  border: 1px solid #eeeef4;
  border-radius: 12px;
  background: white;
  color: #20243a;
  font-weight: 500;
  transition: background 0.2s, color 0.2s;
}

.filtres-taches button.actif {
  background: #6658e8;
  color: white;
}

.taches-message {
  text-align: center;
  color: #85899b;
  font-size: 14px;
  margin: 16px 0;
}

.taches-erreur {
  color: #e74c3c;
  font-size: 14px;
  margin: 16px 0;
}

.liste-taches {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.tache-card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid #eeeef4;
  border-radius: 12px;
  background: white;
  transition: transform 0.2s, box-shadow 0.2s;
}

.tache-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.tache-check {
  align-self: flex-start;
  width: 32px;
  height: 32px;
  border: 2px solid #eeeef4;
  border-radius: 50%;
  background: white;
  color: transparent;
  font-size: 18px;
  position: relative;
  transition: background 0.2s, color 0.2s;
}

.tache-check.terminee {
  background: #6658e8;
  color: white;
}

.tache-corps {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 8px;
}

.tache-titre-ligne {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.tache-titre-ligne h2 {
  font-size: 18px;
  font-weight: 500;
  margin: 0;
}

.tache-titre-ligne .badge-priorite {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: capitalize;
}

.tache-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #85899b;
  margin-top: 8px;
}

.tache-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

.tache-actions ion-button {
  --ion-color-primary: #6658e8;
  --ion-color-primary-rgb: 102, 88, 232;
  --ion-color-danger: #e74c3c;
  --ion-color-danger-rgb: 231, 76, 60;
}
</style>