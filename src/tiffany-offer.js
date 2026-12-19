import media from './tiffany-media.json' with {type:'json'};

export const tiffanyOffer={
 id:'tiffany-luxury-living',project:'Tiffany Luxury Living',title:'Tiffany Luxury Living',
 destination:'maroc',city:'Marrakech',district:'tiffany.address',enquiryLocation:'tiffany.location',
 category:'achat-vente',saleMarket:'off-plan',programmeType:'Programme neuf / sur plan',
 status:'À vendre',transaction:'sale',isDemo:false,publicationStatus:'published',projectProgramme:true,
 type:'tiffany.types',currency:'DH',priceBasis:'m²',price:18000,priceFrom:true,
 priceNote:'tiffany.duplexRate',priceCondition:'tiffany.generalConditions',
 variantPricing:true,variantPresentation:true,contactVariantPrice:true,enquiryArea:true,contactIncludeCity:true,
 defaultPaymentMode:'plan-50-50',paymentModes:[{id:'plan-50-50',label:'tiffany.paymentLabel',terms:'tiffany.payment',priceCondition:'tiffany.payment'}],
 description:'tiffany.description',detail:'tiffany.detail',delivery:'tiffany.delivery',
 features:['tiffany.feature.building','tiffany.feature.pool','tiffany.feature.gym','tiffany.feature.station'],
 variants:{columns:[{key:'areaRange',label:'tiffany.area',kind:'area'}],rows:[
  {id:'studio',label:'tiffany.type.studio',type:'Studio',area:43,areaRange:[43,71],price:23000,rateMax:27000,priceCondition:'tiffany.payment'},
  {id:'appartement',label:'tiffany.type.apartment',type:'Appartement',area:84,areaRange:[84,103],price:25000,priceCondition:'tiffany.payment'},
  {id:'duplex',label:'tiffany.type.duplex',type:'Duplex',area:166,areaRange:[166,203],price:18000,priceCondition:'tiffany.payment'},
 ],note:'tiffany.typologyNote'},
 photos:media.map(image=>image.src),photoMedia:media,photoAlts:media.map(image=>image.alt),mediaAlt:media[0].alt,mediaNote:false,
 videoWithGallery:true,
 video:{src:'/assets/properties/tiffany-luxury-living/tiffany-luxury-living.mp4',poster:'/assets/properties/tiffany-luxury-living/tiffany-video-poster.webp',width:960,height:544,label:'tiffany.videoLabel',autoPlay:false,preload:'none',pauseWhenHidden:true,allVariants:true},
};
