(() => {
  'use strict';

  // An explicit choice wins on later visits. Otherwise only the primary
  // browser preference is used; secondary Spanish does not override it.
  const resolveLocale = (language) => /^es(?:-|$)/i.test(String(language || '').trim()) ? 'es' : 'en';
  const storageKey = 'mirror-mirror.locale';
  let savedLocale;
  try { savedLocale = window.localStorage.getItem(storageKey); } catch { /* Storage can be unavailable. */ }
  let locale = ['en', 'es'].includes(savedLocale) ? savedLocale : resolveLocale(navigator.languages?.[0] || navigator.language);
  const messages = {
  "en": {
    "lang.group": "Language",
    "lang.en": "English",
    "lang.es": "Español",
    "page.title": "Mirror Mirror — Own the Store Nobody Walks Past | 30\" Interactive Try-On Tablet",
    "page.description": "Built for clothing store owners and 5–20+ store chains. Stop mall traffic, unlock your 5,000-item catalog, and cut fitting-room friction in 5 seconds on a 30-inch interactive tablet.",
    "page.socialDescription": "In an 80-store mall, experience wins attention. Let shoppers see your outfits on themselves in 5 seconds—zero undressing, zero buying pressure—on a 30-inch interactive tablet.",
    "nav.skip": "Skip to main page",
    "nav.home": "Mirror Mirror home",
    "nav.main": "Main menu",
    "nav.mobile": "Menu",
    "nav.open": "Open menu",
    "nav.live": "30\" live tablet",
    "nav.photo": "Photo try-on",
    "nav.brand": "Pilot & scale",
    "nav.mobileLive": "30\" live tablet <span>01</span>",
    "nav.mobilePhoto": "Photo try-on <span>02</span>",
    "nav.mobileBrand": "Pilot & scale <span>03</span>",
    "action.demo": "See 5 of your pieces live <span aria-hidden=\"true\">↗</span>",
    "brand.promise": "Your collection. The store experience shoppers talk about.",
    "hero.eyebrow": "FOR CLOTHING STORE OWNERS · 1 TO 20+ LOCATIONS · 30\" INTERACTIVE TABLET",
    "hero.title": "Own the store<br><em>nobody walks past.</em>",
    "hero.description": "In an 80-store mall, great clothes aren’t enough—experience wins attention. Our 30-inch interactive tablet lets shoppers try on your catalog in 5 seconds without undressing: sparking social buzz, unlocking your 5,000 items, and turning walk-bys into confident buyers.",
    "hero.versions": "Two ways shoppers connect with your collection",
    "live.eyebrow": "01 / 30-INCH INTERACTIVE TABLET · IN-STORE",
    "photo.eyebrow": "02 / PHOTO TRY-ON · IN-STORE & ONLINE",
    "hero.liveTitle": "Live on a 30\" tablet, as they move.",
    "hero.liveDescription": "Shoppers tap once and see your outfits move with them in real time.",
    "hero.liveLink": "See live try-on <span aria-hidden=\"true\">↗</span>",
    "hero.photoTitle": "One quick photo. Instant conviction.",
    "hero.photoDescription": "A studio-clean look in your garments—ready to compare or share.",
    "hero.photoLink": "See photo try-on <span aria-hidden=\"true\">↗</span>",
    "hero.watch": "Watch the 49-sec real demo <span aria-hidden=\"true\">↗</span>",
    "hero.note": "30-inch interactive touchscreen tablet with camera · 5-second live & photo try-on · Built for 1 to 20+ stores.",
    "demo.region": "Real video of live try-on",
    "demo.eyebrow": "LIVE TRY-ON · REAL UNEDITED VIDEO",
    "demo.length": "49-second real session",
    "demo.video": "Real Mirror Mirror video showing three outfits changing in seconds",
    "demo.unsupported": "This browser cannot play the video.",
    "demo.open": "Open the video.",
    "demo.openLink": "Open the video ↗",
    "demo.playAria": "Play the real demo",
    "demo.play": "Play live demo",
    "demo.loading": "Loading the video…",
    "demo.error": "The video could not play.",
    "demo.initialStatus": "Press play to watch 5-second outfit changes in real time.",
    "demo.audioAria": "Turn sound on",
    "demo.audio": "Sound off",
    "demo.description": "The main display shows the shopper dressed by AI in real time. The small inset circle shows the raw camera view. Tap any look below to jump directly.",
    "demo.chapters": "Choose an outfit in the video",
    "demo.denim": "<small>01</small> Denim look",
    "demo.burgundy": "<small>02</small> Burgundy",
    "demo.pinstripe": "<small>03</small> Pinstripe",
    "live.title": "Unlock 5,000 pieces.<br><em>Without undressing.</em>",
    "live.description": "Placed on your sales floor, the 30-inch interactive tablet with camera becomes an instant traffic magnet. Shoppers explore 10+ outfits in seconds with zero buying pressure—then step into your fitting rooms already excited about the pieces they love.",
    "workflow.choose": "Shopper taps a look on the 30\" tablet",
    "live.step1": "Curate the hero outfits and new arrivals you want shoppers to discover.",
    "live.step2Title": "They step in front of the 30\" tablet",
    "live.step2": "The built-in camera captures their full body and dresses them live on the 30-inch display.",
    "live.step3Title": "They style, share, and head to buy",
    "live.step3": "They switch outfits in 5 seconds, film the moment for social media, and bring favorites straight to the fitting room or register.",
    "live.result": "<strong>For your floor:</strong> longer visits, viral social content, and high-intent shoppers entering your fitting rooms.",
    "live.contact": "Test the 30\" live tablet with your pieces <span aria-hidden=\"true\">↗</span>",
    "scene.region": "Illustrative in-store scene made with AI",
    "scene.video": "Illustrative AI store scene: a shopper turns in front of the 30-inch tablet display as the outfit moves with her.",
    "scene.unsupported": "This browser cannot play the example.",
    "scene.poster": "A shopper stands in front of the 30-inch interactive tablet showing her dressed in a burgundy look.",
    "scene.replayAria": "Replay the in-store scene",
    "scene.pauseAria": "Pause the scene",
    "scene.pause": "Pause",
    "scene.caption": "Illustrative floor scene. Watch the unedited product recording above.",
    "scene.watch": "Watch the real recording <span aria-hidden=\"true\">↗</span>",
    "photo.title": "A shareable look<br><em>that pulls traffic in.</em>",
    "photo.description": "Shoppers snap a photo on your 30-inch in-store tablet—or upload one on your website—to see themselves in any piece from your catalog, decide without pressure, and share the look with friends.",
    "photo.step1Title": "Snap on the 30\" tablet or upload online",
    "photo.step1": "One quick full-body photo in store or from home.",
    "photo.step2": "They tap any garment from your connected catalog.",
    "photo.step3Title": "Instant studio-clean preview",
    "photo.step3": "In seconds, they see themselves wearing your piece—ready to compare another outfit, try it on in person, or buy.",
    "photo.result": "<strong>For your brand:</strong> friction-free outfit discovery in store and on your e-commerce storefront.",
    "photo.contact": "Add photo try-on to your stores & site <span aria-hidden=\"true\">↗</span>",
    "photo.exampleAlt": "AI-generated try-on example: a shopper wearing a dark red jacket from the store catalog.",
    "photo.exampleLabel": "Share-ready still look in your garment",
    "photo.caption": "Illustrative AI try-on example.",
    "setup.eyebrow": "BUILT FOR 1 FLAGSHIP TO 20+ DOORS",
    "setup.title": "Lead the mall.<br><em>From 1 flagship to 20+ stores.</em>",
    "setup.description": "Smart store owners test with their own best sellers first. Connect your catalog once, prove the lift on your floor, and scale across every location.",
    "setup.contact": "See 5 of your pieces live <span aria-hidden=\"true\">↗</span>",
    "setup.collectionTitle": "One catalog setup",
    "setup.collection": "Connect your brand catalog once and deploy across 1, 5, or 20+ store doors.",
    "setup.storeTitle": "Turnkey 30\" tablet",
    "setup.store": "Plug-and-play 30-inch interactive touchscreen tablet with camera, calibrated for your sales floor.",
    "setup.websiteTitle": "Your online store",
    "setup.website": "Extend the exact same connected catalog to shoppers browsing your e-commerce site.",
    "setup.nextTitle": "Your 15-minute demo",
    "setup.next": "Send 5 garment photos and watch your own best sellers come alive in 5 seconds.",
    "faq.eyebrow": "STORE OWNER FAQ",
    "faq.title": "Straight answers.",
    "faq.q1": "What’s the difference between live try-on and photo try-on?<span aria-hidden=\"true\">+</span>",
    "faq.a1": "Live try-on dresses the shopper in real time on the 30-inch interactive tablet as they move and turn. Photo try-on takes a quick snapshot—on the 30-inch tablet in store or uploaded on your website—and generates a studio-clean still image in your garment. Leading brands often run both from the same catalog.",
    "faq.q2": "Does the camera stay on during photo try-on?<span aria-hidden=\"true\">+</span>",
    "faq.a2": "No. Once the shopper snaps or uploads a photo, AI generates the styled still image—no continuous camera feed needed.",
    "faq.q3": "What hardware goes on my floor—is it a mirror or a tablet?<span aria-hidden=\"true\">+</span>",
    "faq.a3": "It runs on a sleek 30-inch interactive touchscreen tablet with an integrated camera, built specifically for retail floors. Shoppers see their full-body reflection dressed in your garments in 5 seconds with a single tap—compact enough to place near your entrance, hero racks, or fitting-room lounge without remodeling your store. Online photo try-on needs no hardware at all.",
    "faq.q4": "How does our catalog work if we stock 5,000 items or run 20 stores?<span aria-hidden=\"true\">+</span>",
    "faq.a4": "We start by testing 5 of your best sellers so you see your own garments in action first. Once your brand catalog is connected, it powers 1 flagship or 20+ store locations simultaneously—so every new store launches without redoing catalog setup.",
    "faq.q5": "Can we also bring photo try-on to our e-commerce website?<span aria-hidden=\"true\">+</span>",
    "faq.a5": "Yes. We review your online storefront with your team so e-commerce shoppers can upload a photo from home, preview outfits without hesitation, and buy with higher confidence.",
    "faq.q6": "We already have up to 20 fitting rooms—does this replace trying clothes on?<span aria-hidden=\"true\">+</span>",
    "faq.a6": "No—it makes every fitting room far more profitable. Even stores with 20 stalls bottleneck on weekends when shoppers undress just to rule outfits out, or walk away after trying only 2 of your 5,000 items. With the 30-inch tablet, shoppers preview 10+ looks in seconds with zero pressure, then enter your fitting rooms excited to check fabric, fit, and buy.",
    "contact.eyebrow": "YOUR STORES · YOUR CATALOG · YOUR COMPETITIVE EDGE",
    "contact.title": "Make your store<br><em>the one they talk about.</em>",
    "contact.description": "Send 5 catalog photos from your collection for a private 15-minute live demo. See how our 30-inch interactive tablet stops mall traffic, unlocks your catalog, and scales across 1 to 20+ locations.",
    "footer.top": "Back to top <span aria-hidden=\"true\">↑</span>",
    "footer.disclaimer": "AI previews inspire outfit discovery and styling conviction; shoppers still verify final size, fabric feel, and tailoring in store.",
    "photo.story.original": "Shopper photo on 30\" tablet",
    "photo.story.generated": "Styled look on 30\" tablet",
    "photo.story.captured": "Photo captured",
    "photo.story.garment": "Burgundy jacket",
    "photo.story.selected": "Selected",
    "photo.story.steps": "5-second photo try-on steps",
    "photo.story.stepPhoto": "Snap photo",
    "photo.story.stepGarment": "Tap garment",
    "photo.story.stepResult": "See the look",
    "photo.story.disclaimer": "Illustrative in-store customer flow on the 30-inch tablet. Generates a share-ready still preview in seconds.",
    "gap.nav.problem": "Your floor",
    "gap.nav.proof": "See it live",
    "gap.nav.brand": "Pilot & scale",
    "gap.nav.talk": "Book live demo <span aria-hidden=\"true\">↗</span>",
    "gap.hero.action": "Book 15-min live demo <span aria-hidden=\"true\">↗</span>",
    "gap.hero.scene": "A shopper stands in front of the 30-inch interactive tablet without undressing while the screen shows her wearing a jacket from the store catalog.",
    "gap.hero.tag": "5 seconds. Zero undressing. Zero pressure.",
    "gap.hero.caption": "Illustrative floor setup · 30\" interactive tablet",
    "gap.hero.video": "Watch 49-sec real demo <span aria-hidden=\"true\">↗</span>",
    "gap.hero.customer": "Your shopper (no undressing)",
    "gap.hero.screen": "30\" tablet showing your outfit live",
    "gap.ways.eyebrow": "ONE 30\" TABLET ON YOUR FLOOR · PLUS YOUR WEBSITE",
    "gap.ways.title": "Five seconds to fall<br>in love with the look.",
    "gap.ways.description": "Give walk-by traffic an unforgettable reason to step inside, explore 10+ pieces without undressing, film the moment for social media, and walk into your fitting room ready to buy.",
    "gap.ways.live": "Live on the 30\" tablet.",
    "gap.ways.liveDesc": "Shoppers stand facing the 30-inch tablet camera and watch your garments move with them in real time—zero undressing.",
    "gap.ways.photo": "Instant photo try-on.",
    "gap.ways.photoDesc": "One quick snapshot on the 30-inch tablet—or uploaded on your website—creates a studio-clean look in seconds.",
    "gap.ways.liveLink": "Explore 30\" live tablet <span aria-hidden=\"true\">↗</span>",
    "gap.ways.photoLink": "Explore photo try-on <span aria-hidden=\"true\">↗</span>",
    "gap.proof.eyebrow": "REAL PRODUCT FOOTAGE · UNEDITED",
    "gap.proof.title": "Watch curiosity turn<br>into buying conviction.",
    "gap.proof.description": "Watch an unedited live session. The main display shows the shopper dressed by AI in real time; the small inset circle shows the live camera feed.",
    "gap.proof.note": "Want to see this exact speed with your own best sellers? Send us 5 catalog photos and watch your collection come alive in a 15-minute session.",
    "gap.proof.action": "Watch 49-second live demo <span aria-hidden=\"true\">↗</span>",
    "gap.live.step1": "Tap any outfit on the 30\" tablet",
    "gap.live.step2": "See it move live—no undressing",
    "gap.live.step3": "Share, shortlist, and head to buy",
    "gap.live.note": "30-inch interactive touchscreen tablet + full-body camera. Shoppers try 10+ looks in the time one fitting-room change takes.",
    "gap.photo.step1": "Shopper’s photo",
    "gap.photo.step2": "Your catalog piece",
    "gap.photo.step3": "Instant styled look",
    "gap.photo.note": "Runs right on the 30-inch tablet on your sales floor—and extends the same experience to shoppers on your website.",
    "gap.photo.context": "IN-STORE EXPERIENCE · 30\" TABLET FLOW",
    "gap.setup.eyebrow": "PROVE IT ON YOUR FLOOR · SCALE ACROSS EVERY DOOR",
    "gap.setup.title": "Lead the mall.<br><em>From 1 flagship to 20+ stores.</em>",
    "gap.setup.intro": "Smart retail owners test before scaling. See your own hero garments live in 15 minutes, launch a turnkey 30-inch tablet pilot on your floor, and expand chain-wide with one connected catalog.",
    "gap.setup.collection": "Start with 5 of your best sellers.",
    "gap.setup.collectionDesc": "Share standard catalog photos of 5 hero pieces from your brand. Watch them come alive in 5-second try-ons with your team before putting a single unit on the floor.",
    "gap.setup.collectionCaption": "Illustrative multi-look brand collection",
    "gap.setup.nowLabel": "01 / 15-MIN EXECUTIVE DEMO",
    "gap.setup.nowTitle": "See your own garments live",
    "gap.setup.nowDesc": "Send 5 catalog photos from your collection. Test 5-second outfit switches live and map the exact placement for your stores.",
    "gap.setup.goalLabel": "02 / TURNKEY 30\" TABLET PILOT",
    "gap.setup.goalTitle": "Activate your sales floor",
    "gap.setup.goalDesc": "Place the plug-and-play 30-inch touchscreen tablet with camera in your flagship or top mall store, complete with your connected catalog and staff styling playbook.",
    "gap.setup.testLabel": "03 / SCALE 1 TO 20+ DOORS",
    "gap.setup.testTitle": "Roll out across your chain",
    "gap.setup.testDesc": "Track active shoppers, top-desired SKUs, dwell time, and fitting-room speed—then deploy your already-connected catalog across 5, 10, or 20+ locations.",
    "gap.setup.scope": "Empower your sales associates to build multi-item outfits, turn everyday try-ons into organic social media reach, and own the highest-energy floor in the mall.",
    "gap.setup.future": "One catalog.<br>Every store door.",
    "gap.setup.futureDesc": "Connect your brand catalog once for 1 to 20+ physical stores—plus optional photo try-on on your e-commerce website.",
    "gap.faq.salesQ": "How does this help my store win traffic in an 80-store mall?<span aria-hidden=\"true\">+</span>",
    "gap.faq.salesA": "In 2026’s attention economy—just like experiential restaurants taking over social media—shoppers walk into stores that offer something interactive and worth sharing. The 30-inch tablet stops walk-by traffic in 5 seconds, doubles time spent exploring your catalog, sparks organic social posts, and sends confident buyers into your fitting rooms.",
    "gap.contact.small": "15-minute private demo with 5 of your own pieces · Built for 1 to 20+ stores.",
    "gap.live.stepsLabel": "5-SECOND FLOOR FLOW",
    "gap.example": "30\" tablet in store",
    "hero.metric1.label": "Live try-on · zero undressing",
    "hero.metric2.label": "Looks explored per visit",
    "hero.metric3.label": "Stores on 1 catalog",
    "hero.chip": "30\" touchscreen tablet · shoppers film & share",
    "ticker.1": "30\" Interactive Touchscreen Tablet",
    "ticker.2": "5-Second Try-On · Zero Undressing",
    "ticker.3": "Stand Out Among 80 Mall Stores",
    "ticker.4": "Unlock All 5,000+ Catalog Items",
    "ticker.5": "Keep 20 Fitting Rooms Flowing",
    "ticker.6": "Organic Social Media Buzz",
    "ticker.7": "Scale From 1 Flagship to 20+ Doors",
    "live.reel.hud.0": "01 · Tap any look on the 30\" touchscreen tablet",
    "live.reel.hud.1": "02 · Moves live in 5s—big smiles, zero undressing",
    "live.reel.hud.2": "03 · Film for social media & head straight to buy",
    "setup.ownerPill": "1 connected catalog · 1 to 20+ thriving stores",
    "contact.calendarLink": "Reserve your slot on Google Calendar <span aria-hidden=\"true\">↗</span>"
  },
  "es": {
    "lang.group": "Idioma",
    "lang.en": "English",
    "lang.es": "Español",
    "page.title": "Mirror Mirror — Sé la Tienda que Nadie Pasa de Largo | Tablet Interactiva de 30\"",
    "page.description": "Creado para dueños de tiendas de ropa y cadenas de 5 a 20+ locales. Atrae tráfico en el centro comercial, activa tus 5.000 prendas y elimina la fricción del probador en 5 segundos con una tablet interactiva de 30 pulgadas.",
    "page.socialDescription": "En un centro comercial con 80 tiendas, la experiencia gana la atención. Permite que tus clientes se vean con tu ropa en 5 segundos —sin desvestirse y sin presión— en una tablet interactiva de 30 pulgadas.",
    "nav.skip": "Ir al contenido",
    "nav.home": "Mirror Mirror, inicio",
    "nav.main": "Menú principal",
    "nav.mobile": "Menú",
    "nav.open": "Abrir menú",
    "nav.live": "Tablet 30\" en vivo",
    "nav.photo": "Prueba por foto",
    "nav.brand": "Piloto y escala",
    "nav.mobileLive": "Tablet 30\" en vivo <span>01</span>",
    "nav.mobilePhoto": "Prueba por foto <span>02</span>",
    "nav.mobileBrand": "Piloto y escala <span>03</span>",
    "action.demo": "Ver 5 de tus prendas en vivo <span aria-hidden=\"true\">↗</span>",
    "brand.promise": "Tu colección. La experiencia en tienda de la que todos hablan.",
    "hero.eyebrow": "PARA DUEÑOS DE TIENDAS DE ROPA · 1 A 20+ LOCALES · TABLET INTERACTIVA DE 30\"",
    "hero.title": "Sé la tienda que<br><em>nadie pasa de largo.</em>",
    "hero.description": "En un centro comercial con 80 tiendas de ropa, tener buenas prendas ya no basta: gana quien ofrece la mejor experiencia. Nuestra tablet interactiva de 30 pulgadas permite probarse tu catálogo en 5 segundos sin desvestirse: genera contenido viral en redes, activa tus 5.000 prendas y convierte visitas en compradores seguros.",
    "hero.versions": "Dos formas de conectar a tus clientes con tu colección",
    "live.eyebrow": "01 / TABLET INTERACTIVA DE 30 PULGADAS · EN TIENDA",
    "photo.eyebrow": "02 / PRUEBA POR FOTO · EN TIENDA Y EN TU WEB",
    "hero.liveTitle": "En vivo en tablet de 30\", al moverse.",
    "hero.liveDescription": "Un toque en pantalla y tus prendas se mueven con el cliente en tiempo real.",
    "hero.liveLink": "Ver espejo en vivo <span aria-hidden=\"true\">↗</span>",
    "hero.photoTitle": "Una foto rápida. Decisión sin presión.",
    "hero.photoDescription": "Un look impecable con tu prenda, listo para comparar o compartir.",
    "hero.photoLink": "Ver prueba por foto <span aria-hidden=\"true\">↗</span>",
    "hero.watch": "Ver demo real de 49 s <span aria-hidden=\"true\">↗</span>",
    "hero.note": "Tablet táctil interactiva de 30 pulgadas con cámara · Prueba en vivo y por foto en 5 segundos · Para 1 a 20+ tiendas.",
    "demo.region": "Video real de la prueba en vivo",
    "demo.eyebrow": "EN VIVO · VIDEO REAL SIN EDICIÓN",
    "demo.length": "Sesión real de 49 s",
    "demo.video": "Video real de Mirror Mirror mostrando tres cambios de look en segundos",
    "demo.unsupported": "Este navegador no puede mostrar el video.",
    "demo.open": "Abrir el video.",
    "demo.openLink": "Abrir el video ↗",
    "demo.playAria": "Reproducir la demo real",
    "demo.play": "Ver demo en vivo",
    "demo.loading": "Cargando el video…",
    "demo.error": "No se pudo mostrar el video.",
    "demo.initialStatus": "Pulsa reproducir para ver cambios de prenda en 5 segundos en tiempo real.",
    "demo.audioAria": "Activar sonido",
    "demo.audio": "Sonido desactivado",
    "demo.description": "La vista principal muestra al cliente vestido por IA en tiempo real. El círculo pequeño muestra la cámara real sin filtro. Toca cualquier look abajo para saltar a ese momento.",
    "demo.chapters": "Elige un look del video",
    "demo.denim": "<small>01</small> Denim azul",
    "demo.burgundy": "<small>02</small> Vinotinto",
    "demo.pinstripe": "<small>03</small> Rayas",
    "live.title": "Activa 5.000 prendas.<br><em>Sin pasar a cambiarse.</em>",
    "live.description": "Ubicada en tu piso de venta, la tablet interactiva de 30 pulgadas con cámara se convierte en un imán de tráfico. Tus clientes prueban más de 10 looks en segundos sin presión de compra y entran a tus probadores enamorados de las prendas que sí quieren llevarse.",
    "workflow.choose": "El cliente toca un look en la tablet de 30\"",
    "live.step1": "Destaca tus prendas estrella, conjuntos completos y lanzamientos de temporada.",
    "live.step2Title": "Se para frente a la tablet de 30\"",
    "live.step2": "La cámara integrada capta su cuerpo completo y lo viste en vivo en la pantalla de 30 pulgadas.",
    "live.step3Title": "Compara, comparte en redes y compra",
    "live.step3": "Cambia de prenda en 5 segundos, graba el momento para redes sociales y pasa al probador o a caja con sus favoritas claras.",
    "live.result": "<strong>Para tu piso de venta:</strong> visitas más largas, alcance viral orgánico y probadores enfocados en cerrar ventas.",
    "live.contact": "Probar la tablet de 30\" con tus prendas <span aria-hidden=\"true\">↗</span>",
    "scene.region": "Escena ilustrativa en tienda hecha con IA",
    "scene.video": "Escena ilustrativa con IA: una cliente gira frente a la tablet de 30 pulgadas mientras la prenda se mueve con ella.",
    "scene.unsupported": "Este navegador no puede mostrar el ejemplo.",
    "scene.poster": "Una cliente frente a la tablet interactiva de 30 pulgadas viéndose con un vestido vinotinto.",
    "scene.replayAria": "Repetir escena en tienda",
    "scene.pauseAria": "Pausar escena",
    "scene.pause": "Pausar",
    "scene.caption": "Escena ilustrativa en piso de venta. Mira arriba la grabación real sin edición.",
    "scene.watch": "Ver grabación real <span aria-hidden=\"true\">↗</span>",
    "photo.title": "Un look para compartir<br><em>que atrae nuevo tráfico.</em>",
    "photo.description": "Tus clientes se toman una foto rápida en la tablet de 30 pulgadas en tienda —o suben una en tu sitio web— para verse con cualquier prenda de tu catálogo, elegir sin presión y compartir el resultado.",
    "photo.step1Title": "Foto en la tablet de 30\" o desde tu web",
    "photo.step1": "Una foto rápida de cuerpo completo en tienda o desde casa.",
    "photo.step2": "Eligen cualquier prenda de tu catálogo conectado.",
    "photo.step3Title": "Vista previa impecable en segundos",
    "photo.step3": "Al instante se ven con tu prenda puesta: listos para comparar otra opción, probarla en físico o comprar.",
    "photo.result": "<strong>Para tu marca:</strong> descubrimiento de prendas sin fricción tanto en piso de venta como en tu e-commerce.",
    "photo.contact": "Activar prueba por foto en tiendas y web <span aria-hidden=\"true\">↗</span>",
    "photo.exampleAlt": "Ejemplo con IA: una cliente luciendo una chaqueta vinotinto del catálogo de la tienda.",
    "photo.exampleLabel": "Imagen lista para comparar y compartir",
    "photo.caption": "Ejemplo ilustrativo de prueba con IA.",
    "setup.eyebrow": "CREADO PARA 1 BOUTIQUE INSIGNIA O 20+ TIENDAS",
    "setup.title": "Lidera el centro comercial.<br><em>De 1 tienda insignia a 20+ locales.</em>",
    "setup.description": "Los dueños de retail inteligentes validan primero con sus prendas más vendidas. Conecta tu catálogo una vez, comprueba el impacto en piso y escala a toda tu cadena.",
    "setup.contact": "Ver 5 de tus prendas en vivo <span aria-hidden=\"true\">↗</span>",
    "setup.collectionTitle": "Un solo catálogo",
    "setup.collection": "Conecta el catálogo de tu marca una sola vez para operar en 1, 5 o más de 20 tiendas.",
    "setup.storeTitle": "Tablet 30\" llave en mano",
    "setup.store": "Tablet táctil interactiva de 30 pulgadas con cámara lista para instalar y calibrada para tu piso de venta.",
    "setup.websiteTitle": "Tu tienda online",
    "setup.website": "Lleva ese mismo catálogo conectado a los clientes que visitan tu e-commerce.",
    "setup.nextTitle": "Tu demo de 15 minutos",
    "setup.next": "Envía 5 fotos de catálogo y mira tus prendas estrella cobrar vida en 5 segundos.",
    "faq.eyebrow": "PREGUNTAS DE DUEÑOS DE TIENDA",
    "faq.title": "Respuestas claras.",
    "faq.q1": "¿Qué diferencia hay entre la prueba en vivo y la prueba por foto?<span aria-hidden=\"true\">+</span>",
    "faq.a1": "En vivo, el cliente se ve vestido en tiempo real en la tablet interactiva de 30 pulgadas mientras se mueve y gira. Por foto, toma una captura rápida —en la tablet de 30 pulgadas en tienda o subiendo una foto en tu web— y recibe una imagen fija con tu prenda. Muchas marcas activan ambas con el mismo catálogo.",
    "faq.q2": "¿La cámara permanece encendida en la prueba por foto?<span aria-hidden=\"true\">+</span>",
    "faq.a2": "No. Una vez el cliente toma o sube su foto, la IA genera el nuevo look fijo sin mantener la cámara abierta.",
    "faq.q3": "¿Qué equipo se instala en mi tienda: es un espejo o una tablet?<span aria-hidden=\"true\">+</span>",
    "faq.a3": "Funciona en una elegante tablet táctil interactiva de 30 pulgadas con cámara integrada, pensada para pisos de venta de moda. Con un solo toque, el cliente se ve de cuerpo completo con tus prendas en 5 segundos, en un formato estilizado que puedes ubicar junto a la entrada, racks principales o zona de probadores sin remodelar tu local. Para tu tienda online no se requiere ningún hardware.",
    "faq.q4": "¿Cómo funciona si manejamos 5.000 referencias o tenemos 20 tiendas?<span aria-hidden=\"true\">+</span>",
    "faq.a4": "Empezamos probando 5 de tus prendas más vendidas para que veas la calidad sobre tu propia colección. Una vez conectamos el catálogo de tu marca, queda listo para operar en 1 tienda insignia o en más de 20 locales al mismo tiempo, sin repetir configuraciones por cada nueva sede.",
    "faq.q5": "¿También podemos integrarlo en nuestro e-commerce?<span aria-hidden=\"true\">+</span>",
    "faq.a5": "Sí. Revisamos tu sitio web con tu equipo para que tus clientes online puedan subir su foto desde casa, despejar dudas sin presión y comprar con mayor seguridad.",
    "faq.q6": "Ya tenemos hasta 20 probadores en tienda, ¿esto reemplaza probarse la ropa?<span aria-hidden=\"true\">+</span>",
    "faq.a6": "No: hace que cada uno de tus probadores rinda mucho más. Incluso locales con 20 probadores hacen fila en horas pico cuando la gente se desviste solo para descartar estilos, o se marcha tras probar apenas 2 prendas de un inventario de 5.000. Con la tablet de 30 pulgadas, exploran más de 10 pintas en segundos sin presión y entran al probador convencidos a validar tela, ajuste y comprar.",
    "contact.eyebrow": "TUS TIENDAS · TU CATÁLOGO · TU VENTAJA COMPETITIVA",
    "contact.title": "Haz que tu tienda sea<br><em>la que todos comentan.</em>",
    "contact.description": "Envíanos 5 fotos de catálogo de tu colección para una demo privada en vivo de 15 minutos. Mira cómo nuestra tablet interactiva de 30 pulgadas detiene el tráfico del centro comercial, activa tu inventario y escala de 1 a 20+ tiendas.",
    "footer.top": "Volver arriba <span aria-hidden=\"true\">↑</span>",
    "footer.disclaimer": "Las vistas con IA inspiran el descubrimiento de looks y facilitan la decisión; el cliente valida talla, caída de tela y ajuste final con la prenda real.",
    "photo.story.original": "Foto en tablet de 30\"",
    "photo.story.generated": "Nuevo look en tablet de 30\"",
    "photo.story.captured": "Foto capturada",
    "photo.story.garment": "Chaqueta vinotinto",
    "photo.story.selected": "Elegida",
    "photo.story.steps": "Pasos en 5 segundos por foto",
    "photo.story.stepPhoto": "Tomar foto",
    "photo.story.stepGarment": "Tocar prenda",
    "photo.story.stepResult": "Ver el look",
    "photo.story.disclaimer": "Flujo ilustrativo del cliente en tienda sobre la tablet de 30 pulgadas. Crea una imagen lista para compartir en segundos.",
    "gap.nav.problem": "Tu piso de venta",
    "gap.nav.proof": "Míralo en vivo",
    "gap.nav.brand": "Piloto y escala",
    "gap.nav.talk": "Agendar demo <span aria-hidden=\"true\">↗</span>",
    "gap.hero.action": "Agenda tu demo en vivo <span aria-hidden=\"true\">↗</span>",
    "gap.hero.scene": "Una cliente frente a la tablet interactiva de 30 pulgadas sin cambiarse de ropa, viéndose en pantalla con una chaqueta del catálogo de la tienda.",
    "gap.hero.tag": "5 segundos. Sin desvestirse. Sin presión.",
    "gap.hero.caption": "Vista ilustrativa en tienda · Tablet interactiva de 30\"",
    "gap.hero.video": "Ver demo real de 49 s <span aria-hidden=\"true\">↗</span>",
    "gap.hero.customer": "Tu cliente (sin desvestirse)",
    "gap.hero.screen": "Tablet de 30\" con tu look en vivo",
    "gap.ways.eyebrow": "UNA TABLET DE 30\" EN PISO · MÁS TU TIENDA ONLINE",
    "gap.ways.title": "Cinco segundos para<br>enamorarse del look.",
    "gap.ways.description": "Dales a quienes caminan por el centro comercial una razón irresistible para entrar, probar más de 10 prendas sin cambiarse, grabar contenido para redes y pasar al probador listos para llevarse el look.",
    "gap.ways.live": "En vivo en la tablet de 30\".",
    "gap.ways.liveDesc": "Se paran frente a la cámara de la tablet de 30 pulgadas y ven tus prendas moverse con ellos en tiempo real, sin desvestirse.",
    "gap.ways.photo": "Prueba instantánea por foto.",
    "gap.ways.photoDesc": "Una captura rápida en la tablet de 30 pulgadas —o desde tu web— crea un look impecable con tu ropa en segundos.",
    "gap.ways.liveLink": "Explorar tablet 30\" en vivo <span aria-hidden=\"true\">↗</span>",
    "gap.ways.photoLink": "Explorar prueba por foto <span aria-hidden=\"true\">↗</span>",
    "gap.proof.eyebrow": "GRABACIÓN REAL DEL PRODUCTO · SIN EDICIÓN",
    "gap.proof.title": "Mira cómo la curiosidad<br>se vuelve convicción.",
    "gap.proof.description": "Observa una sesión real sin cortes. La pantalla principal muestra al cliente vestido con IA en vivo; el círculo pequeño muestra la cámara original.",
    "gap.proof.note": "¿Quieres ver esta misma velocidad con tus prendas más vendidas? Envíanos 5 fotos de catálogo y míralas cobrar vida en una sesión de 15 minutos.",
    "gap.proof.action": "Ver demo en vivo de 49 s <span aria-hidden=\"true\">↗</span>",
    "gap.live.step1": "Tocan un look en la tablet de 30\"",
    "gap.live.step2": "Se ven en vivo, sin desvestirse",
    "gap.live.step3": "Comparten, eligen favoritas y compran",
    "gap.live.note": "Tablet táctil interactiva de 30 pulgadas + cámara de cuerpo completo. Tus clientes prueban 10+ pintas en lo que tarda un solo cambio en probador.",
    "gap.photo.step1": "Foto del cliente",
    "gap.photo.step2": "Prenda de tu catálogo",
    "gap.photo.step3": "Look listo al instante",
    "gap.photo.note": "Opera directo en la tablet de 30 pulgadas en tu tienda física y extiende la misma experiencia a tu sitio web.",
    "gap.photo.context": "EXPERIENCIA EN TIENDA · FLUJO EN TABLET DE 30\"",
    "gap.setup.eyebrow": "PRUÉBALO EN TU PISO · ESCALA A CADA TIENDA",
    "gap.setup.title": "Lidera el centro comercial.<br><em>De 1 tienda insignia a 20+ locales.</em>",
    "gap.setup.intro": "Los mejores dueños de tiendas prueban antes de escalar. Mira tus propias prendas estrella en vivo en 15 minutos, activa un piloto con la tablet de 30 pulgadas y expande a toda tu cadena con un solo catálogo conectado.",
    "gap.setup.collection": "Empieza con 5 de tus prendas estrella.",
    "gap.setup.collectionDesc": "Compártenos fotos estándar de catálogo de 5 prendas clave de tu marca. Míralas cobrar vida en cambios de 5 segundos junto a tu equipo antes de llevarlo a piso.",
    "gap.setup.collectionCaption": "Colección ilustrativa de marca",
    "gap.setup.nowLabel": "01 / DEMO EJECUTIVA DE 15 MIN",
    "gap.setup.nowTitle": "Mira tus propias prendas en vivo",
    "gap.setup.nowDesc": "Envía 5 fotos de tu catálogo. Prueba cambios de look en 5 segundos en tiempo real y define la ubicación ideal en tus tiendas.",
    "gap.setup.goalLabel": "02 / PILOTO CON TABLET DE 30\"",
    "gap.setup.goalTitle": "Activa tu piso de venta",
    "gap.setup.goalDesc": "Instala la tablet táctil de 30 pulgadas con cámara lista para usar en tu tienda insignia o de mayor tráfico, con tu catálogo conectado y guía de estilismo para tu equipo.",
    "gap.setup.testLabel": "03 / ESCALA DE 1 A 20+ TIENDAS",
    "gap.setup.testTitle": "Expande a toda tu cadena",
    "gap.setup.testDesc": "Mide clientes activos, prendas más deseadas, tiempo de permanencia y rotación de probadores, y despliega el mismo catálogo en 5, 10 o 20+ locales.",
    "gap.setup.scope": "Empodera a tus asesores para armar ventas de looks completos, convierte cada visita en contenido orgánico para redes sociales y sé la tienda más vibrante del centro comercial.",
    "gap.setup.future": "Un catálogo.<br>Todas tus tiendas.",
    "gap.setup.futureDesc": "Conecta el catálogo de tu marca una sola vez para 1 a 20+ tiendas físicas, más prueba por foto opcional en tu e-commerce.",
    "gap.faq.salesQ": "¿Cómo me ayuda a ganar tráfico en un centro comercial con 80 tiendas?<span aria-hidden=\"true\">+</span>",
    "gap.faq.salesA": "En la economía de la atención de 2026 —igual que los restaurantes experienciales que arrasan en redes sociales— la gente entra a los lugares que ofrecen algo nuevo que vale la pena vivir y compartir. La tablet de 30 pulgadas detiene el tráfico frente a tu tienda en 5 segundos, duplica el tiempo explorando tus colecciones, impulsa videos orgánicos en redes y lleva compradores decididos al probador.",
    "gap.contact.small": "Demo privada de 15 min con 5 prendas tuyas · Creado para 1 a 20+ tiendas.",
    "gap.live.stepsLabel": "FLUJO EN TIENDA EN 5 SEGUNDOS",
    "gap.example": "Tablet de 30\" en tienda",
    "hero.metric1.label": "En vivo · sin desvestirse",
    "hero.metric2.label": "Looks probados por visita",
    "hero.metric3.label": "Tiendas con 1 catálogo",
    "hero.chip": "Tablet táctil de 30\" · experiencia viral en tienda",
    "ticker.1": "Tablet Táctil Interactiva de 30\"",
    "ticker.2": "Prueba en 5 Segundos · Sin Desvestirse",
    "ticker.3": "Destaca Frente a 80 Tiendas del Mall",
    "ticker.4": "Activa Tus 5.000+ Prendas en Piso",
    "ticker.5": "Agiliza Tus 20 Probadores en Hora Pico",
    "ticker.6": "Contenido Viral Orgánico en Redes",
    "ticker.7": "Escala de 1 Tienda Insignia a 20+ Locales",
    "live.reel.hud.0": "01 · Tocan cualquier look en la tablet táctil de 30\"",
    "live.reel.hud.1": "02 · Se ven en vivo en 5 s: sonrisas y cero cambiarse",
    "live.reel.hud.2": "03 · Graban para redes y pasan directo a comprar",
    "setup.ownerPill": "1 catálogo conectado · 1 a 20+ tiendas vibrantes",
    "contact.calendarLink": "Reserva tu espacio en Google Calendar <span aria-hidden=\"true\">↗</span>"
  }
};
  const t = (key, params = {}) => {
    const value = messages[locale][key] ?? messages.en[key] ?? key;
    return value.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(params, name) ? String(params[name]) : match);
  };
  const register = (additional) => {
    for (const language of ['en', 'es']) Object.assign(messages[language], additional[language] || {});
  };
  const translate = (root) => {
    root.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = t(element.dataset.i18n);
      if (element.textContent !== value) element.textContent = value;
    });
    // Markup comes exclusively from this local, trusted translation catalog.
    root.querySelectorAll('[data-i18n-html]').forEach((element) => {
      const value = t(element.dataset.i18nHtml);
      if (element.innerHTML !== value) element.innerHTML = value;
    });
    for (const attribute of ['aria-label', 'alt', 'title', 'content']) {
      root.querySelectorAll(`[data-i18n-${attribute}]`).forEach((element) => {
        const value = t(element.getAttribute(`data-i18n-${attribute}`));
        if (element.getAttribute(attribute) !== value) element.setAttribute(attribute, value);
      });
    }
    if (root === document) {
      document.documentElement.lang = locale;
      document.documentElement.removeAttribute('data-i18n-pending');
    }
  };
  const announceChange = (previous) => {
    // Runtime controllers restore their current labels after static attributes
    // have been translated. This never reinitializes their state or listeners.
    document.dispatchEvent(new CustomEvent('mirror:languagechange', {
      detail: { locale, previous, changed: previous !== locale },
    }));
  };
  const apply = (root = document) => {
    translate(root);
    if (root === document) announceChange(locale);
  };
  const capturePosition = () => {
    const position = { left: window.scrollX, top: window.scrollY, anchor: null, anchorTop: 0 };
    if (document.querySelector('dialog[open]') || document.body?.style.overflow === 'hidden') return null;
    if (position.top <= 1) return position;
    const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
    const readingEdge = Math.max(0, Math.min(window.innerHeight - 1, headerBottom + 16));
    const sections = [...document.querySelectorAll('main > section'), document.querySelector('footer')].filter(Boolean);
    const visible = sections.map(section => ({ section, bounds: section.getBoundingClientRect() }))
      .filter(({ bounds }) => bounds.height > 0 && bounds.bottom > 0 && bounds.top < window.innerHeight);
    // Section navigation leaves a small scroll-margin below the sticky header.
    // Prefer that newly reached section over the trailing pixels of the one
    // before it, which may still contain the reading edge by a few pixels.
    const anchor = visible.find(({ bounds }) => bounds.top >= headerBottom - 4 && bounds.top <= headerBottom + 80)
      || visible.find(({ bounds }) => bounds.top <= readingEdge && bounds.bottom > readingEdge)
      || visible.find(({ bounds }) => bounds.bottom > readingEdge);
    if (anchor) {
      position.anchor = anchor.section;
      position.anchorTop = anchor.bounds.top;
    }
    return position;
  };
  const setLocale = (next) => {
    if (!['en', 'es'].includes(next)) return false;
    try { window.localStorage.setItem(storageKey, next); } catch { /* The current visit still switches. */ }
    if (next === locale) return true;
    const previous = locale;
    const position = capturePosition();
    locale = next;
    translate(document);
    announceChange(previous);
    // Keep the same visible section at the same viewport offset when earlier
    // sections change height. Do not scroll a page locked behind a dialog/menu.
    if (position) {
      const shift = position.anchor ? position.anchor.getBoundingClientRect().top - position.anchorTop : 0;
      const top = position.anchor ? window.scrollY + shift : position.top;
      if (window.scrollX !== position.left || window.scrollY !== top) window.scrollTo({ left: position.left, top, behavior: 'instant' });
    }
    return true;
  };

  window.MirrorI18n = Object.freeze({ get locale() { return locale; }, resolveLocale, t, register, apply, setLocale, storageKey });
  document.documentElement.lang = locale;
  // app.js translates the parsed document before interaction code captures nodes.
  // This fallback also reveals the page if an interaction script fails to load.
  if (locale === 'es') {
    document.documentElement.setAttribute('data-i18n-pending', '');
    const style = document.createElement('style');
    style.textContent = 'html[data-i18n-pending] body { visibility: hidden; }';
    document.head.append(style);
  }
  document.addEventListener('DOMContentLoaded', () => apply(), { once: true });
})();
