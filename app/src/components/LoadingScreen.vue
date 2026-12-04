
<template>
    <div class="loading-screen">
        <div class="loading-card">
            <img
                src="@/assets/images/focus-logo.webp"
                alt="Logo IFocus"
                class="loading-logo"
            />

            <ion-spinner name="crescent" class="loading-spinner" />

            <p>Préparation de ton espace de travail...</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { IonSpinner } from '@ionic/vue';
</script>

<style scoped>
.loading-screen {
    position: fixed;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #050505;
    z-index: 9999;
    padding: 24px;
}

.loading-card {
    width: 100%;
    max-width: 360px;
    padding: 40px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 22px;
    background: #111111;
    border: 1px solid #29213e;
    border-radius: 24px;
    box-shadow: 0 0 35px rgba(130, 70, 255, 0.12);
}

.loading-logo {
    width: 220px;
    height: 220px;
    object-fit: contain;
}

.loading-spinner {
    width: 42px;
    height: 42px;
    color: #a855f7;
}

.loading-card p {
    color: #b8b8c7;
    font-size: 14px;
    text-align: center;
}
</style>
