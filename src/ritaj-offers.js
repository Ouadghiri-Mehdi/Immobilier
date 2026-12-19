import media from './ritaj-media.json' with {type:'json'};

const apartmentPlan='ritaj.apartments.payment';
const commercialPlan='ritaj.commercial.payment';
const common={
 project:'Résidence Ritaj',programmeId:'residence-ritaj',destination:'maroc',city:'Marrakech',district:'boulevard Route d’Essaouira',
 enquiryLocation:'Marrakech — boulevard Route d’Essaouira',status:'À vendre',transaction:'sale',
 isDemo:false,publicationStatus:'published',projectProgramme:true,currency:'DH',priceBasis:'m²',priceFrom:true,
 variantPricing:true,contactVariantPrice:true,
 mediaNote:false,
 pdf:{src:'/assets/properties/residence-ritaj/residence-ritaj-descriptif-technique-fr.pdf',filename:'residence-ritaj-descriptif-technique-fr.pdf',sizeBytes:22046732},
};
function gallery(keys){const images=keys.map(key=>media[key]);return {photos:images.map(image=>image.src),photoMedia:images,photoAlts:images.map(image=>image.alt),mediaAlt:images[0].alt};}

export const ritajOffers=[{
 ...common,id:'residence-ritaj-appartements',title:'ritaj.apartments.title',category:'achat-vente',saleMarket:'off-plan',
 type:'Appartement',programmeType:'Programme neuf / sur plan',enquiryType:'Appartement',price:14500,area:60,areaRange:[60,100],areaLabel:'ritaj.areaRange',
 priceCondition:apartmentPlan,priceNote:'ritaj.apartments.rateNote',
 defaultPaymentMode:'apartment-plan',paymentModes:[{id:'apartment-plan',label:'ritaj.apartments.planLabel',terms:apartmentPlan,priceCondition:apartmentPlan}],
 description:'ritaj.apartments.description',detail:'ritaj.apartments.detail',
 features:['ritaj.feature.offPlan','ritaj.feature.gated','ritaj.feature.floors','ritaj.feature.pools','ritaj.feature.pedestrian','ritaj.feature.rooftops','ritaj.feature.parking','ritaj.feature.lifts','ritaj.feature.kitchen','ritaj.feature.wardrobes','ritaj.feature.glazing','ritaj.feature.flooring','ritaj.feature.aircon','ritaj.feature.finance'],
 variants:{columns:[],rows:[1,2,3].map(beds=>({id:beds+'-chambre'+(beds>1?'s':''),label:'ritaj.type.'+beds,type:'Appartement',beds,price:null,priceLabel:'ritaj.typologyPrice',priceCondition:apartmentPlan})),note:'ritaj.apartments.typologyNote'},
 ...gallery(['exterior','commercial','rooftop','living','kitchen','wardrobes']),
 videoWithGallery:true,
 video:{src:'/assets/properties/residence-ritaj/residence-ritaj-appartement.mp4',poster:'/assets/properties/residence-ritaj/residence-ritaj-video-poster.webp',width:1080,height:1920,label:'ritaj.videoLabel',pauseWhenHidden:true,autoPlayWhenVisible:true,fit:'contain'},
},{
 ...common,id:'residence-ritaj-commerces',title:'ritaj.commercial.title',category:'locaux-professionnels',
 type:'Local commercial',enquiryType:'Local commercial',price:40000,
 priceCondition:commercialPlan,priceNote:'ritaj.commercial.priceNote',
 defaultPaymentMode:'commercial-plan',paymentModes:[{id:'commercial-plan',label:'ritaj.commercial.planLabel',terms:commercialPlan,priceCondition:commercialPlan}],
 description:'ritaj.commercial.description',detail:'ritaj.commercial.detail',
 features:['ritaj.commercial.feature.gallery','ritaj.feature.finance'],
 ...gallery(['commercial','exterior','night']),
}];
