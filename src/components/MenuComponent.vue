<template>
    <div>
        <ul id="menu">
            <li>
                <router-link to="/">Home</router-link>
            </li>
            <li>
                <router-link to="/collage">Conjetura Collage</router-link>
            </li>
            <li>
                <router-link to="/tablamultiplicar">Tabla Multiplicar</router-link>
            </li>
        </ul>
    </div>
</template>

<script>
export default {
    name: "MenuComponent"
}
</script>

<style>
    ul #menu{
        text-decoration: none;
    }
</style>