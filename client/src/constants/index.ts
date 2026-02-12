import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react';

import play from '../assets/images/icons/play.webp';
import garageVideo from '../assets/video/garage.mp4';
import automotiveVideo from '../assets/video/automotive.mp4';
import image1 from '../assets/images/resource/image-1.png';
import image2 from '../assets/images/resource/image-2.png';
import image3 from '../assets/images/resource/image-3.png';
import image4 from '../assets/images/resource/image-4.png';
import image5 from '../assets/images/resource/image-5.png';
import turbocharger from '../assets/images/icons/turbocharger.png';
import transmission from '../assets/images/icons/transmission.png';
import carBrake from '../assets/images/icons/car-brake.png';
import engine from '../assets/images/icons/engine.png';
import carWheel from '../assets/images/icons/car-wheel.png';
import carSpray from '../assets/images/icons/car-spray.png';

import expert from '../assets/images/icons/expert.png';
import service from '../assets/images/icons/service.png';
import town from '../assets/images/icons/town.png';
import award from '../assets/images/icons/award.png';
import redCheckIcon from '../assets/images/icons/icon-1.png';
import banner from '../assets/images/banner/banner.png';
import aboutBg from '../assets/images/background/about-bg.png';
import contactBg from '../assets/images/background/contact-bg.png';
import serviceBg from '../assets/images/background/services-bg.png';
import google from '../assets/images/icons/google.svg';
import github from '../assets/images/icons/github.svg';

const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '/',
  },
  {
    id: 2,
    name: 'About Us',
    href: '/about',
  },
  {
    id: 3,
    name: 'Services',
    href: '/service',
  },
  {
    id: 4,
    name: 'Contact Us',
    href: '/contact',
  },
];

const contactInfo = [
  {
    id: 1,
    name: 'Shiromeda Bus Stop | ሽሮ ሜዳ አቶቢስ ማቆሚያ',
    icon: MapPin,
  },
  {
    id: 2,
    name: 'Email us: contact@hna.com',
    icon: Mail,
  },
  {
    id: 3,
    name: 'Call us on: ',
    phone: '+251 99 549 1020',
    icon: Phone,
  },
];

const address = [
  {
    id: 1,
    title: 'Address',
    // mirror contactInfo name format
    name: 'Shiromeda Bus Stop | ሽሮ ሜዳ አቶቢስ ማቆሚያ',
    icon: MapPin,
  },
  {
    id: 2,
    title: 'Email',
    // match contactInfo 'Email us: ...' format so components can render consistently
    name: 'Email us: contact@hna.com',
    icon: Mail,
  },
  {
    id: 3,
    title: 'Phone',
    // use canonical primary phone like contactInfo, keep any additional numbers in a separate field
    name: 'Call us on: ',
    phone: '+251 99 549 1020',
    altPhones: ['+251 96 774 5172'],
    icon: Phone,
  },
];

const footerLink = [
  {
    id: 1,
    name: 'Home',
    href: '/',
  },
  {
    id: 2,
    name: 'About Us',
    href: '/about',
  },
  {
    id: 3,
    name: 'Appointment',
    href: '/',
  },
  {
    id: 4,
    name: 'Testimonials',
    href: '/',
  },
  {
    id: 5,
    name: 'Contact Us',
    href: '/contact',
  },
];

const services = [
  {
    id: 1,
    name: 'Performance Upgrade',
    category: 'Service and Repairs',
    href: '#',
    linkText: 'Read More +',
    image: turbocharger,
  },
  {
    id: 2,
    name: 'Transmission Service',
    category: 'Service and Repairs',
    href: '#',
    linkText: 'Read More +',
    image: transmission,
  },
  {
    id: 3,
    name: 'Brake Repair & Service',
    category: 'Service and Repairs',
    href: '#',
    linkText: 'Read More +',
    image: carBrake,
  },
  {
    id: 4,
    name: 'Engine Service & Repair',
    category: 'Service and Repairs',
    href: '#',
    linkText: 'Read More +',
    image: engine,
  },
  {
    id: 5,
    name: 'Tire & Wheels',
    category: 'Service and Repairs',
    href: '#',
    linkText: 'Read More +',
    image: carWheel,
  },
  {
    id: 6,
    name: 'Denting & Painting',
    category: 'Service and Repairs',
    href: '#',
    linkText: 'Read More +',
    image: carSpray,
  },
];

const socialLinks = [
  {
    id: 1,
    icon: Linkedin,
    link: 'https://www.linkedin.com/in/hailemichaelnegusse/',
  },
  {
    id: 2,
    icon: Twitter,
    link: 'https://x.com/man_hilla',
  },
  {
    id: 3,
    icon: Instagram,
    link: 'https://www.instagram.com/hillaman592/',
  },
  {
    id: 4,
    icon: Github,
    link: 'https://github.com/hilla10',
  },
];

const aboutUs = [
  {
    id: 1,
    title: 'Certified Expert Mechanics',
    image: expert,
  },
  {
    id: 2,
    title: 'Fast And Quality Service',
    image: service,
  },
  {
    id: 3,
    title: 'Best Prices in Town',
    image: town,
  },
  {
    id: 4,
    title: 'Awarded Workshop',
    image: award,
  },
];

const additionalServices = [
  {
    id: 1,
    icon: redCheckIcon,
    text: 'General Auto Repair & Maintenance',
  },
  {
    id: 2,
    icon: redCheckIcon,
    text: 'Transmission Repair & Replacement',
  },
  {
    id: 3,
    icon: redCheckIcon,
    text: 'Tire Repair and Replacement',
  },
  {
    id: 4,
    icon: redCheckIcon,
    text: 'State Emissions Inspection',
  },
  {
    id: 5,
    icon: redCheckIcon,
    text: 'Brake Job / Brake Services',
  },
  {
    id: 6,
    icon: redCheckIcon,
    text: 'Electrical Diagnostics',
  },
  {
    id: 7,
    icon: redCheckIcon,
    text: 'Fuel System Repairs',
  },
  {
    id: 8,
    icon: redCheckIcon,
    text: 'Starting and Charging Repair',
  },
  {
    id: 9,
    icon: redCheckIcon,
    text: 'Steering and Suspension Work',
  },
  {
    id: 10,
    icon: redCheckIcon,
    text: 'Emission Repair Facility',
  },
  {
    id: 11,
    icon: redCheckIcon,
    text: 'Wheel Alignment',
  },
  {
    id: 12,
    icon: redCheckIcon,
    text: 'Computer Diagnostic Testing',
  },
];

// Admin Menu
const adminMenu = [
  {
    id: 1,
    name: 'Dashboard',
    href: '/admin',
  },
  {
    id: 2,
    name: 'Orders',
    href: '/admin/orders',
  },
  {
    id: 3,
    name: 'New Order',
    href: '/admin/new_order',
  },
  {
    id: 4,
    name: 'Add Employee',
    href: '/admin/add_employee',
  },
  {
    id: 5,
    name: 'Employees',
    href: '/admin/employees',
  },
  {
    id: 6,
    name: 'Add Customer',
    href: '/admin/add_customer',
  },
  {
    id: 7,
    name: 'Customers',
    href: '/admin/customers',
  },
  {
    id: 8,
    name: 'Services',
    href: '/admin/services',
  },
];

const dashboard = [
  {
    id: 1,
    role: 'Open for all',
    title: 'All Orders',
    href: '/orders',
    hrefTitle: 'List of order +',
    image: turbocharger,
  },
  {
    id: 2,
    role: 'Open for Leads',
    title: 'New Orders',
    href: '/new_order',
    hrefTitle: 'Add Order +',
    image: turbocharger,
  },
  {
    id: 3,
    role: 'Open for Admins',
    title: 'Employees',
    href: '/employees',
    hrefTitle: 'List of Employees +',
    image: transmission,
  },
  {
    id: 4,
    role: 'Open for Admins',
    title: 'Add Employees',
    href: '/add_employee',
    hrefTitle: 'Add Employee +',
    image: carBrake,
  },
  {
    id: 5,
    role: 'Service and Repairs',
    title: 'Engine Service & Repair',
    href: '/',
    hrefTitle: 'Read More +',
    image: engine,
  },
  {
    id: 6,
    role: 'Service and Repairs',
    title: 'Tyre & Wheels',
    href: '/',
    hrefTitle: 'Read More +',
    image: carWheel,
  },
  {
    id: 7,
    role: 'Service and Repairs',
    title: 'Denting & Painting',
    href: '/',
    hrefTitle: 'Read More +',
    image: carSpray,
  },
  {
    id: 8,
    role: 'Service and Repairs',
    title: 'Engine Service & Repair',
    href: '/',
    hrefTitle: 'Read More +',
    image: engine,
  },
  {
    id: 9,
    role: 'Service and Repairs',
    title: 'Battery Service',
    href: '/',
    hrefTitle: 'Read More +',
    image: carWheel,
  },
];

const orders = [
  {
    orderId: 1,
    customerName: 'Tewedaj Shola',
    customerEmail: 'Tewedaj@mail.com',
    customerPhone: '+251 99 123 4567',
    vehicle: 'Honda Civic',
    vehicleYear: 2022,
    vehiclePlate: 'ABC123',
    orderDate: '31/05/2025',
    receivedBy: 'Admin Bekele',
    orderStatus: 'Completed',
  },
  {
    orderId: 2,
    customerName: 'Jasmine Albeshir',
    customerEmail: 'jasmine@mail.com',
    customerPhone: '+251 998 765 4321',
    vehicle: 'BMW X7',
    vehicleYear: 2023,
    vehiclePlate: '0101AD',
    orderDate: '31/05/2025',
    receivedBy: 'Admin Bekele',
    orderStatus: 'In progress',
  },
  {
    orderId: 3,
    customerName: 'Edom Debebe',
    customerEmail: 'edom@mail.com',
    customerPhone: '+251 957 321 6540',
    vehicle: 'Honda Civic',
    vehicleYear: 2013,
    vehiclePlate: 'CG66330',
    orderDate: '25/05/2025',
    receivedBy: 'Admin Bekele',
    orderStatus: 'In progress',
  },
  {
    orderId: 4,
    customerName: 'Selemon Hailu',
    customerEmail: 'selemon@mail.com',
    customerPhone: '+251 906 654 3210',
    vehicle: 'BMW',
    vehicleYear: 2020,
    vehiclePlate: 'BMW1234',
    orderDate: '24/05/2025',
    receivedBy: 'Admin Bekele',
    orderStatus: 'In progress',
  },
  {
    orderId: 5,
    customerName: 'Bogey Big',
    customerEmail: 'bbiggt@marketwatch.com',
    customerPhone: '+251 734 123 8901',
    vehicle: 'Toyota Corolla',
    vehicleYear: 2018,
    vehiclePlate: 'TOY1234',
    orderDate: '24/05/2025',
    receivedBy: 'Admin Bekele',
    orderStatus: 'Completed',
  },
  {
    orderId: 6,
    customerName: 'Skip Riseley',
    customerEmail: 'sriseleys@forbes.com',
    customerPhone: '+251 787 321 8901',
    vehicle: 'Dodge Avenger',
    vehicleYear: 2000,
    vehiclePlate: 'MK2000',
    orderDate: '23/05/2025',
    receivedBy: 'Admin Bekele',
    orderStatus: 'In progress',
  },
  {
    orderId: 7,
    customerName: 'Biruk Tadesse',
    customerEmail: 'bura@bt.com',
    customerPhone: '+251 907 123 8901',
    vehicle: 'Toyota Corolla',
    vehicleYear: 2022,
    vehiclePlate: '678ABC',
    orderDate: '23/05/2025',
    receivedBy: 'Admin Bekele',
    orderStatus: 'In progress',
  },
  {
    orderId: 8,
    customerName: 'Samuel Johnson',
    customerEmail: 'sami@bt.com',
    customerPhone: '+251 934 567 8901',
    vehicle: 'Dodge Avenger',
    vehicleYear: 2022,
    vehiclePlate: 'TD487DD',
    orderDate: '23/05/2025',
    receivedBy: 'Admin Bekele',
    orderStatus: 'Received',
  },
];

const employees = [
  {
    id: 1,
    active: 'Yes',
    firstName: 'Employee',
    lastName: 'Test',
    email: 'testadugna@gmail.com',
    phone: '+251 99 123 4567',
    addedDate: '01-19-2026 | 18:30',
    role: 'Employee',
  },
  {
    id: 2,
    active: 'Yes',
    firstName: 'EmployeeName',
    lastName: 'EmployeeLast',
    email: 'employee@gmail.com',
    phone: '+251 98 765 4321',
    addedDate: '01-19-2026 | 16:30',
    role: 'Manager',
  },
  {
    id: 3,
    active: 'Yes',
    firstName: 'Adugna',
    lastName: 'Bekele',
    email: 'aadug17@gmail.com',
    phone: '+251 94 321 6540',
    addedDate: '01-16-2026 | 10:48',
    role: 'Employee',
  },
  {
    id: 4,
    active: 'Yes',
    firstName: 'Admin',
    lastName: 'Bekele',
    email: 'admin@gmail.com',
    phone: '+251 99 123 8901',
    addedDate: '01-16-2026 | 10:44',
    role: 'Admin',
  },
];

export {
  navLinks,
  contactInfo,
  socialLinks,
  services,
  address,
  footerLink,
  aboutUs,
  additionalServices,
  adminMenu,
  dashboard,
  orders,
  employees,
  play,
  garageVideo,
  automotiveVideo,
  image1,
  image2,
  image3,
  image4,
  image5,
  banner,
  aboutBg,
  contactBg,
  serviceBg,
  google,
  github,
};
