<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Mes tâches</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-modal class="modal-tache" :is-open="formulaireOuvert" @didDismiss="fermerFormulaire">
      <ion-header>
        <ion-toolbar>
          <ion-title>
            {{ tacheEnModification ? 'Modifier la tâche' : 'Nouvelle tâche' }}
          </ion-title>

          <ion-buttons slot="end">
            <ion-button class="bouton-fermer" @click="fermerFormulaire">
              <ion-icon :icon="closeOutline" />
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>

      <ion-content class="ion-padding">
        <ion-item>
          <ion-input v-model="titre" label="Titre" label-placement="floating"
            placeholder="Ex : Réviser les fonctions" />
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

        <p v-if="erreur" class="taches-erreur">
          {{ erreur }}
        </p>

        <ion-button expand="block" class="bouton-ajouter" :disabled="chargement" @click="enregistrerTache">
          {{ tacheEnModification ? 'Enregistrer les modifications' : 'Ajouter la tâche' }}
        </ion-button>
      </ion-content>
    </ion-modal>

    <!-- CONTENU PRINCIPAL -->
    <ion-content :fullscreen="false" class="taches-page">
      <ion-refresher slot="fixed" @ionRefresh="actualiser">
        <ion-refresher-content pulling-text="Tirer pour actualiser" refreshing-spinner="crescent"
          refreshing-text="Actualisation..." />
      </ion-refresher>

      <main class="taches-contenu">

        <!-- EN-TÊTE -->
        <header class="taches-header">
          <div>
            <p class="eyebrow">ORGANISATION</p>
            <h1>Mes tâches</h1>
          </div>

          <button class="bouton-flottant" aria-label="Ajouter une tâche" @click="ouvrirCreation">
            <ion-icon :icon="addOutline" />
          </button>
        </header>

        <!-- RÉSUMÉ -->
        <section class="resume-taches">
          <article>
            <strong>{{ taches.length }}</strong>
            <span>Total</span>
          </article>

          <article>
            <strong>{{ nombreTerminees }}</strong>
            <span>Terminées</span>
          </article>

          <article>
            <strong>{{ nombreRestantes }}</strong>
            <span>À faire</span>
          </article>
        </section>

        <!-- FILTRES -->
        <div class="filtres-taches">
          <button :class="{ actif: filtre === 'toutes' }" @click="filtre = 'toutes'">
            Toutes
          </button>

          <button :class="{ actif: filtre === 'a-faire' }" @click="filtre = 'a-faire'">
            À faire
          </button>

          <button :class="{ actif: filtre === 'en-cours' }" @click="filtre = 'en-cours'">
            En cours
          </button>

          <button :class="{ actif: filtre === 'terminee' }" @click="filtre = 'terminee'">
            Terminées
          </button>
        </div>

        <!-- ÉTATS DE CHARGEMENT -->
        <p v-if="chargement" class="taches-message">
          Chargement des tâches...
        </p>

        <p v-else-if="erreur && taches.length === 0" class="taches-erreur">
          {{ erreur }}
        </p>

        <p v-else-if="tachesFiltrees.length === 0" class="taches-message">
          Aucune tâche dans cette catégorie.
        </p>

        <!-- LISTE DES TÂCHES -->
        <section v-else class="liste-taches">
          <article v-for="tache in tachesFiltrees" :key="tache.id" class="tache-card">
            <button class="tache-check" :class="{ terminee: tache.statut === 'terminee' }" :aria-label="tache.statut === 'terminee'
              ? 'Rouvrir la tâche'
              : 'Marquer comme terminée'" @click="basculerTerminee(tache)">
              <ion-icon v-if="tache.statut === 'terminee'" :icon="checkmarkOutline" />
            </button>

            <div class="tache-corps">
              <div class="tache-titre-ligne">
                <h2 :class="{ termine: tache.statut === 'terminee' }">
                  {{ tache.titre }}
                </h2>

                <span class="badge-priorite" :class="`priorite-${tache.priorite}`">
                  {{ libellePriorite(tache.priorite) }}
                </span>
              </div>

              <p v-if="tache.description">
                {{ tache.description }}
              </p>

              <div class="tache-meta">
                <span>
                  <ion-icon :icon="bookOutline" />
                  {{ tache.matiereNom || 'Sans matière' }}
                </span>

                <span>
                  <ion-icon :icon="calendarOutline" />
                  {{ afficherDate(tache.dateLimite) }}
                </span>
              </div>
            </div>

            <div class="tache-actions">
              <ion-button fill="clear" @click="ouvrirModification(tache)">
                <ion-icon :icon="createOutline" />
              </ion-button>

              <ion-button @click="confirmerSuppression(tache)">
                <ion-icon :icon="trashOutline" />
              </ion-button>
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
  IonRefresher,
  IonRefresherContent,
  alertController
} from '@ionic/vue';
import {
  addOutline,
  bookOutline,
  calendarOutline,
  checkmarkOutline,
  createOutline,
  trashOutline,
  closeOutline
} from 'ionicons/icons';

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

async function actualiser(event: CustomEvent): Promise<void> {
  try {
    await chargerDonnees();
  } finally {
    (event.target as HTMLIonRefresherElement).complete();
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
  const alerte = await alertController.create({
    header: 'Supprimer cette tâche ?',
    message: `Voulez-vous vraiment supprimer "${tache.titre}" ?`,
    buttons: [
      {
        text: 'Annuler',
        role: 'cancel'
      },
      {
        text: 'Supprimer',
        role: 'destructive',
        handler: async () => {
          try {
            await supprimerTache(tache.id);
            await chargerDonnees();
          } catch (erreur) {
            console.error('Erreur lors de la suppression :', erreur);
          }
        }
      }
    ]
  });

  await alerte.present();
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
