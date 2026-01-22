import hairImg from "@/assets/servicesImges/hairImg.webp";
import massageImg from "@/assets/servicesImges/massageImg.jpg";
import nailsImg from "@/assets/servicesImges/nailsImg.jpeg";
import faceImg from "@/assets/servicesImges/faceImg.jpg";

export const SERVICES = [
    {
        id: 1,
        value: "hair",
        label: "Hair Style",
        desc: "Cuts, styling, coloring and more.",
        image: hairImg,
    },
    {
        id: 2,
        value: "massage",
        label: "Massage",
        desc: "Relaxing sessions with professionals.",
        image: massageImg,
    },
    {
        id: 3,
        value: "nails",
        label: "Nails",
        desc: "Manicure, pedicure, gel and more.",
        image: nailsImg,
    },
    {
        id: 4,
        value: "face-body",
        label: "Face & Body",
        desc: "Facials, skincare, and body care.",
        image: faceImg,
    },
];
export function getServiceByValue(value) {
    return SERVICES.find((s) => s.value === value) || SERVICES[0];
}

export function getServiceById(id) {
    return SERVICES.find((s) => s.id === id) || SERVICES[0];
}