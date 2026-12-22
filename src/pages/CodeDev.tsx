import schoolLogo from "@/assets/logo-ltp-ina.jpg.asset.json";
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const htmlCode = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LABEI-LTP-INA - Lycée Technique Professionnel d'Ina</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Header -->
  <header class="header" id="header">
    <div class="container header-inner">
      <a href="#accueil" class="logo"><img src="${schoolLogo.url}" alt="Logo du Lycée Technique Professionnel d’Ina">LABEI-LTP-INA</a>
      <nav class="nav" id="nav">
        <a href="#accueil">Accueil</a>
        <a href="#apropos">Présentation</a>
        <a href="#filieres">Filières</a>
        <a href="#actualites">Actualités</a>
        <a href="#contact">Contact</a>
      </nav>
      <button class="menu-btn" id="menuBtn">☰</button>
    </div>
  </header>

  <!-- Hero -->
  <section class="hero" id="accueil">
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <h1>Lycée Technique Professionnel d'Ina</h1>
      <p>Année scolaire 2026–2027</p>
      <div class="hero-btns">
        <a href="#filieres" class="btn btn-primary">Découvrir</a>
        <a href="#contact" class="btn btn-outline">Nous contacter</a>
      </div>
    </div>
  </section>

  <!-- Présentation -->
  <section class="section" id="apropos">
    <div class="container">
      <h2 class="section-title">Présentation du lycée</h2>
      <p class="section-text">
        Situé à Ina, commune de Bembéréké (Borgou), LABEI-LTP-INA forme
        dans les métiers du tertiaire, de l’industrie et du bâtiment.
        Le lycée est un établissement public mixte sous tutelle du MESTFP.
      </p>
      <h3>Le lycée en images</h3>
      <p>Les photos de l’établissement sont disponibles sur le site officiel, dans la page Présentation.</p>
    </div>
  </section>

  <!-- Filières -->
  <section class="section section-alt" id="filieres">
    <div class="container">
      <h2 class="section-title">Nos Filières</h2>
      <h3>Filières menant au CAP</h3>
      <div class="grid">
        <div class="card"><h3>Secrétariat (G1)</h3><p>Techniques de secrétariat, gestion administrative, bureautique et communication professionnelle.</p></div>
        <div class="card"><h3>Comptabilité (G2)</h3><p>Comptabilité générale, gestion financière, fiscalité et analyse des comptes d'entreprises.</p></div>
        <div class="card"><h3>Commerce (G3)</h3><p>Techniques commerciales, marketing, gestion des stocks et négociation commerciale.</p></div>
        <div class="card"><h3>Électrotechnique (F3)</h3><p>Installations électriques domestiques et industrielles, automatisme et maintenance des équipements électriques.</p></div>
        <div class="card"><h3>Construction en Bâtiment (CB)</h3><p>Techniques de construction, lecture de plans, coffrage, ferraillage et réalisation d'ouvrages de bâtiment.</p></div>
        <div class="card"><h3>Mécanique Automobile (MA)</h3><p>Diagnostic, entretien et réparation de véhicules automobiles, moteurs et systèmes mécaniques.</p></div>
        <div class="card"><h3>Opérateur-Géomètre (OG)</h3><p>Levés topographiques, bornage, cartographie et utilisation d'instruments de mesure sur le terrain.</p></div>
        <div class="card"><h3>Ouvrage en Bois et en Bâtiment (OBB)</h3><p>Fabrication et pose d'ouvrages en bois pour le bâtiment : charpente, menuiserie, coffrage et agencement.</p></div>
      </div>
      <h3>Filières spécifiques</h3>
      <div class="grid">
        <div class="card"><h3>Installation et Maintenance en Informatique (IMI)</h3><p>Installation, configuration, maintenance et dépannage de systèmes informatiques et réseaux locaux.</p></div>
        <div class="card"><h3>Eau et Assainissement (EA)</h3><p>Adduction d'eau potable, assainissement des eaux usées, plomberie et gestion des réseaux hydrauliques.</p></div>
        <div class="card"><h3>Technicien en Étude du Bâtiment (TEB)</h3><p>Dessin technique du bâtiment, étude de structures, lecture et conception de plans architecturaux.</p></div>
        <div class="card"><h3>Réalisation de Gros Œuvre (RGO)</h3><p>Construction de structures porteuses, fondations, murs, dalles et ouvrages en béton armé.</p></div>
      </div>

    </div>
  </section>

  <section class="section section-alt" id="actualites">
    <div class="container"><h2 class="section-title">Actualités</h2><p>Consultez les publications de l’administration sur le site officiel LABEI-LTP-INA.</p></div>
  </section>

  <!-- Contact -->
  <section class="section" id="contact">
    <div class="container">
      <h2 class="section-title">Contact</h2>
      <div class="contact-grid">
        <div class="contact-info">
          <p><strong>Adresse :</strong> Ina, Bembéréké, Borgou, Bénin</p>
          <p><strong>Email :</strong> ltpina@education.gouv.bj</p>
          <p><strong>Tél :</strong> +229 XX XX XX XX</p>
        </div>
        <form class="contact-form" id="contactForm">
          <input type="text" placeholder="Votre nom" required>
          <input type="email" placeholder="Votre email" required>
          <textarea placeholder="Votre message" rows="4" required></textarea>
          <button type="submit" class="btn btn-primary">Envoyer</button>
        </form>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <p>&copy; LABEI-LTP-INA. Tous droits réservés.</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;

const cssCode = `/* === Reset & Base === */
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #292D29;
  line-height: 1.6;
}
a { text-decoration: none; color: inherit; }

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
}

/* === Header === */
.header {
  position: fixed;
  top: 0; left: 0; right: 0;
  background: #07552D;
  color: #fff;
  z-index: 100;
  padding: 0 20px;
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.4rem;
  font-weight: 700;
  color: #fff;
}
.logo img { width: 64px; height: 48px; object-fit: contain; background: #fff; border-radius: 6px; }
.nav a {
  color: rgba(255,255,255,0.8);
  margin-left: 24px;
  font-size: 0.95rem;
  transition: color 0.3s;
}
.nav a:hover { color: #F5E500; }
.menu-btn {
  display: none;
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
}

/* === Hero === */
.hero {
  position: relative;
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: #07552D;
  color: #fff;
  padding-top: 60px;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(7,85,45,0.85);
}
.hero-content {
  position: relative;
  z-index: 1;
  padding: 40px 20px;
}
.hero-content h1 {
  font-size: 2.5rem;
  margin-bottom: 16px;
  line-height: 1.2;
}
.hero-content p {
  font-size: 1.2rem;
  opacity: 0.85;
  margin-bottom: 32px;
}
.hero-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

/* === Buttons === */
.btn {
  display: inline-block;
  padding: 12px 28px;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
}
.btn-primary {
  background: #F5E500;
  color: #07552D;
}
.btn-primary:hover { background: #E3D500; }
.btn-outline {
  border-color: #fff;
  color: #fff;
  background: transparent;
}
.btn-outline:hover {
  background: rgba(255,255,255,0.1);
}

/* === Sections === */
.section {
  padding: 80px 0;
}
.section-alt {
  background: #F5F6F3;
}
.section-title {
  text-align: center;
  font-size: 2rem;
  color: #07552D;
  margin-bottom: 40px;
}
.section-text {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
  font-size: 1.05rem;
  color: #555;
}

/* === Grid & Cards === */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.card {
  background: #fff;
  border-radius: 10px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
}
.card h3 {
  color: #07552D;
  margin-bottom: 8px;
  font-size: 1.15rem;
}
.card p {
  color: #666;
  font-size: 0.95rem;
}

/* === Contact === */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
}
.contact-info p {
  margin-bottom: 12px;
  color: #555;
}
.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 12px;
  margin-bottom: 14px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
}
.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: #07552D;
}

/* === Footer === */
.footer {
  background: #07552D;
  color: rgba(255,255,255,0.7);
  text-align: center;
  padding: 24px 0;
  font-size: 0.9rem;
}

/* === Mobile === */
@media (max-width: 768px) {
  .nav { display: none; }
  .nav.active {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 60px; left: 0; right: 0;
    background: #07552D;
    padding: 20px;
  }
  .nav.active a { margin: 8px 0; }
  .menu-btn { display: block; }
  .hero-content h1 { font-size: 1.8rem; }
  .contact-grid { grid-template-columns: 1fr; }
}`;

const jsCode = `// Menu mobile
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Fermer le menu au clic sur un lien
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});

// Formulaire de contact
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Message envoyé avec succès !');
  form.reset();
});

// Scroll fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});`;

const CodeBlock = ({ title, code, lang }: { title: string; code: string; lang: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between bg-primary rounded-t-xl px-5 py-3">
        <span className="text-primary-foreground font-display font-bold text-sm">{title}</span>
        <Button variant="ghost" size="sm" onClick={handleCopy} className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
          {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
          {copied ? 'Copié !' : 'Copier'}
        </Button>
      </div>
      <pre className="bg-foreground/95 text-primary-foreground/90 p-5 rounded-b-xl overflow-x-auto text-sm leading-relaxed font-mono max-h-[500px] overflow-y-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
};

const CodeDev = () => {
  const ref = useScrollAnimation();

  return (
    <div ref={ref}>
      <section className="gradient-primary py-24 sm:py-32 text-center">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">Code Développeur</h1>
          <p className="text-primary-foreground/80 font-body text-lg max-w-2xl mx-auto">
            Code source HTML, CSS et JavaScript indépendant, prêt à copier dans VS Code.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="animate-on-scroll">
            <div className="bg-muted rounded-xl p-6 mb-8 border border-border">
              <h2 className="font-display text-xl font-bold text-foreground mb-2">📁 Structure des fichiers</h2>
              <p className="text-muted-foreground font-body text-sm mb-3">Créez 3 fichiers dans le même dossier :</p>
              <ul className="font-mono text-sm space-y-1 text-foreground">
                <li>📄 index.html</li>
                <li>🎨 style.css</li>
                <li>⚡ script.js</li>
              </ul>
            </div>

            <CodeBlock title="index.html" code={htmlCode} lang="html" />
            <CodeBlock title="style.css" code={cssCode} lang="css" />
            <CodeBlock title="script.js" code={jsCode} lang="javascript" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CodeDev;
