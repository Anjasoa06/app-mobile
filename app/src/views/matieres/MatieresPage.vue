<template>
    <ion-page>
        <ion-header>
            <ion-toolbar>
                <ion-title>Mes matières</ion-title>
            </ion-toolbar>
        </ion-header>

        <ion-modal class="modal-matiere" :is-open="formulaireOuvert" @didDismiss="formulaireOuvert = false">
            <ion-header>
                <ion-toolbar>
                    <ion-title>
                        {{ matiereEnModification ? 'Modifier la matière' : 'Nouvelle matière' }}
                    </ion-title>
                    <ion-buttons slot="end">
                        <ion-button class="bouton-fermer" @click="formulaireOuvert = false">
                            <ion-icon :icon="closeOutline" />
                        </ion-button>
                    </ion-buttons>
                </ion-toolbar>
            </ion-header>

            <ion-content class="ion-padding">
                <ion-refresher slot="fixed" @ionRefresh="actualiser">
                    <ion-refresher-content pulling-text="Tirer pour actualiser" refreshing-spinner="crescent"
                        refreshing-text="Actualisation..." />
                </ion-refresher>

                <ion-item>
                    <ion-input v-model="nom" label="Nom de la matière" label-placement="floating"
                        placeholder="Ex : Programmation Java" />
                </ion-item>

                <ion-item>
                    <ion-textarea v-model="description" label="Description" label-placement="floating"
                        placeholder="Une petite description..." :auto-grow="true" />
                </ion-item>

                <div class="choix-couleur">
                    <ion-label>Couleur de la matière</ion-label>
                    <input v-model="couleur" type="color" class="selecteur-couleur" />
                </div>

                <ion-button expand="block" @click="ajouterMatiere">
                    {{ matiereEnModification ? 'Enregistrer les modifications' : 'Ajouter' }}
                </ion-button>
            </ion-content>
        </ion-modal>

        <ion-content class="ion-padding matieres-page">
            <ion-refresher slot="fixed" @ionRefresh="actualiser">
                <ion-refresher-content pulling-text="Tirer pour actualiser" refreshing-spinner="crescent"
                    refreshing-text="Actualisation..." />
            </ion-refresher>

            <div class="matieres-header">
                <h1>Mes matières</h1>
                <p>Organise tes matières et suis tes études.</p>
            </div>

            <ion-button expand="block" class="bouton-ajouter" @click="ouvrirFormulaire">
                <ion-icon :icon="addOutline" slot="start" />
                Ajouter une matière
            </ion-button>

            <div class="matieres-liste">
                <p v-if="chargement">Chargement des matières...</p>

                <p v-else-if="erreur" class="message-erreur">
                    {{ erreur }}
                </p>

                <p v-else-if="matieres.length === 0" class="message-vide">
                    Tu n'as pas encore ajouté de matière.
                </p>

                <ion-card v-for="matiere in matieres" :key="matiere.id" class="matiere-card"
                    :style="{ borderLeft: `5px solid ${matiere.couleur}` }">
                    <ion-card-header>
                        <ion-card-title>{{ matiere.nom }}</ion-card-title>
                        <ion-card-subtitle>
                            {{ matiere.dateCreation }}
                        </ion-card-subtitle>
                    </ion-card-header>

                    <ion-card-content>
                        {{ matiere.description || 'Aucune description.' }}

                        <div class="actions-matiere">
                            <ion-button fill="clear" @click="ouvrirModification(matiere)">
                                <ion-icon :icon="createOutline" slot="start" />
                                Modifier
                            </ion-button>

                            <ion-button @click="confirmerSuppression(matiere)">
                                <ion-icon :icon="trashOutline" />
                            </ion-button>
                        </div>
                    </ion-card-content>
                </ion-card>
            </div>
        </ion-content>
    </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonModal,
    IonButtons,
    IonItem,
    IonInput,
    IonTextarea,
    IonLabel,
    IonRefresher,
    IonRefresherContent,
    alertController
} from '@ionic/vue';

import {
    addOutline,
    createOutline,
    trashOutline,
    closeOutline
} from 'ionicons/icons';

import type { Matiere } from '@/types/ifocus';
import { recupererMatieres } from '@/services/matiere';
import {
    creerMatiere,
    modifierMatiere,
    supprimerMatiere
} from '@/services/matiere';

import '@/theme/matiere.css';

const matieres = ref<Matiere[]>([]);
const chargement = ref<boolean>(false);
const erreur = ref<string>('');
const formulaireOuvert = ref<boolean>(false);

const nom = ref<string>('');
const description = ref<string>('');
const couleur = ref<string>('#9270F5');

const matiereEnModification = ref<Matiere | null>(null);

async function chargerMatieres(): Promise<void> {
    chargement.value = true;
    erreur.value = '';

    try {
        matieres.value = await recupererMatieres();
    } catch (e) {
        console.error('Erreur lors du chargement des matières :', e);
        erreur.value = 'Impossible de charger les matières.';
    } finally {
        chargement.value = false;
    }
}

async function actualiser(event: CustomEvent): Promise<void> {
    try {
        await chargerMatieres();
    } finally {
        (event.target as HTMLIonRefresherElement).complete();
    }
}

function ouvrirFormulaire(): void {
    matiereEnModification.value = null;
    nom.value = '';
    description.value = '';
    couleur.value = '#9270F5';

    formulaireOuvert.value = true;
}

async function ajouterMatiere(): Promise<void> {
    if (!nom.value.trim()) {
        erreur.value = 'Le nom de la matière est obligatoire.';
        return;
    }

    try {
        if (matiereEnModification.value) {
            await modifierMatiere(
                matiereEnModification.value.id,
                nom.value,
                description.value,
                couleur.value
            );
        } else {
            await creerMatiere(
                nom.value,
                description.value,
                couleur.value
            );
        }

        nom.value = '';
        description.value = '';
        couleur.value = '#9270F5';
        matiereEnModification.value = null;
        erreur.value = '';

        formulaireOuvert.value = false;

        await chargerMatieres();
    } catch (e) {
        console.error('Erreur lors de l\'enregistrement :', e);
        erreur.value = 'Impossible d\'enregistrer la matière.';
    }
}

function ouvrirModification(matiere: Matiere): void {
    matiereEnModification.value = matiere;
    nom.value = matiere.nom;
    description.value = matiere.description;
    couleur.value = matiere.couleur;

    formulaireOuvert.value = true;
}

async function confirmerSuppression(matiere: Matiere): Promise<void> {
    const alerte = await alertController.create({
        header: 'Supprimer cette matière ?',
        message: `Voulez-vous vraiment supprimer "${matiere.nom}" ?`,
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
                        await supprimerMatiere(matiere.id);
                        await chargerMatieres();
                    } catch (erreur) {
                        console.error('Erreur lors de la suppression :', erreur);
                    }
                }
            }
        ]
    });

    await alerte.present();
}

onMounted(() => {
    chargerMatieres();
});
</script>
