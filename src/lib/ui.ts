import { isSupportedLocale, type SupportedLocale } from '@/i18n';

type Entry = Partial<Record<SupportedLocale, string>> & Record<'es' | 'en', string>;

const S = {
  // ── Módulo de la Oración (Rosario) ──────────────────────────────────────
  back_to_altar: { es: 'Volver al Altar', en: 'Back to the Altar', pt: 'Voltar ao Altar', it: "Torna all'Altare", fr: "Retour à l'Autel", pl: 'Wróć do Ołtarza' },
  altar_short: { es: 'Altar', en: 'Altar', pt: 'Altar', it: 'Altare', fr: 'Autel', pl: 'Ołtarz' },
  prayer_again: { es: 'Orar nuevamente', en: 'Pray again', pt: 'Orar novamente', it: 'Prega di nuovo', fr: 'Prier à nouveau', pl: 'Módl się ponownie' },
  completed_title: { es: '¡Santo Rosario completado!', en: 'Holy Rosary completed!', pt: 'Santo Rosário concluído!', it: 'Santo Rosario completato!', fr: 'Saint Rosaire accompli !', pl: 'Święty Różaniec ukończony!', de: 'Heiliger Rosenkranz vollendet!', tl: 'Natapos ang Santo Rosaryo!' },
  chaplet_completed_title: { es: '¡Coronilla de la Misericordia completada!', en: 'Divine Mercy Chaplet completed!', pt: 'Terço da Misericórdia concluído!', it: 'Coroncina della Misericordia completata!', fr: 'Chapelet de la Miséricorde accompli !', pl: 'Koronka do Miłosierdzia ukończona!', de: 'Barmherzigkeitsrosenkranz vollendet!', tl: 'Natapos ang Koronilya sa Banal na Awa!' },
  your_intention: { es: 'Tu intención ofrecida:', en: 'Your offered intention:', pt: 'Sua intenção oferecida:', it: 'La tua intenzione offerta:', fr: 'Ton intention offerte :', pl: 'Twoja ofiarowana intencja:' },
  offered_for: { es: 'Ofrecido por:', en: 'Offered for:', pt: 'Oferecido por:', it: 'Offerto per:', fr: 'Offert pour :', pl: 'Ofiarowane w intencji:' },
  next_bead: { es: 'Avanzar cuenta', en: 'Next bead', pt: 'Avançar conta', it: 'Avanti', fr: 'Grain suivant', pl: 'Następny paciorek' },
  prev_bead: { es: 'Anterior', en: 'Previous', pt: 'Anterior', it: 'Indietro', fr: 'Précédent', pl: 'Poprzedni' },
  finish_rosary: { es: 'Concluir Santo Rosario', en: 'Finish Holy Rosary', pt: 'Concluir Santo Rosário', it: 'Concludi il Santo Rosario', fr: 'Conclure le Saint Rosaire', pl: 'Zakończ Święty Różaniec', de: 'Rosenkranz abschließen', tl: 'Tapusin ang Santo Rosaryo' },
  finish_chaplet: { es: 'Concluir Coronilla', en: 'Finish Chaplet', pt: 'Concluir Terço', it: 'Concludi la Coroncina', fr: 'Conclure le Chapelet', pl: 'Zakończ Koronkę', de: 'Barmherzigkeitsrosenkranz abschließen', tl: 'Tapusin ang Koronilya' },
  chaplet_mode: { es: 'Divina Misericordia', en: 'Divine Mercy', pt: 'Divina Misericórdia', it: 'Divina Misericordia', fr: 'Divine Miséricorde', pl: 'Miłosierdzie Boże', de: 'Barmherzigkeit', tl: 'Banal na Awa' },
  rosary_mode: { es: 'Santo Rosario', en: 'Holy Rosary', pt: 'Santo Rosário', it: 'Santo Rosario', fr: 'Saint Rosaire', pl: 'Święty Różaniec', de: 'Rosenkranz', tl: 'Santo Rosaryo' },
  refuge_psalms: { es: 'Salmos de Consuelo y Protección', en: 'Psalms of Comfort & Protection', pt: 'Salmos de Consolo e Proteção', it: 'Salmi di Conforto e Protezione', fr: 'Psaumes de Réconfort et Protection', pl: 'Psalmy Pocieszenia i Ochrony', de: 'Zufluchtspsalmen', tl: 'Mga Salmo ng Kanlungan' },
  restart: { es: 'Reiniciar desde la primera cuenta', en: 'Restart from the first bead', pt: 'Reiniciar da primeira conta', it: 'Ricomincia dal primo grano', fr: 'Recommencer au premier grain', pl: 'Zacznij od pierwszego paciorka' },
  audio_toggle: { es: 'Audio coral', en: 'Choral audio', pt: 'Áudio coral', it: 'Audio corale', fr: 'Audio choral', pl: 'Audio chóralne' },
  audio_unavailable: { es: 'Audio coral aún no disponible', en: 'Choral audio not available yet', pt: 'Áudio coral ainda indisponível', it: 'Audio corale non ancora disponibile', fr: 'Audio choral pas encore disponible', pl: 'Audio chóralne jeszcze niedostępne' },
  rosary_audio_play: {
    es: 'Reproducir Rosario en Audio Coral',
    en: 'Play Rosary with Choral Audio',
    pt: 'Reproduzir Rosário em Áudio Coral',
    it: 'Riproduci Rosario in Audio Corale',
    fr: 'Lire le Rosaire en Audio Choral',
    pl: 'Odtwórz Różaniec z Audio Chóralnym'
  },
  rosary_audio_pause: {
    es: 'Pausar Audio Coral',
    en: 'Pause Choral Audio',
    pt: 'Pausar Áudio Coral',
    it: 'Pausa Audio Corale',
    fr: 'Pause Audio Choral',
    pl: 'Wstrzymaj Audio Chóralne'
  },
  rosary_lockscreen_caption: {
    es: 'Acompañamiento continuo activo: puedes bloquear tu teléfono o guardar la pantalla en el bolsillo; la oración y el paso de las cuentas continuarán sin interrupción.',
    en: 'Continuous accompaniment active: you can lock your phone or keep it in your pocket; prayer and the movement of beads will continue uninterrupted.',
    pt: 'Acompanhamento contínuo ativo: você pode bloquear o celular ou colocá-lo no bolso; a oração e o avanço das contas continuarão sem interrupção.',
    it: 'Accompagnamento continuo attivo: puoi bloccare il telefono o tenerlo in tasca; la preghiera e lo scorrimento dei grani continueranno senza interruzione.',
    fr: 'Accompagnement continu actif : vous pouvez verrouiller votre téléphone ou le garder en poche ; la prière et la progression des grains se poursuivront sans interruption.',
    pl: 'Ciągłe towarzyszenie aktywne: możesz zablokować telefon lub schować go do kieszeni; modlitwa i przesuwanie paciorków będą kontynuowane bez przerw.'
  },
  rosary_recollection_tip: {
    es: 'Consejo para tu oración: Te sugerimos silenciar las notificaciones o activar el modo "No Molestar" de tu teléfono mientras realizas el Santo Rosario, para resguardar tu recogimiento.',
    en: 'Tip for your prayer: We suggest muting notifications or turning on "Do Not Disturb" on your phone while praying the Holy Rosary, to protect your inner recollection.',
    pt: 'Conselho para sua oração: Sugerimos silenciar as notificações ou ativar o modo "Não Perturbe" do seu celular enquanto reza o Santo Rosário, para preservar seu recolhimento.',
    it: 'Consiglio per la tua preghiera: Ti suggeriamo di silenziare le notifiche o attivare la modalità "Non Disturbare" del tuo telefono durante il Santo Rosario, per custodire il tuo raccoglimento.',
    fr: 'Conseil pour votre prière : Nous vous suggérons de couper les notifications ou d\'activer le mode « Ne pas déranger » sur votre téléphone pendant le Saint Rosaire, pour préserver votre recueillement.',
    pl: 'Wskazówka do modlitwy: Sugerujemy wyciszenie powiadomień lub włączenie trybu „Nie przeszkadzać” w telefonie na czas modlitwy Różańcowej, aby chronić skupienie.'
  },
  lang_toggle: { es: 'Alternar entre latín e idioma actual', en: 'Switch between Latin and current language', pt: 'Alternar entre latim e idioma atual', it: 'Passa tra latino e lingua attuale', fr: 'Basculer entre latin et langue actuelle', pl: 'Przełącz między łaciną a bieżącym językiem' },
  font_smaller: { es: 'Reducir tamaño de letra', en: 'Smaller text', pt: 'Reduzir tamanho da letra', it: 'Riduci testo', fr: 'Réduire le texte', pl: 'Zmniejsz tekst' },
  font_larger: { es: 'Aumentar tamaño de letra', en: 'Larger text', pt: 'Aumentar tamanho da letra', it: 'Ingrandisci testo', fr: 'Agrandir le texte', pl: 'Powiększ tekst' },

  // Nombres de oraciones de la secuencia
  sign_of_cross: { es: 'Señal de la Cruz', en: 'Sign of the Cross', pt: 'Sinal da Cruz', it: 'Segno della Croce', fr: 'Signe de la Croix', pl: 'Znak Krzyża', de: 'Kreuzzeichen', tl: 'Tanda ng Krus' },
  act_of_contrition: { es: 'Acto de Contrición', en: 'Act of Contrition', pt: 'Ato de Contrição', it: 'Atto di Dolore', fr: 'Acte de Contrition', pl: 'Akt Żalu', de: 'Reueakt', tl: 'Pagsisisi' },
  creed: { es: 'Credo de los Apóstoles', en: "Apostles' Creed", pt: 'Credo dos Apóstolos', it: 'Credo Apostolico', fr: 'Credo des Apôtres', pl: 'Skład Apostolski', de: 'Apostolisches Glaubensbekenntnis', tl: 'Sumasampalataya' },
  our_father: { es: 'Padre Nuestro', en: 'Our Father', pt: 'Pai Nosso', it: 'Padre Nostro', fr: 'Notre Père', pl: 'Ojcze Nasz', de: 'Vaterunser', tl: 'Ama Namin' },
  hail_mary: { es: 'Ave María', en: 'Hail Mary', pt: 'Ave Maria', it: 'Ave Maria', fr: 'Je vous salue Marie', pl: 'Zdrowaś Maryjo', de: 'Gegrüßet seist du, Maria', tl: 'Aba Ginoong Maria' },
  glory_be: { es: 'Gloria al Padre', en: 'Glory Be', pt: 'Glória ao Pai', it: 'Gloria al Padre', fr: 'Gloire au Père', pl: 'Chwała Ojcu', de: 'Ehre sei dem Vater', tl: 'Luwalhati' },
  fatima: { es: 'Jaculatoria de Fátima', en: 'Fatima Prayer', pt: 'Jaculatória de Fátima', it: 'Giaculatoria di Fatima', fr: 'Prière de Fatima', pl: 'Modlitwa z Fatimy', de: 'Fatima-Gebet', tl: 'Panalangin sa Fatima' },
  salve: { es: 'Salve Regina', en: 'Hail Holy Queen', pt: 'Salve Rainha', it: 'Salve Regina', fr: 'Salve Regina', pl: 'Witaj, Królowo', de: 'Salve Regina', tl: 'Aba Po Santa Mariang Reyna' },
  litany: { es: 'Letanías Lauretanas (resumen)', en: 'Litany of Loreto (summary)', pt: 'Ladainha de Nossa Senhora (resumo)', it: 'Litanie Lauretane (sintesi)', fr: 'Litanies de Lorette (résumé)', pl: 'Litania loretańska (skrót)', de: 'Lauretanische Litanei', tl: 'Litanya ng Loreto' },
  mystery: { es: 'Misterio', en: 'Mystery', pt: 'Mistério', it: 'Mistero', fr: 'Mystère', pl: 'Tajemnica', de: 'Geheimnis', tl: 'Misteryo' },
  faith: { es: 'Fe', en: 'Faith', pt: 'Fé', it: 'Fede', fr: 'Foi', pl: 'Wiara', de: 'Glaube', tl: 'Pananampalataya' },
  hope: { es: 'Esperanza', en: 'Hope', pt: 'Esperança', it: 'Speranza', fr: 'Espérance', pl: 'Nadzieja', de: 'Hoffnung', tl: 'Pag-asa' },
  charity: { es: 'Caridad', en: 'Charity', pt: 'Caridade', it: 'Carità', fr: 'Charité', pl: 'Miłość', de: 'Liebe', tl: 'Pag-ibig' },
  mystery_fruit: { es: 'Fruto del misterio', en: 'Fruit of the mystery', pt: 'Fruto do mistério', it: 'Frutto del mistero', fr: 'Fruit du mystère', pl: 'Owoc tajemnicy', de: 'Frucht des Geheimnisses', tl: 'Bunga ng misteryo' },
  initial: { es: 'inicial', en: 'opening', pt: 'inicial', it: 'iniziale', fr: 'initial', pl: 'początkowy', de: 'Eröffnung', tl: 'panimula' },
  purity_1: { es: 'Hija de Dios Padre', en: 'Daughter of God the Father', pt: 'Filha de Deus Pai', it: 'Figlia di Dio Padre', fr: 'Fille de Dieu le Père', pl: 'Córko Boga Ojca', de: 'Tochter Gottes des Vaters', tl: 'Anak ng Diyos Ama' },
  purity_2: { es: 'Madre de Dios Hijo', en: 'Mother of God the Son', pt: 'Mãe de Deus Filho', it: 'Madre di Dio Figlio', fr: 'Mère de Dieu le Fils', pl: 'Matko Boga Syna', de: 'Mutter Gottes des Sohnes', tl: 'Ina ng Diyos Anak' },
  purity_3: { es: 'Esposa de Dios Espíritu Santo', en: 'Spouse of the Holy Spirit', pt: 'Esposa do Espírito Santo', it: 'Sposa dello Spirito Santo', fr: 'Épouse du Saint-Esprit', pl: 'Oblubienico Ducha Świętego', de: 'Braut des Heiligen Geistes', tl: 'Esposa ng Diyos Espiritu Santo' },
  purity_praise_title: { es: 'Templo y Sagrario de la Trinidad', en: 'Temple and Tabernacle of the Trinity', pt: 'Templo e Sacrário da Trindade', it: 'Tempio e Tabernacolo della Trinità', fr: 'Temple et Tabernacle de la Trinité', pl: 'Świątynio Trójcy Przenajświętszej', de: 'Tempel der Heiligsten Dreifaltigkeit', tl: 'Templo at Sisidlan ng Santatlo' },
  pope_intentions_title: { es: 'Intenciones del Santo Padre', en: 'Intentions of the Holy Father', pt: 'Intenções do Santo Padre', it: 'Intenzioni del Santo Padre', fr: 'Intentions du Saint-Père', pl: 'Intencje Ojca Świętego', de: 'Meinungen des Heiligen Vaters', tl: 'Intensiyon ng Santo Papa' },
  closing_prayer_title: { es: 'Oración Conclusiva (Oremus)', en: 'Closing Prayer (Oremus)', pt: 'Oração Conclusiva (Oremus)', it: 'Preghiera Conclusiva (Oremus)', fr: 'Prière de Conclusion (Oremus)', pl: 'Modlitwa Końcowa (Oremus)', de: 'Schlussgebet (Oremus)', tl: 'Pangwakas na Panalangin (Oremus)' },
  tradition_hispano: { es: 'Tradición Hispana / Popular', en: 'Hispanic / Popular Tradition', pt: 'Tradição Hispana / Popular', it: 'Tradizione Ispana / Popolare', fr: 'Tradition Hispanique / Populaire', pl: 'Tradycja Hiszpańska / Ludowa', de: 'Hispanische / Volkstradition', tl: 'Tradisyong Espanyol / Popular' },
  tradition_romano: { es: 'Tradición Romana / Universal', en: 'Roman / Universal Tradition', pt: 'Tradição Romana / Universal', it: 'Tradizione Romana / Universale', fr: 'Tradition Romaine / Universelle', pl: 'Tradycja Rzymska / Powszechna', de: 'Römische / Universale Tradition', tl: 'Tradisyong Romano / Pangkalahatan' },

  // ── Altar: botones y hoja de intercesión ────────────────────────────────
  start_novena: { es: 'Iniciar Novena', en: 'Begin a Novena', pt: 'Iniciar Novena', it: 'Inizia la Novena', fr: 'Commencer une Neuvaine', pl: 'Rozpocznij Nowennę' },
  my_petitions: { es: 'Mis Peticiones Personales', en: 'My Personal Petitions', pt: 'Meus Pedidos Pessoais', it: 'Le Mie Intenzioni Personali', fr: 'Mes Intentions Personnelles', pl: 'Moje Osobiste Intencje' },
  sheet_title: { es: 'Ofrecer en el Altar', en: 'Offer at the Altar', pt: 'Oferecer no Altar', it: "Offri all'Altare", fr: "Offrir à l'Autel", pl: 'Ofiaruj przy Ołtarzu' },
  sheet_private: { es: 'Intención privada • Solo visible en tu altar personal', en: 'Private intention • Visible only on your personal altar', pt: 'Intenção privada • Visível apenas no seu altar pessoal', it: 'Intenzione privata • Visibile solo sul tuo altare personale', fr: 'Intention privée • Visible uniquement sur ton autel personnel', pl: 'Intencja prywatna • Widoczna tylko na Twoim ołtarzu' },
  sheet_reason: { es: '1. Motivo de Oración', en: '1. Reason for Prayer', pt: '1. Motivo da Oração', it: '1. Motivo della Preghiera', fr: '1. Motif de la Prière', pl: '1. Powód modlitwy' },
  sheet_petition: { es: '2. Escribe tu Intención', en: '2. Write your Intention', pt: '2. Escreva sua Intenção', it: '2. Scrivi la tua Intenzione', fr: '2. Écris ton Intention', pl: '2. Wpisz swoją intencję' },
  sheet_placeholder: { es: 'Ej. Por la salud y la paz de mi familia...', en: 'E.g. For the health and peace of my family...', pt: 'Ex.: Pela saúde e paz da minha família...', it: 'Es. Per la salute e la pace della mia famiglia...', fr: 'Ex. Pour la santé et la paix de ma famille...', pl: 'Np. O zdrowie i pokój w mojej rodzinie...' },
  sheet_required: { es: 'Escribe una intención para continuar.', en: 'Write an intention to continue.', pt: 'Escreva uma intenção para continuar.', it: 'Scrivi un’intenzione per continuare.', fr: 'Écris une intention pour continuer.', pl: 'Wpisz intencję, aby kontynuować.' },
  sheet_confirm: { es: 'Confirmar y Ofrecer', en: 'Confirm and Offer', pt: 'Confirmar e Oferecer', it: 'Conferma e Offri', fr: 'Confirmer et Offrir', pl: 'Potwierdź i Ofiaruj' },
  sheet_select_existing: { es: 'Elegir Intención', en: 'Select Intention', pt: 'Escolher Intenção', it: 'Scegli Intenzione', fr: 'Choisir Intention', pl: 'Wybierz Intencję' },
  sheet_write_new: { es: 'Nueva Petición', en: 'New Petition', pt: 'Nova Petição', it: 'Nuova Richiesta', fr: 'Nouvelle Demande', pl: 'Nowa Intencja' },
  sheet_world_causes: { es: 'Llamados del Santo Padre & la Santa Sede', en: "Appeals of the Holy Father & the Holy See", pt: 'Apelos do Santo Padre & da Santa Sé', it: 'Appelli del Santo Padre & della Santa Sede', fr: 'Appels du Saint-Père & du Saint-Siège', pl: 'Apele Ojca Świętego & Stolicy Apostolskiej' },
  sheet_my_intentions: { es: 'Mis Intenciones', en: 'My Intentions', pt: 'Minhas Intenções', it: 'Le mie Intenzioni', fr: 'Mes Intentions', pl: 'Moje Intencje' },
  sheet_closed_circles: { es: 'Círculos Cerrados', en: 'Closed Circles', pt: 'Círculos Fechados', it: 'Cerchi Chiusi', fr: 'Cercles Fermés', pl: 'Zamknięte Kręgi' },
  sheet_saving: { es: 'Guardando…', en: 'Saving…', pt: 'Salvando…', it: 'Salvataggio…', fr: 'Enregistrement…', pl: 'Zapisywanie…' },
  sheet_error: { es: 'No se pudo guardar tu intención. Inténtalo de nuevo.', en: 'Your intention could not be saved. Please try again.', pt: 'Não foi possível salvar sua intenção. Tente novamente.', it: 'Impossibile salvare la tua intenzione. Riprova.', fr: "Impossible d'enregistrer ton intention. Réessaie.", pl: 'Nie udało się zapisać intencji. Spróbuj ponownie.' },
  rosary_modal_q: { es: '¿Cómo deseas orar en este momento?', en: 'How would you like to pray right now?', pt: 'Como deseja orar neste momento?', it: 'Come desideri pregare in questo momento?', fr: 'Comment souhaites-tu prier en ce moment ?', pl: 'Jak chcesz się teraz modlić?' },
  pray_directly: { es: 'Orar directamente', en: 'Pray directly', pt: 'Orar diretamente', it: 'Prega direttamente', fr: 'Prier directement', pl: 'Módl się od razu' },
  pray_directly_d: { es: 'Comienza a meditar los misterios de hoy sin redactar una intención.', en: "Begin meditating today's mysteries without writing an intention.", pt: 'Comece a meditar os mistérios de hoje sem redigir uma intenção.', it: 'Inizia a meditare i misteri di oggi senza scrivere un’intenzione.', fr: "Commence à méditer les mystères du jour sans rédiger d'intention.", pl: 'Zacznij rozważać dzisiejsze tajemnice bez wpisywania intencji.' },
  pray_with_intention: { es: 'Ofrecer por una intención', en: 'Offer for an intention', pt: 'Oferecer por uma intenção', it: 'Offri per un’intenzione', fr: 'Offrir pour une intention', pl: 'Ofiaruj w intencji' },
  pray_with_intention_d: { es: 'Escribe una intención personal antes de iniciar tu oración.', en: 'Write a personal intention before starting your prayer.', pt: 'Escreva uma intenção pessoal antes de iniciar sua oração.', it: 'Scrivi un’intenzione personale prima di iniziare la tua preghiera.', fr: 'Écris une intention personnelle avant de commencer ta prière.', pl: 'Wpisz osobistą intencję przed rozpoczęciem modlitwy.' },

  // Selector de Santos y Advocaciones del Altar
  patron_saint: { es: 'Santo Patrono', en: 'Patron Saint', pt: 'Santo Padroeiro', it: 'Santo Patrono', fr: 'Saint Patron', pl: 'Święty Patron' },
  marian_devotion: { es: 'Advocación Mariana', en: 'Marian Devotion', pt: 'Invocação Mariana', it: 'Devozione Mariana', fr: 'Dévotion Mariale', pl: 'Kult Maryjny' },
  choose_patron: { es: 'Elige a tu intercesor principal para el retablo izquierdo:', en: 'Choose your main intercessor for the left retable:', pt: 'Escolha seu intercessor principal para o retábulo esquerdo:', it: 'Scegli il tuo intercessore principale per la pala sinistra:', fr: 'Choisis ton intercesseur principal pour le retable gauche :', pl: 'Wybierz głównego orędownika do lewego ołtarza:' },
  choose_marian: { es: 'Elige la advocación de la Virgen María para el retablo derecho:', en: 'Choose the Marian devotion for the right retable:', pt: 'Escolha a invocação da Virgem Maria para o retábulo direito:', it: 'Scegli la devozione mariana per la pala destra:', fr: 'Choisis la dévotion mariale pour le retable droit :', pl: 'Wybierz wezwanie Maryjne do prawego ołtarza:' },
  custom_saint_prompt: { es: '¿Prefieres escribir otro nombre?', en: 'Prefer to write another name?', pt: 'Prefere digitar outro nome?', it: 'Preferisci scrivere un altro nome?', fr: 'Préfères-tu écrire un autre nom ?', pl: 'Wolisz wpisać inne imię?' },
  custom_saint_placeholder: { es: 'Ej. Santa Rosa de Lima', en: 'E.g. Saint Thérèse of Lisieux', pt: 'Ex.: Santa Dulce dos Pobres', it: 'Es. Santa Rita da Cascia', fr: 'Ex. Sainte Jeanne d’Arc', pl: 'Np. Święty Stanisław Kostka' },
  choose_btn: { es: 'Elegir', en: 'Choose', pt: 'Escolher', it: 'Scegli', fr: 'Choisir', pl: 'Wybierz' },
  change_btn: { es: 'Cambiar', en: 'Change', pt: 'Alterar', it: 'Cambia', fr: 'Changer', pl: 'Zmień' },
  active_vigils: { es: 'oraciones en comunión', en: 'prayers in communion', pt: 'orações em comunhão', it: 'preghiere in comunione', fr: 'prières en communion', pl: 'modlitw we wspólnocie' },
} satisfies Record<string, Entry>;

export type UiKey = keyof typeof S;

/** Idioma de interfaz válido; cualquier otro (incluido `la`) cae a inglés. */
export function uiLang(locale: string): SupportedLocale {
  return isSupportedLocale(locale) ? locale : 'en';
}

export function ui(locale: string, key: UiKey): string {
  const entry = S[key] as Entry;
  return entry[uiLang(locale)] ?? entry.en;
}
