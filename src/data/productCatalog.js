import adhdWakefulness from "./products/adhdWakefulness";
import antiAnxiety from "./products/antiAnxiety";
import antiBiotics from "./products/antiBiotics";
import antiParasite from "./products/antiParasite";
import bloodPressure from "./products/bloodPressure";
import edMedicines from "./products/edMedicines";
import hypoLipidaemic from "./products/hypoLipidaemic";
import painKiller from "./products/painKiller";
import steroids from "./products/steroids";

import ArogyavardhiniVati from "../assets/arogyavardhini-vati.webp";
import AshwagandhaCapsules from "../assets/ashwagandha-capsules.webp";
import Ashwagandha from "../assets/ashwagandha.webp";
import DhanwantharamThailam from "../assets/dhanwantharam-thailam.webp";
import MahanarayanTail from "../assets/mahanarayan-tail.webp";
import NeemFaceWash from "../assets/neem-face-wash.webp";
import Aspadol100 from "../assets/painKiller/aspadol-100.webp";
import Aspadol50 from "../assets/painKiller/aspadol-50.webp";
import AspadolER150 from "../assets/painKiller/aspadol-er-150.webp";
import AspadolER200Alt from "../assets/painKiller/aspadol-er-200-alt.webp";
import AspadolER200 from "../assets/painKiller/aspadol-er-200.webp";
import Tapaday100 from "../assets/painKiller/tapaday-100.webp";
import Tapaday200 from "../assets/painKiller/tapaday-200.webp";
import Typenta100 from "../assets/painKiller/typenta-100-mg.webp";
import SeptilinSyrup from "../assets/septilin-syrup.webp";
import TriphalaChurna from "../assets/triphala-churna.webp";

const productCatalog = [
  painKiller,
  antiAnxiety,
  antiParasite,
  adhdWakefulness,
  edMedicines,
  steroids,
  antiBiotics,
  bloodPressure,
  hypoLipidaemic,
  {
    slug: "tapentadol",
    title: "Tapentadol Formulations",
    subtitle: "Tapentadol tablets",
    products: [
      {
        slug: "typenta-100-mg",
        name: "TYPENTA 100 MG",
        subtitle: "Tapentadol Hydrochloride 100 mg tablets",
        strength: "100 mg",
        dosageForm: "Tablet",
        therapeuticCategory: "Tapentadol formulations",
        packing: "On request",
        supplyType: "Subject to applicable regulations",
        image: Typenta100,
        images: [Typenta100],
        shortDescription:
          "Tapentadol Hydrochloride 100 mg tablets in oral tablet form.",
      },
      {
        slug: "aspadol-er-200-mg",
        name: "ASPADOL ER 200 MG",
        subtitle: "Tapentadol 200 mg extended-release tablets",
        strength: "200 mg",
        dosageForm: "Extended-release tablet",
        therapeuticCategory: "Tapentadol formulations",
        packing: "On request",
        supplyType: "Subject to applicable regulations",
        image: AspadolER200Alt,
        images: [AspadolER200Alt, AspadolER200],
        shortDescription:
          "Tapentadol 200 mg extended-release tablets in packaged blister form.",
      },
      {
        slug: "tapaday-100-mg",
        name: "TAPADAY 100 MG",
        subtitle: "Tapentadol 100 mg tablets",
        strength: "100 mg",
        dosageForm: "Tablet",
        therapeuticCategory: "Tapentadol formulations",
        packing: "On request",
        supplyType: "Subject to applicable regulations",
        image: Tapaday100,
        images: [Tapaday100],
        shortDescription:
          "Tapentadol 100 mg tablets supplied in a pharmaceutical blister pack.",
      },
      {
        slug: "tapaday-200-mg",
        name: "TAPADAY 200 MG",
        subtitle: "Tapentadol 200 mg tablets",
        strength: "200 mg",
        dosageForm: "Tablet",
        therapeuticCategory: "Tapentadol formulations",
        packing: "On request",
        supplyType: "Subject to applicable regulations",
        image: Tapaday200,
        images: [Tapaday200],
        shortDescription:
          "Tapentadol 200 mg tablets presented in box and blister packaging.",
      },
      {
        slug: "aspadol-100-mg",
        name: "ASPADOL 100 MG",
        subtitle: "Tapentadol 100 mg tablets",
        strength: "100 mg",
        dosageForm: "Tablet",
        therapeuticCategory: "Tapentadol formulations",
        packing: "On request",
        supplyType: "Subject to applicable regulations",
        image: Aspadol100,
        images: [Aspadol100],
        shortDescription:
          "Tapentadol 100 mg tablets in pharmaceutical strip packaging.",
      },
      {
        slug: "aspadol-50-mg",
        name: "ASPADOL 50 MG",
        subtitle: "Tapentadol 50 mg tablets",
        strength: "50 mg",
        dosageForm: "Tablet",
        therapeuticCategory: "Tapentadol formulations",
        packing: "On request",
        supplyType: "Subject to applicable regulations",
        image: Aspadol50,
        images: [Aspadol50],
        shortDescription:
          "Tapentadol 50 mg tablets available in packaged blister strips.",
      },
      {
        slug: "aspadol-er-150-mg",
        name: "ASPADOL ER 150 MG",
        subtitle: "Tapentadol 150 mg extended-release tablets",
        strength: "150 mg",
        dosageForm: "Extended-release tablet",
        therapeuticCategory: "Tapentadol formulations",
        packing: "On request",
        supplyType: "Subject to applicable regulations",
        image: AspadolER150,
        images: [AspadolER150],
        shortDescription:
          "Tapentadol 150 mg extended-release tablets in blister packaging.",
      },
      {
        slug: "aspadol-er-200-mg-standard",
        name: "ASPADOL ER 200 MG",
        subtitle: "Tapentadol 200 mg extended-release tablets",
        strength: "200 mg",
        dosageForm: "Extended-release tablet",
        therapeuticCategory: "Tapentadol formulations",
        packing: "On request",
        supplyType: "Subject to applicable regulations",
        image: AspadolER200,
        images: [AspadolER200, AspadolER200Alt],
        shortDescription:
          "Tapentadol 200 mg extended-release tablets in box and blister packaging.",
      },
    ],
  },
  {
    slug: "ayurvedic",
    title: "Ayurvedic & Herbal",
    subtitle: "Ayurvedic and herbal formulations",
    products: [
      {
        slug: "ashwagandha",
        name: "Ashwagandha",
        subtitle: "Ashwagandha tablet formulation",
        dosageForm: "Tablets",
        therapeuticCategory: "Ayurvedic",
        packing: "60 tablets",
        supplyType: "Subject to availability and applicable regulations",
        image: Ashwagandha,
        images: [Ashwagandha],
        shortDescription:
          "Single-herb tablet formulation prepared from ashwagandha root.",
      },
      {
        slug: "ashwagandha-capsules",
        name: "Ashwagandha Capsules",
        subtitle: "Ashwagandha root extract capsules",
        dosageForm: "Capsules",
        therapeuticCategory: "Ayurvedic",
        packing: "On request",
        supplyType: "Subject to availability and applicable regulations",
        image: AshwagandhaCapsules,
        images: [AshwagandhaCapsules],
        shortDescription:
          "Capsule formulation containing ashwagandha root extract.",
      },
      {
        slug: "mahanarayan-tail",
        name: "Mahanarayan Tail",
        subtitle: "Classical herbal oil preparation",
        dosageForm: "Oil",
        therapeuticCategory: "Ayurvedic",
        packing: "100 ml",
        supplyType: "Subject to availability and applicable regulations",
        image: MahanarayanTail,
        images: [MahanarayanTail],
        shortDescription:
          "Classical multi-herb oil preparation intended for external use.",
      },
      {
        slug: "triphala-churna",
        name: "Triphala Churna",
        subtitle: "Traditional herbal powder blend",
        dosageForm: "Powder",
        therapeuticCategory: "Ayurvedic",
        packing: "On request",
        supplyType: "Subject to availability and applicable regulations",
        image: TriphalaChurna,
        images: [TriphalaChurna],
        shortDescription:
          "Traditional powder blend of amalaki, bibhitaki and haritaki.",
      },
      {
        slug: "septilin-syrup",
        name: "Septilin Syrup",
        subtitle: "Herbal syrup formulation",
        dosageForm: "Syrup",
        therapeuticCategory: "Ayurvedic",
        packing: "200 ml",
        supplyType: "Subject to availability and applicable regulations",
        image: SeptilinSyrup,
        images: [SeptilinSyrup],
        shortDescription: "Multi-ingredient herbal syrup formulation.",
      },
      {
        slug: "dhanwantharam-thailam",
        name: "Dhanwantharam Thailam",
        subtitle: "Classical Kerala-style herbal oil",
        dosageForm: "Oil",
        therapeuticCategory: "Ayurvedic",
        packing: "200 ml",
        supplyType: "Subject to availability and applicable regulations",
        image: DhanwantharamThailam,
        images: [DhanwantharamThailam],
        shortDescription:
          "Classical Kerala-style herbal oil for external application.",
      },
      {
        slug: "arogyavardhini-vati",
        name: "Arogyavardhini Vati",
        subtitle: "Classical vati formulation",
        dosageForm: "Tablets",
        therapeuticCategory: "Ayurvedic",
        packing: "On request",
        supplyType: "Subject to availability and applicable regulations",
        image: ArogyavardhiniVati,
        images: [ArogyavardhiniVati],
        shortDescription:
          "Classical vati formulation described in traditional Ayurvedic texts.",
      },
      {
        slug: "purifying-neem-face-wash",
        name: "Purifying Neem Face Wash",
        subtitle: "Neem and turmeric herbal face wash",
        dosageForm: "Herbal Care",
        therapeuticCategory: "Herbal personal care",
        packing: "150 ml",
        supplyType: "Subject to availability and applicable regulations",
        image: NeemFaceWash,
        images: [NeemFaceWash],
        shortDescription: "Herbal face wash formulated with neem and turmeric.",
      },
    ],
  },
];

export function getProduct(categorySlug, productSlug) {
  const category = productCatalog.find((item) => item.slug === categorySlug);

  if (!category) return null;

  const product = category.products.find((item) => item.slug === productSlug);

  if (!product) return null;

  return {
    category,
    product,
  };
}

export function getAllProducts() {
  return productCatalog.flatMap((category) =>
    category.products.map((product) => ({
      ...product,
      categorySlug: category.slug,
      categoryTitle: category.title,
    })),
  );
}

export function getCategoryBySlug(categorySlug) {
  return (
    productCatalog.find((category) => category.slug === categorySlug) ?? null
  );
}

export function getCategoryProducts(categorySlug) {
  return getCategoryBySlug(categorySlug)?.products ?? [];
}

export function getCategoryUrl(categorySlug) {
  return `/products?category=${encodeURIComponent(categorySlug)}`;
}

export function getProductUrl(categorySlug, productSlug) {
  return `/product/${encodeURIComponent(categorySlug)}/${encodeURIComponent(productSlug)}`;
}

export default productCatalog;
