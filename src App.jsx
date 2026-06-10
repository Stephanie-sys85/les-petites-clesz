export default function LesPetitesCles() {
  const services = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
          <path d="M3 9.75L12 3l9 6.75V21a1 1 0 01-1 1H4a1 1 0 01-1-1V9.75z"/>
          <path d="M9 22V12h6v10"/>
          <path d="M12 7.5a1 1 0 100 2 1 1 0 000-2z" fill="currentColor" stroke="none"/>
        </svg>
      ),
      title: "Gestion de locations",
      sub: "Sérénité et rentabilité",
      text: "Gestion complète de votre bien : annonces, communication avec les voyageurs, suivi des réservations et optimisation de votre taux d'occupation.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
          <circle cx="8" cy="15" r="3"/>
          <path d="M11 15h7M15 12l3 3-3 3"/>
          <path d="M8 6V4m0 2a2 2 0 000 4"/>
        </svg>
      ),
      title: "Accueil voyageurs",
      sub: "Arrivées et départs en toute simplicité",
      text: "Check-in personnalisé, remise des clés, accueil chaleureux et coordination pour une arrivée fluide et rassurante à chaque séjour.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
          <path d="M4 20h16M7 20V8m10 12V8M4 8h16M4 8l8-5 8 5"/>
          <rect x="9" y="14" width="6" height="6"/>
        </svg>
      ),
      title: "Entretien et ménage",
      sub: "Propreté et confort garantis",
      text: "Préparation soignée entre chaque séjour, linge impeccable, contrôle qualité et mise en scène élégante pour impressionner dès l'entrée.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
          <path d="M3 17h18M5 17V9a7 7 0 0114 0v8"/>
          <ellipse cx="12" cy="18.5" rx="9" ry="1.5"/>
        </svg>
      ),
      title: "Assistance personnalisée",
      sub: "À votre service, à tout moment",
      text: "Interlocutrice unique, réactive et disponible 7j/7 pour répondre aux imprévus, accompagner vos voyageurs et préserver votre tranquillité.",
    },
  ];

  const testimonials = [
    { name: "Claire M.", text: "Un service irréprochable, réactif et très soigné. Mes voyageurs sont ravis et je gagne un temps précieux." },
    { name: "Julien R.", text: "Une vraie tranquillité d'esprit. Tout est géré avec élégance, sérieux et beaucoup d'attention." },
    { name: "Sophie T.", text: "Le niveau de finition est excellent. On sent tout de suite le positionnement premium." },
  ];

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#F0EBE0", color: "#1A2F52", minHeight: "100vh" }}>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .sans { font-family: 'Helvetica Neue', Arial, sans-serif; }
        .gold { color: #B8962E; }
        .nav-link { color: #1A2F52; text-decoration: none; font-family: 'Helvetica Neue', Arial, sans-serif; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; transition: color 0.2s; }
        .nav-link:hover { color: #B8962E; }
        .btn-gold { background: linear-gradient(135deg, #C9A84C, #B8962E); color: white; padding: 14px 32px; border-radius: 4px; font-size: 12px; font-family: 'Helvetica Neue', Arial, sans-serif; letter-spacing: 0.2em; text-transform: uppercase; text-decoration: none; display: inline-block; transition: opacity 0.2s, transform 0.2s; border: none; cursor: pointer; box-shadow: 0 4px 18px rgba(184,150,46,0.28); }
        .btn-gold:hover { opacity: 0.9; transform: translateY(-1px); }
        .btn-outline-gold { border: 1.5px solid #B8962E; color: #B8962E; padding: 14px 32px; border-radius: 4px; font-size: 12px; font-family: 'Helvetica Neue', Arial, sans-serif; letter-spacing: 0.2em; text-transform: uppercase; text-decoration: none; display: inline-block; transition: background 0.2s, color 0.2s; }
        .btn-outline-gold:hover { background: #B8962E; color: white; }
        .eyebrow { font-size: 11px; letter-spacing: 0.32em; text-transform: uppercase; color: #B8962E; font-family: 'Helvetica Neue', Arial, sans-serif; }
        .ornament { display: flex; align-items: center; gap: 16px; justify-content: center; margin: 12px 0; }
        .ornament::before, .ornament::after { content: ''; flex: 1; max-width: 80px; height: 1px; background: linear-gradient(to right, transparent, #B8962E); }
        .ornament::after { background: linear-gradient(to left, transparent, #B8962E); }
        .divider-double { display: flex; flex-direction: column; gap: 3px; align-items: center; }
        .divider-double span { display: block; width: 120px; height: 1px; background: linear-gradient(to right, transparent, #B8962E 30%, #B8962E 70%, transparent); }
        .service-card { background: white; border: 1px solid rgba(184,150,46,0.25); border-radius: 2px; padding: 36px 32px; position: relative; overflow: hidden; transition: transform 0.2s, box-shadow 0.2s; }
        .service-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, #B8962E, transparent); }
        .service-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(26,47,82,0.12); }
        .testimonial-card { background: white; border: 1px solid rgba(184,150,46,0.2); border-radius: 2px; padding: 32px; }
        .form-input { width: 100%; border: 1px solid rgba(184,150,46,0.35); border-radius: 2px; padding: 14px 18px; font-size: 14px; font-family: 'Helvetica Neue', Arial, sans-serif; color: #1A2F52; background: rgba(255,255,255,0.08); outline: none; transition: border-color 0.2s; }
        .form-input::placeholder { color: rgba(240,235,224,0.4); }
        .form-input:focus { border-color: #B8962E; background: rgba(255,255,255,0.12); }
        .check-row { display: flex; align-items: flex-start; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(184,150,46,0.15); }
        .check-row:last-child { border-bottom: none; }
        @media (max-width: 768px) {
          .hero-grid, .about-grid, .contact-grid { grid-template-columns: 1fr !important; }
          .services-grid { grid-template-columns: 1fr 1fr !important; }
          .nav-links { display: none !important; }
          .hero-title { font-size: 40px !important; }
          .stat-band { gap: 28px !important; }
        }
        @media (max-width: 480px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* HEADER */}
      <header style={{ position: "sticky", top: 0, zIndex: 30, borderBottom: "1px solid rgba(184,150,46,0.3)", background: "rgba(240,235,224,0.95)", backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo text */}
          <div style={{ lineHeight: 1 }}>
            <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#B8962E", marginBottom: 4 }}>Les Petites</div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 22, color: "#1A2F52", fontStyle: "italic", letterSpacing: "0.02em" }}>Clés de Stéphanie</div>
            <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase", color: "#B8962E", marginTop: 3 }}>Conciergerie</div>
          </div>

          <nav className="nav-links" style={{ display: "flex", gap: 36 }}>
            <a href="#services" className="nav-link">Services</a>
            <a href="#apropos" className="nav-link">À propos</a>
            <a href="#avis" className="nav-link">Avis</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <a href="#contact" className="btn-gold">Demander un devis</a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section style={{ position: "relative", overflow: "hidden", minHeight: "88vh", display: "flex", alignItems: "center" }}>
          {/* Texture bg */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 65% 40%, rgba(184,150,46,0.1) 0%, transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(26,47,82,0.06) 0%, transparent 45%)" }} />
          {/* Top/bottom gold lines */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, #B8962E 20%, #B8962E 80%, transparent)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, #B8962E 20%, #B8962E 80%, transparent)" }} />

          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px", width: "100%", position: "relative", zIndex: 1 }}>
            <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 72, alignItems: "center" }}>
              <div>
                {/* Badge */}
                <div style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "1px solid rgba(184,150,46,0.5)", padding: "8px 20px", marginBottom: 32 }}>
                  <span style={{ display: "block", width: 4, height: 4, background: "#B8962E", borderRadius: "50%" }} />
                  <span style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.32em", textTransform: "uppercase", color: "#B8962E" }}>Conciergerie pour locations saisonnières</span>
                  <span style={{ display: "block", width: 4, height: 4, background: "#B8962E", borderRadius: "50%" }} />
                </div>

                <h1 className="hero-title" style={{ fontFamily: "Georgia, serif", fontSize: 56, lineHeight: 1.15, color: "#1A2F52" }}>
                  Un service sur mesure,<br />
                  <em style={{ color: "#B8962E", fontStyle: "italic" }}>une tranquillité assurée.</em>
                </h1>

                <div className="divider-double" style={{ margin: "28px 0", alignItems: "flex-start" }}>
                  <span style={{ width: 80 }} />
                  <span style={{ width: 48 }} />
                </div>

                <p className="sans" style={{ fontSize: 16, lineHeight: 1.85, color: "#4A5568", maxWidth: 480 }}>
                  Stéphanie accompagne les propriétaires de locations saisonnières avec une conciergerie premium, attentive aux détails et pensée pour offrir une expérience irréprochable à chaque voyageur.
                </p>

                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 36 }}>
                  <a href="#services" className="btn-gold">Découvrir les services</a>
                  <a href="#contact" className="btn-outline-gold">Nous contacter</a>
                </div>
              </div>

              {/* Crest card */}
              <div>
                <div style={{ background: "#F8F4EC", border: "1.5px solid rgba(184,150,46,0.4)", padding: "48px 40px", textAlign: "center", position: "relative", boxShadow: "0 24px 64px rgba(26,47,82,0.1), inset 0 0 0 6px rgba(184,150,46,0.08)" }}>
                  {/* Corner ornaments */}
                  {["topLeft","topRight","bottomLeft","bottomRight"].map((pos) => (
                    <div key={pos} style={{
                      position: "absolute",
                      width: 20, height: 20,
                      borderColor: "#B8962E",
                      borderStyle: "solid",
                      borderWidth: pos.includes("top") ? "2px 0 0 2px" : "0 2px 2px 0",
                      ...(pos.includes("top") ? { top: 10 } : { bottom: 10 }),
                      ...(pos.includes("Left") ? { left: 10 } : { right: 10 }),
                    }} />
                  ))}

                  <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 12, letterSpacing: "0.28em", textTransform: "uppercase", color: "#B8962E", marginBottom: 4 }}>Les Petites</div>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 52, color: "#1A2F52", fontStyle: "italic", lineHeight: 1, marginBottom: 2 }}>Clés</div>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 18, color: "#B8962E", fontStyle: "italic", marginBottom: 4 }}>— de —</div>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 36, color: "#1A2F52", fontStyle: "italic", lineHeight: 1 }}>Stéphanie</div>

                  <div style={{ margin: "20px auto", width: 80, height: 1, background: "linear-gradient(to right, transparent, #B8962E, transparent)" }} />
                  <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 13, letterSpacing: "0.32em", textTransform: "uppercase", color: "#B8962E", marginBottom: 20 }}>Conciergerie</div>

                  {/* Diamond ornament */}
                  <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 20 }}>
                    {[0,1,2].map(i => (
                      <div key={i} style={{ width: 7, height: 7, background: "none", border: "1.5px solid #B8962E", transform: "rotate(45deg)", opacity: i===1?1:0.5 }} />
                    ))}
                  </div>

                  <p style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#4A5568" }}>
                    • Un service sur mesure, une tranquillité assurée •
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STAT BAND */}
        <div style={{ background: "#1A2F52", borderTop: "2px solid rgba(184,150,46,0.5)", borderBottom: "2px solid rgba(184,150,46,0.5)", padding: "32px 40px" }}>
          <div className="stat-band" style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            {[
              { v: "4", label: "Services inclus" },
              { v: "7j/7", label: "Disponibilité" },
              { v: "100%", label: "Satisfaction" },
              { v: "48h", label: "Réponse garantie" },
            ].map((s, i, arr) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: i < arr.length - 1 ? 0 : 0 }}>
                <div style={{ textAlign: "center", padding: "0 28px" }}>
                  <div style={{ fontFamily: "Georgia, serif", fontSize: 34, color: "#C9A84C", lineHeight: 1 }}>{s.v}</div>
                  <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginTop: 6 }}>{s.label}</div>
                </div>
                {i < arr.length - 1 && <div style={{ width: 1, height: 40, background: "rgba(184,150,46,0.3)" }} />}
              </div>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <section id="services" style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="eyebrow">Prestations</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 40, color: "#1A2F52", marginTop: 12, lineHeight: 1.2 }}>Une conciergerie pensée pour vous</h2>
            <div className="ornament" style={{ marginTop: 16 }}>
              <div style={{ display: "flex", gap: 6 }}>
                {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, border: "1.5px solid #B8962E", transform: "rotate(45deg)", opacity: i===1?1:0.5 }} />)}
              </div>
            </div>
          </div>

          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {services.map((s) => (
              <div key={s.title} className="service-card">
                <div style={{ color: "#B8962E", marginBottom: 20 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "Georgia, serif", fontSize: 20, color: "#1A2F52", lineHeight: 1.25 }}>{s.title}</h3>
                <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 11, color: "#B8962E", letterSpacing: "0.06em", marginTop: 6, marginBottom: 14, fontStyle: "italic" }}>{s.sub}</div>
                <div style={{ width: 32, height: 1, background: "#B8962E", marginBottom: 16 }} />
                <p className="sans" style={{ fontSize: 14, lineHeight: 1.75, color: "#64748B" }}>{s.text}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <a href="#contact" className="btn-gold">Demander un devis gratuit</a>
          </div>
        </section>

        {/* À PROPOS */}
        <section id="apropos" style={{ background: "#1A2F52", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, #B8962E 20%, #B8962E 80%, transparent)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, #B8962E 20%, #B8962E 80%, transparent)" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 80% 50%, rgba(184,150,46,0.08) 0%, transparent 60%)" }} />

          <div className="about-grid" style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center", position: "relative", zIndex: 1 }}>
            <div>
              <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "#B8962E" }}>À propos</div>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: 40, color: "white", marginTop: 14, lineHeight: 1.2 }}>Une présence discrète,<br /><em style={{ color: "#C9A84C" }}>une exigence constante.</em></h2>
              <p style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 15, lineHeight: 1.85, color: "rgba(255,255,255,0.65)", marginTop: 22 }}>
                Stéphanie accompagne les propriétaires avec sérieux, sens du détail et élégance. L'objectif : simplifier votre quotidien tout en valorisant l'expérience de vos hôtes.
              </p>
              <p style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 15, lineHeight: 1.85, color: "rgba(255,255,255,0.65)", marginTop: 14 }}>
                Chaque logement est traité comme s'il était le sien : avec soin, rigueur et une attention sincère aux détails qui font la différence.
              </p>

              <div style={{ marginTop: 36 }}>
                {[
                  "Un accueil chaleureux et professionnel",
                  "Une expérience premium pour vos voyageurs",
                  "Une gestion rigoureuse et sereine",
                  "Une interlocutrice unique et réactive",
                ].map((item) => (
                  <div key={item} className="check-row">
                    <div style={{ color: "#B8962E", fontSize: 18, marginTop: 1 }}>◆</div>
                    <span style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.8)", lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote block */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ border: "1.5px solid rgba(184,150,46,0.4)", padding: 40, position: "relative" }}>
                {/* corners */}
                {["tl","tr","bl","br"].map(pos => (
                  <div key={pos} style={{
                    position:"absolute", width:16, height:16,
                    borderColor: "#B8962E", borderStyle:"solid",
                    borderWidth: pos.startsWith("t") ? "2px 0 0 2px" : "0 2px 2px 0",
                    ...(pos.startsWith("t") ? {top:8} : {bottom:8}),
                    ...(pos.endsWith("l") ? {left:8} : {right:8}),
                  }}/>
                ))}
                <div style={{ fontFamily: "Georgia, serif", fontSize: 56, color: "#B8962E", lineHeight: 0.8, marginBottom: 16 }}>"</div>
                <p style={{ fontFamily: "Georgia, serif", fontSize: 18, lineHeight: 1.7, color: "rgba(255,255,255,0.9)", fontStyle: "italic" }}>
                  Je m'engage personnellement auprès de chaque propriétaire. Votre bien est entre de bonnes mains — traité avec le même soin que si c'était le mien.
                </p>
                <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#B8962E", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia, serif", fontSize: 18, color: "white", fontStyle: "italic" }}>S</div>
                  <div>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 16, color: "white", fontStyle: "italic" }}>Stéphanie</div>
                    <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)", marginTop: 2 }}>Fondatrice</div>
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[{ v: "Réactivité", l: "Engagement" }, { v: "Excellence", l: "Valeur" }].map(item => (
                  <div key={item.v} style={{ border: "1px solid rgba(184,150,46,0.3)", padding: "20px 22px" }}>
                    <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#B8962E" }}>{item.l}</div>
                    <div style={{ fontFamily: "Georgia, serif", fontSize: 20, color: "white", marginTop: 8 }}>{item.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TÉMOIGNAGES */}
        <section id="avis" style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div className="eyebrow">Témoignages</div>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: 40, color: "#1A2F52", marginTop: 12, lineHeight: 1.2 }}>Ce que disent nos propriétaires</h2>
            <div className="ornament" style={{ marginTop: 16 }}>
              <div style={{ display: "flex", gap: 6 }}>
                {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, border: "1.5px solid #B8962E", transform: "rotate(45deg)", opacity: i===1?1:0.5 }} />)}
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.name} className="testimonial-card" style={{ position: "relative" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, #B8962E, transparent)" }} />
                <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
                  {[...Array(5)].map((_, i) => <span key={i} style={{ color: "#B8962E", fontSize: 16 }}>★</span>)}
                </div>
                <p style={{ fontFamily: "Georgia, serif", fontSize: 16, lineHeight: 1.75, color: "#1A2F52", fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 24 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#F0EBE0", border: "1px solid rgba(184,150,46,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia, serif", fontSize: 14, color: "#B8962E", fontStyle: "italic" }}>{t.name[0]}</div>
                  <span style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 13, color: "#64748B" }}>{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ background: "#1A2F52", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, #B8962E 20%, #B8962E 80%, transparent)" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 60%, rgba(184,150,46,0.07) 0%, transparent 55%)" }} />

          <div className="contact-grid" style={{ maxWidth: 1200, margin: "0 auto", padding: "88px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "start", position: "relative", zIndex: 1 }}>
            <div>
              <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "#B8962E" }}>Contact</div>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: 40, color: "white", marginTop: 14, lineHeight: 1.2 }}>Parlons de <em style={{ color: "#C9A84C" }}>votre bien.</em></h2>
              <p style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 15, lineHeight: 1.85, color: "rgba(255,255,255,0.6)", marginTop: 20, maxWidth: 400 }}>
                Chaque logement est unique. Partagez-moi votre projet et je vous proposerai une formule adaptée à vos besoins et à vos voyageurs.
              </p>

              <div style={{ marginTop: 44, display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  { icon: "📞", label: "Téléphone", value: "06 27 01 06 10" },
                  { icon: "✉️", label: "Email", value: "contact@conciergeriebysg.com" },
                  { icon: "🕐", label: "Disponibilité", value: "7j/7 — 8h à 20h" },
                ].map((c) => (
                  <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <div style={{ width: 48, height: 48, border: "1px solid rgba(184,150,46,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
                    <div>
                      <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#B8962E" }}>{c.label}</div>
                      <div style={{ fontFamily: "Georgia, serif", fontSize: 16, color: "white", marginTop: 3 }}>{c.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div style={{ border: "1.5px solid rgba(184,150,46,0.3)", padding: 44, position: "relative" }}>
              {["tl","tr","bl","br"].map(pos => (
                <div key={pos} style={{
                  position:"absolute", width:18, height:18,
                  borderColor: "#B8962E", borderStyle:"solid",
                  borderWidth: pos.startsWith("t") ? "2px 0 0 2px" : "0 2px 2px 0",
                  ...(pos.startsWith("t") ? {top:10} : {bottom:10}),
                  ...(pos.endsWith("l") ? {left:10} : {right:10}),
                }}/>
              ))}
              <div style={{ fontFamily: "Georgia, serif", fontSize: 22, color: "white", marginBottom: 28 }}>Demande de devis</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[
                  { label: "Votre nom", type: "text", placeholder: "Marie Dupont" },
                  { label: "Votre email", type: "email", placeholder: "marie@email.fr" },
                  { label: "Téléphone", type: "tel", placeholder: "06 00 00 00 00" },
                  { label: "Votre bien", type: "text", placeholder: "Appartement, maison, villa..." },
                ].map((f) => (
                  <div key={f.label}>
                    <label style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#B8962E", display: "block", marginBottom: 8 }}>{f.label}</label>
                    <input className="form-input" type={f.type} placeholder={f.placeholder} style={{ color: "white" }} />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#B8962E", display: "block", marginBottom: 8 }}>Message</label>
                  <textarea className="form-input" rows={3} placeholder="Décrivez votre besoin..." style={{ resize: "none", color: "white" }} />
                </div>
                <button className="btn-gold" style={{ width: "100%", marginTop: 8, textAlign: "center" }}>Envoyer ma demande</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ background: "#111D2E", borderTop: "2px solid rgba(184,150,46,0.3)", padding: "36px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div>
            <div style={{ fontFamily: "Georgia, serif", fontSize: 16, color: "white", fontStyle: "italic" }}>Les Petites Clés de Stéphanie</div>
            <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase", color: "#B8962E", marginTop: 4 }}>Conciergerie privée</div>
          </div>
          <div style={{ display: "flex", gap: 32 }}>
            {["Services","À propos","Avis","Contact"].map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(" ","")}`} style={{ color: "rgba(255,255,255,0.4)", textDecoration: "none", fontSize: 12, fontFamily: "Helvetica Neue, Arial, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color="#B8962E"}
                onMouseLeave={e => e.target.style.color="rgba(255,255,255,0.4)"}
              >{l}</a>
            ))}
          </div>
          <div style={{ fontFamily: "Helvetica Neue, Arial, sans-serif", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>
            © 2026 Les Petites Clés de Stéphanie
          </div>
        </div>
      </footer>
    </div>
  );
}
