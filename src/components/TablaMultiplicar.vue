<template>
    <div>
    <h1>Tabla de Multiplicar</h1>
    <!-- TABLA 1 -->
    <h3>TABLA NUMERO 1</h3>
    <label>Introduzca un número:</label>
    <input type="number" v-model.number="numero" />
    <button @click="generarTablaHTML()">Generar tabla</button>
    <table>
    <caption>Tabla del {{ numero }}</caption>
    <thead>
        <tr>
            <th>Operación</th>
            <th>Resultado</th>
        </tr>
    </thead>
    <tbody v-html="html">
    </tbody>
    </table>
    <!-- TABLA 2 -->
    <h3>TABLA NUMERO 2</h3>
    <label>Introduzca un número:</label>
    <input type="number" v-model.number="numero" />
    <button @click="generarTabla">Generar tabla</button>
    <table>
    <caption>Tabla del {{ numero }}</caption>
    <thead>
        <tr>
            <th>Operación</th>
            <th>Resultado</th>
        </tr>
    </thead>
    <tbody>
        <tr v-for="(resultado , index ) in resultados" :key="resultado">
            <td>{{ numero }} * {{ index +1 }}</td>
            <td>{{ resultado }}</td>
        </tr>
    </tbody>
    </table>
    <!-- TABLA 3 -->
    <h3>TABLA NUMERO 3</h3>
    <label>Introduzca un número:</label>
    <input type="number" v-model.number="numero" />
    <button>Generar tabla</button>
    <table>
    <caption>Tabla del {{ numero }}</caption>
    <thead>
        <tr>
            <th>Operación</th>
            <th>Resultado</th>
        </tr>
    </thead>
    <tbody>
        <tr v-for="contador in 10" :key="contador">
            <td>{{ $filters.getOperacion(numero,contador) }}</td>
            <td>{{ $filters.getResultado(numero,contador) }}</td>
        </tr>
    </tbody>
    </table>
    </div>

</template>

<script>
export default {
    name: "TablaMultiplicar",
    data() {
        return {
        numero: 0,
        html:"",
        resultados: []
        };
    },
    methods: {
        generarTabla() {
        this.resultados = [];
        let numero = this.numero;
        for (let i = 1; i <= 10; i++) {
            let resultado = numero * i;
            this.resultados.push(resultado)
        }
        },
        generarTablaHTML(){
            let aux = "";
            this.html = aux;
            for (let i = 1; i <= 10; i++) {
            aux += "<tr>"
            aux += "<td>" + this.numero + "*" + i + "</td>";
            aux += "<td>" + (this.numero * i) + "</td>";
            aux += "</tr>"
            }
            this.html = aux;
        }
    }
};
</script>

<style>
    table {
    width: 100%;
    border-collapse: collapse;
    }

    th, td {
    border: 1px solid #ddd;
    padding: 3px;
    text-align: center;
    }

    th {
    background-color: #f2f2f2;
    }
</style>