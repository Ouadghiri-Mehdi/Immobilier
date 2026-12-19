import media from './atlas-view-media.json' with {type:'json'};

const common={
 project:'Atlas View Resort',programmeId:'atlas-view-resort',group:'Aswar Groupe',
 destination:'maroc',city:'Marrakech',district:'atlas.address',enquiryLocation:'atlas.location',
 transaction:'sale',status:'À vendre',isDemo:false,publicationStatus:'published',projectProgramme:true,
 currency:'DH',price:null,priceLabel:'Prix sur demande',variantPricing:true,variantPresentation:true,
 contactVariantPrice:true,enquiryArea:true,contactIncludeCity:true,mediaNote:false,enquiryPrompt:'atlas.enquiryPrompt',
 pdf:{src:'/assets/properties/atlas-view-resort/atlas-view-resort-brochure-fr.pdf',filename:'atlas-view-resort-brochure-fr.pdf',sizeBytes:9427717,label:'atlas.document'},
};
function gallery(keys){const images=keys.map(key=>media[key]);return {photos:images.map(image=>image.src),photoMedia:images,photoAlts:images.map(image=>image.alt),mediaAlt:images[0].alt};}
const columns=[{key:'surfaceDescription',label:'atlas.surface',kind:'text'}];
function typology(id,label,type,area,surfaceDescription){return {id,label,type,...(area?{area,areaFrom:true}:{}),surfaceDescription,price:null,priceLabel:'Prix sur demande'};}

export const atlasViewOffers=[{
 ...common,id:'atlas-view-resort',title:'Atlas View Resort',category:'achat-vente',saleMarket:'off-plan',
 programmeType:'Programme neuf / sur plan',type:'atlas.residential.types',enquiryType:'atlas.residential.types',
 description:'atlas.residential.description',detail:'atlas.residential.detail',
 features:['atlas.feature.group','atlas.feature.pool','atlas.feature.padel','atlas.feature.children','atlas.feature.green','atlas.feature.parking','atlas.feature.lifts','atlas.feature.concierge','atlas.feature.cameras','atlas.feature.insulation','atlas.feature.kitchens'],
 variants:{columns,rows:[
  typology('studio','atlas.type.studio','Studio',47,'atlas.area.studio'),
  typology('appartement','atlas.type.apartment','Appartement',67,'atlas.area.apartment'),
  typology('duplex','Duplex','Duplex',95,'atlas.area.duplex'),
  {...typology('villa-isolee','atlas.type.detached','Villa',null,'atlas.area.villa'),brochureAreaMin:430},
  {...typology('villa-jumelee','atlas.type.semiDetached','Villa',null,'atlas.area.villa'),brochureAreaMin:430},
 ],note:'atlas.villaAreaNote'},
 ...gallery(['overview','apartment','studio','duplex','detached-villa','semi-detached-villa','pool','padel']),
 videoWithGallery:true,
 video:{src:'/assets/properties/atlas-view-resort/atlas-view-resort.mp4',poster:'/assets/properties/atlas-view-resort/atlas-view-video-poster.webp',width:848,height:480,label:'atlas.videoLabel',autoPlay:false,preload:'none',pauseWhenHidden:true,allVariants:true},
},{
 ...common,id:'atlas-view-resort-professionnels',title:'atlas.professional.title',category:'locaux-professionnels',
 type:'atlas.professional.types',enquiryType:'atlas.professional.types',
 description:'atlas.professional.description',detail:'atlas.professional.detail',
 features:['atlas.feature.group','atlas.feature.business','atlas.feature.shops','atlas.feature.green'],
 variants:{columns,rows:[
  typology('bureaux','atlas.type.offices','Bureau',60,'atlas.area.offices'),
  typology('magasin','atlas.type.shop','Local commercial',50,'atlas.area.shop'),
  typology('showroom','Showroom','Showroom',50,'atlas.area.shop'),
 ]},
 ...gallery(['business-centre','shops-showrooms','business-entrance']),
}];
