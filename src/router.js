import {createRouter, createWebHistory} from "vue-router"
import LandingPage from "./views/LandingPage.vue"
import AdminPortal from "./views/AdminPortal.vue"
import Locations from "./views/Locations.vue"

const routes=[
    { path:"/", component:LandingPage },
    { path:"/admin", component:AdminPortal },
    { path:"/admin/locations", component:Locations }
]
export default createRouter({
    history:createWebHistory(),
    routes
})