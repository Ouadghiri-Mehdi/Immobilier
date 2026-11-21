// Coordonnées publiques de l’agence. Ne jamais mettre de clé API ici.
export const siteConfig = {
 name:'Sarouty Properties', tagline:'Deux destinations. Un art de vivre.',
 whatsappNumber:'212722624772', email:'', phone:'', address:'',
 contactEndpoint:'/api/contact', // Configuration sensible exclusivement côté serveur.
 demo:true,
};

// Diaporama uniquement : aucune vidéo n’est chargée par HeroMedia.
export const heroMediaConfig = {
 poster:'/assets/maroc-villa.jpg',
 posterAlt:'Illustration d’une villa contemporaine au Maroc, façade et espaces de vie ouverts sur le jardin.',
 video:{desktop:[],mobile:[]},
 intervalMs:3000,
 fadeMs:500,
 slides:[
  {src:'/assets/hero/hero-dubai.jpeg', label:'Dubaï',
   alt:'Vue de Dubaï et de sa skyline depuis une terrasse résidentielle.',
   position:{desktop:'center 50%',mobile:'56% center'}},
  {src:'/assets/hero/hero-maroc-villa-piscine.webp', label:'Marrakech',
   alt:'Illustration d’une villa avec piscine et arche centrale pour l’accueil Maroc.',
   position:{desktop:'50% 50%',mobile:'70% 50%'}},
 ],
};

// Visuel réservé à la carte Maroc de l’accueil.
export const homeDestinationMedia={
 maroc:{src:'/assets/home/maroc-villa1.png',position:{desktop:'50% 54%',mobile:'55% 54%'}},
};
