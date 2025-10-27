<template>
<div>
    <h1>Conjetura de Collatz</h1>

    <label>Introduzca un número:</label>
    <input type="number" v-model.number="numero" />

    <button @click="generarConjetura">Generar conjetura</button>

    <ul>
    <li v-for="numero in conjetura" :key="numero" v-html="$filters.coloresCollatz(numero)">
        
    </li>
    </ul>
</div>
</template>

<script>
    export default {
    name: "CollatzComponent",
    data() {
        return {
        numero: 0,
        conjetura: []
        };
    },
    methods: {
        generarConjetura() {
        this.conjetura = [];
        let numero = this.numero;
        this.conjetura.push(numero);
        while (numero !== 1) {
            if (numero % 2 === 0) {
            numero = numero / 2;
            } else {
            numero = numero * 3 + 1;
            }
            this.conjetura.push(numero);
        }
        }
    }
    };
</script>
