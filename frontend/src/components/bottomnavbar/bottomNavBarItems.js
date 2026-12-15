import {
  faCalendarCheck,
  faComment,
  faHouse,
  faUser,
} from "@fortawesome/free-regular-svg-icons";

import { faPlus } from "@fortawesome/free-solid-svg-icons";

import NewAppointment from "../newappointment/NewAppointment";
import ProfileMenuNavItem from "./profilemenu/ProfileMenuNavItem";

const bottomNavBarItems = [
  {
    id: "inicio",
    label: "Início",
    icon: faHouse,
    to: "/",
  },
  {
    id: "agendamentos",
    label: "Agendamentos",
    icon: faCalendarCheck,
  },
  {
    id: "agendar",
    label: "Agendar",
    icon: faPlus,
    featured: true,
    component: NewAppointment,
  },
  {
    id: "mensagens",
    label: "Mensagens",
    icon: faComment,
  },
  {
    id: "perfil",
    label: "Perfil",
    icon: faUser,
    component: ProfileMenuNavItem,
  },
];

export default bottomNavBarItems;
