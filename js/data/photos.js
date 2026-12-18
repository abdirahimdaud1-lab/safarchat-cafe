/* Product photos: real SafarChat cups from the Brand Showcase. Hot drinks use the matching paper cup;
   cold drinks use the photographed clear cups with the liquid tinted to the drink's colour.
   Keyed by the product's art code (products.art in the database). Anything not listed is drawn (js/core/art.js). */
'use strict';

const PHOTOS = {
  "hot:green": "hot-green.jpg",
  "hot:brown": "hot-brown.jpg",
  "hot:sand": "hot-beige.jpg",
  "hot:milk": "hot-white-green.jpg",
  "hot:clay": "hot-white-brown.jpg",
  "hot:gold": "hot-band-beige.jpg",
  "frappe:#5A3624:#2B170E": "frappe-5a3624.jpg",
  "frappe:#6B4126:#3A2318": "frappe-6b4126.jpg",
  "frappe:#A87447:#6A3B1C": "frappe-a87447.jpg",
  "frappe:#C49A6C:#B5741F": "frappe-c49a6c.jpg",
  "frappe:#EFE3C8:#E2C48A": "frappe-efe3c8.jpg",
  "iced:#2E1A10:#4A2C1C": "iced-2e1a10.jpg",
  "iced:#3A2318:#5A3624": "iced-3a2318.jpg",
  "iced:#5F8F35:#F5F0E6": "iced-5f8f35.jpg",
  "iced:#6B4126:#EFE4CF": "iced-6b4126.jpg",
  "iced:#6E9A3C:#EEF0DC": "iced-6e9a3c.jpg",
  "iced:#6F8F3A:#A9C46A": "iced-6f8f3a.jpg",
  "iced:#79A447:#FFFFFF": "iced-79a447.jpg",
  "iced:#7A4A2B:#F2E2C4": "iced-7a4a2b.jpg",
  "iced:#8A5A2E:#F3E7D2": "iced-8a5a2e.jpg",
  "iced:#8CBF4A:#C9E59A": "iced-8cbf4a.jpg",
  "iced:#8E1F3A:#C4405C": "iced-8e1f3a.jpg",
  "iced:#9B2240:#D0506D": "iced-9b2240.jpg",
  "iced:#A8743F:#D9B98A": "iced-a8743f.jpg",
  "iced:#B9832A:#E2B85C": "iced-b9832a.jpg",
  "iced:#C7922F:#F4DFB0": "iced-c7922f.jpg",
  "iced:#C8344F:#E8687C": "iced-c8344f.jpg",
  "iced:#D9586A:#7AA648": "iced-d9586a.jpg",
  "iced:#D9823B:#F2B071": "iced-d9823b.jpg",
  "iced:#E6B93A:#F3D872": "iced-e6b93a.jpg",
  "iced:#F0A020:#F7C948": "iced-f0a020.jpg",
  "smoothie:#7B2D5B:#C8344F": "smoothie-7b2d5b.jpg",
  "smoothie:#A3B85A:#6A3B1C": "smoothie-a3b85a.jpg",
  "smoothie:#E2566D:#F7D046": "smoothie-e2566d.jpg",
  "smoothie:#EF7F8F:#9CC45A": "smoothie-ef7f8f.jpg",
  "smoothie:#F08A4B:#8CBF4A": "smoothie-f08a4b.jpg",
  "smoothie:#F2A93B:#F7D046": "smoothie-f2a93b.jpg"
};

/* Real menu photos (assets/photos/<product id>.jpg), from Pexels (free licence; see assets/photos/CREDITS.md).
   To use your own picture, replace the file with the same name. Products not listed fall back to drawings. */
const PRODUCT_PHOTOS = new Set(["hc1", "hc2", "hc3", "hc4", "hc5", "hc6", "hc7", "hc8", "hc9", "ic1", "ic2", "ic3", "ic4", "ic5", "ic6", "ht1", "ht2", "ht3", "ht4", "ht5", "ht6", "it1", "it2", "it3", "it4", "it5", "mt1", "mt2", "mt3", "mt4", "mt5", "rf1", "rf2", "rf3", "rf4", "rf5", "fr1", "fr2", "fr3", "fr4", "fr5", "sm1", "sm2", "sm3", "sm4", "sm5", "sm6", "bt1", "bt2", "bt3", "bt4", "bt5", "bt6", "bt7", "bt8", "pa1", "pa2", "pa3", "pa4", "pa5", "pa6", "pa7", "pa8", "pa9", "ck1", "ck2", "ck3", "ck4", "ck5", "ck6", "ck7", "sw1", "sw2", "sw3", "sw4", "sw5", "sw6"]);

/* Cold drinks are shown in our own clear SafarChat cold cup, filled with each drink
   (assets/cold/<id>.webp, made from the Packaging Collection cup). These win over the photos above. */
const COLD_CUPS = new Set(['fr1','fr2','fr3','fr4','fr5','ic1','ic2','ic3','ic4','ic5','ic6','it1','it2','it3','it4','it5','mt2','mt3','mt4','mt5','rf1','rf2','rf3','rf4','rf5','sm1','sm2','sm3','sm4','sm5','sm6']);
