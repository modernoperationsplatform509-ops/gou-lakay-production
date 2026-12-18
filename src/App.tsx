import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

type Language = "fr" | "ht" | "en";

const copy = {
  fr: {
    nav: ["Accueil", "Notre histoire", "Produits", "Engagements", "Partenaires", "Contact"],
    eyebrow: "LE GOÛT AUTHENTIQUE D’HAÏTI",
    title: "Les richesses de notre terre, transformées avec soin.",
    intro: "Gou Lakay Production valorise les produits agricoles haïtiens à travers une transformation locale, attentive et tournée vers l’avenir.",
    products: "Découvrir nos produits", story: "Notre engagement",
    section: "Nos familles de produits",
    sectionIntro: "Des saveurs inspirées du terroir haïtien. Les formats, disponibilités et prix sont confirmés avec notre équipe.",
    items: ["Mamba", "Confitures"],
    promise: "Valoriser la production locale",
    promiseText: "Contribuer à réduire le gaspillage des récoltes et à encourager la consommation des produits locaux.",
    contact: "Parlons de votre commande",
    contactText: "Écrivez-nous sur WhatsApp pour connaître les produits disponibles, les formats et les modalités de livraison.",
    order: "Contacter Gou Lakay",
    footer: "Produit en Haïti • Morne-Rouge, Plaine du Nord"
  },
  ht: {
    nav: ["Akèy", "Istwa nou", "Pwodwi", "Angajman", "Patnè", "Kontak"],
    eyebrow: "GOU OTANTIK AYITI",
    title: "Richès tè nou an, transfòme avèk swen.",
    intro: "Gou Lakay Production mete pwodwi agrikòl ayisyen yo an valè atravè transfòmasyon lokal ki fèt avèk atansyon.",
    products: "Dekouvri pwodwi nou yo", story: "Angajman nou",
    section: "Fanmi pwodwi nou yo",
    sectionIntro: "Bon gou ki soti nan tè ayisyen an. Kontakte ekip nou an pou konnen fòma, disponiblite ak pri yo.",
    items: ["Manba", "Konfitir"],
    promise: "Bay pwodiksyon lokal la valè",
    promiseText: "Ede diminye gaspiyaj rekòt yo epi ankouraje konsomasyon pwodwi lokal yo.",
    contact: "Ann pale sou kòmand ou",
    contactText: "Ekri nou sou WhatsApp pou konnen pwodwi ki disponib yo ak kondisyon livrezon yo.",
    order: "Kontakte Gou Lakay",
    footer: "Pwodui an Ayiti • Morne-Rouge, Plaine du Nord"
  },
  en: {
    nav: ["Home", "Our story", "Products", "Commitments", "Partners", "Contact"],
    eyebrow: "THE AUTHENTIC TASTE OF HAITI",
    title: "The richness of our land, carefully transformed.",
    intro: "Gou Lakay Production celebrates Haitian agricultural products through thoughtful local processing.",
    products: "Discover our products", story: "Our commitment",
    section: "Our product families",
    sectionIntro: "Flavours inspired by Haiti. Contact our team to confirm formats, availability and prices.",
    items: ["Mamba", "Jams"],
    promise: "Supporting local production",
    promiseText: "Helping reduce harvest waste and encouraging the consumption of locally made products.",
    contact: "Let’s discuss your order",
    contactText: "Message us on WhatsApp to ask about available products and delivery arrangements.",
    order: "Contact Gou Lakay",
    footer: "Made in Haiti • Morne-Rouge, Plaine du Nord"
  }
};

const productDescriptions = [
  "Une pâte traditionnelle inspirée des saveurs haïtiennes.",
  "Des préparations fruitées à découvrir selon les disponibilités.",
];

export default function App() {
  const [catalogueStatus, setCatalogueStatus] = useState("Chargement…");
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => {
    supabase.from("products").select("id,name_fr,name_ht,name_en,description_fr,product_variants(id,format_label,price_htg,price_usd,stock_quantity)").eq("is_active", true).eq("product_variants.is_active", true)
      .then(({data,error}) => {
        setProducts(data || []);
        setCatalogueStatus(error ? "Catalogue indisponible." : data?.length ? "Catalogue connecté." : "Produits bientôt disponibles.");
      });
  }, []);
  const [language, setLanguage] = useState<Language>("fr");
  const t = copy[language];
  const phone = "50940622865";
  const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent("Bonjour Gou Lakay Production, je souhaite avoir des informations sur vos produits.")}`;

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Gou Lakay Production">
          <span className="brand-mark">GL</span>
          <span>GOU LAKAY <small>PRODUCTION</small></span>
        </a>
        <nav aria-label="Navigation principale">
          {t.nav.map((item, i) => <a key={item} href={["#home", "#story", "#products", "#commitments", "#partners", "#contact"][i]}>{item}</a>)}
        </nav>
        <div className="languages" aria-label="Choisir la langue">
          {(["fr", "ht", "en"] as Language[]).map(lang =>
            <button key={lang} className={language === lang ? "active" : ""} onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</button>
          )}
        </div>
      </header>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#products">{t.products}</a>
            <a className="button secondary" href="#story">{t.story}</a>
          </div>
        </div>
        <div className="hero-art" role="img" aria-label="Illustration abstraite de feuilles et de récoltes">
          <div className="sun"></div><div className="leaf leaf-one"></div><div className="leaf leaf-two"></div><div className="leaf leaf-three"></div>
          <span className="art-caption">DE LA TERRE<br/>À VOTRE TABLE</span>
        </div>
      </section>
      <section className="section products" id="products">
        <p className="eyebrow">GOU LAKAY PRODUCTION</p>
        <h2>{t.section}</h2>
        <p className="section-intro">{t.sectionIntro}</p><p role="status">{catalogueStatus}</p>
        <div className="product-grid">
          {products.map((product, i) => <article className="product-card" key={product.id}>
            <div className={`product-art art-${(i % 2) + 1}`}><span>{String(i + 1).padStart(2, "0")}</span></div>
            <div className="product-info">
              <h3>{language === "ht" ? product.name_ht || product.name_fr : language === "en" ? product.name_en || product.name_fr : product.name_fr}</h3>
              <p>{product.description_fr || ""}</p>
              {product.product_variants?.map((v:any) => <p key={v.id}>{v.format_label} {v.price_htg != null ? `— ${v.price_htg} HTG` : ""} {v.price_usd != null ? `— $${v.price_usd}` : ""}</p>)}
            </div>
          </article>)}
        </div>
      </section>
      <section className="commitment" id="story">
        <div className="commitment-number">01 / 03</div>
        <div id="commitments">
          <p className="eyebrow">NOTRE RAISON D’ÊTRE</p>
          <h2>{t.promise}</h2>
          <p>{t.promiseText}</p>
        </div>
      </section>
      <section className="contact-section" id="contact">
        <p className="eyebrow">RESTONS EN CONTACT</p>
        <h2>{t.contact}</h2>
        <p>{t.contactText}</p>
        <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">{t.order}</a>
        <div id="partners" className="partner-note">Ambassadeurs et partenaires : les candidatures et informations seront publiées ici.</div>
      </section>
      <footer><span>GOU LAKAY PRODUCTION</span><span>{t.footer}</span><span>goulakayproduction@gmail.com • +509 4062-2865</span></footer>
    </main>
  );
}
