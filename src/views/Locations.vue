<template>
  <h2>Locations</h2>
  <input
      v-model="city"
      placeholder="Enter city"
      @keyup.enter="addLocation"
  />
  <button
      @click="addLocation">
    Add Location
  </button>
  <hr>
  <h3>Existing Locations</h3>
  <ul>
    <li style="width: 10rem; display: flex; justify-content: space-between"
        v-for="loc in locations"
        :key="loc.locationId">
      {{ loc.city }}
      <button @click="deleteLocation(loc.locationId)">Delete</button>
    </li>
  </ul>
</template>
Script Section:
<script setup>
import axios from "axios"
import {ref,onMounted} from "vue"
const city=ref("")
const locations=ref([])
async function loadLocations(){
  const response=
      await axios.get(
          "http://localhost:8080/api/admin/locations"
      )
  locations.value=response.data
  console.log(locations)
}
async function addLocation(){
  await axios.post(
      "http://localhost:8080/api/admin/locations",
      { city:city.value }
  )
  city.value=""
  loadLocations()
}

async function deleteLocation(locationId) {
  console.log("deleting location " + locationId)
  await axios.delete(
      `http://localhost:8080/api/admin/locations/${locationId}`
  )
  loadLocations()
}
onMounted(loadLocations)
</script>
