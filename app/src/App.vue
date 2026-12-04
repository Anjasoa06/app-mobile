
<template>
    <ion-app>
        <LoadingScreen v-if="!authPret" />

        <ion-router-outlet v-else />
    </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue';
import { ref, onMounted } from 'vue';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from '@/services/firebase';
import LoadingScreen from '@/components/LoadingScreen.vue';

const authPret = ref(false);

onMounted(() => {
    const desabonner = onAuthStateChanged(auth, () => {
        authPret.value = true;
        desabonner();
    });
});
</script>
