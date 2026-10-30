export interface CandleRitualTexts {
  question: string;
  chooseHint: string;
  linked: (title: string) => string;
  novenaNotice: string;
  emberTitle: string;
  emberButton: (day: number) => string;
  holding: string;
  lit: string;
  light: string;
}

const T: Record<string, CandleRitualTexts> = {
  es: {
    question: '¿Por cuál intención ofrecemos esta oración y encendemos este Cirio?',
    chooseHint: 'Toca el Cirio para elegir primero la intención de tu oración.',
    linked: (t) => `Intención vinculada: «${t}». Mantén presionado 3.5 segundos para encender tu Cirio.`,
    novenaNotice: 'En las Novenas y compromisos diarios, la llama de tu Cirio depende de tu constancia en la oración. Cada nuevo día, tu Cirio aguardará a que realices la oración del día para mantener viva su llama.',
    emberTitle: 'En espera de tu oración de hoy (Brasa latente)',
    emberButton: (d) => `🔥 Continuar Día ${d} de la Novena para reavivar el Cirio`,
    holding: 'Encendiendo...',
    lit: 'Cirio Encendido • Ofrenda Activa',
    light: 'Encender Cirio',
  },
  en: {
    question: 'For which intention do we offer this prayer and light this Candle?',
    chooseHint: 'Tap the Candle to first choose the intention of your prayer.',
    linked: (t) => `Linked intention: “${t}”. Now hold the button for 3.5 seconds while you lift up your petition to light the Candle.`,
    novenaNotice: 'In Novenas and daily commitments, the flame of your Candle depends on your constancy in prayer. Each new day, your Candle will wait for you to say the prayer of the day to keep its flame alive.',
    emberTitle: "Awaiting today's prayer (Glowing ember)",
    emberButton: (d) => `🔥 Continue Day ${d} of the Novena to rekindle the Candle`,
    holding: 'Lighting...',
    lit: 'Candle Lit • Active Offering',
    light: 'Light Candle',
  },
  pt: {
    question: 'Por qual intenção oferecemos esta oração e acendemos esta Vela?',
    chooseHint: 'Toque na Vela para escolher primeiro a intenção da sua oração.',
    linked: (t) => `Intenção vinculada: «${t}». Agora mantenha o botão pressionado por 3,5 segundos enquanto eleva o seu pedido para acender a Vela.`,
    novenaNotice: 'Nas Novenas e compromissos diários, a chama da sua Vela depende da sua constância na oração. A cada novo dia, a sua Vela aguardará que você faça a oração do dia para manter viva a sua chama.',
    emberTitle: 'Aguardando a sua oração de hoje (Brasa latente)',
    emberButton: (d) => `🔥 Continuar o Dia ${d} da Novena para reavivar a Vela`,
    holding: 'Acendendo...',
    lit: 'Vela Acesa • Oferta Ativa',
    light: 'Acender Vela',
  },
  it: {
    question: 'Per quale intenzione offriamo questa preghiera e accendiamo questa Candela?',
    chooseHint: "Tocca la Candela per scegliere prima l'intenzione della tua preghiera.",
    linked: (t) => `Intenzione collegata: «${t}». Ora tieni premuto il pulsante per 3,5 secondi mentre elevi la tua richiesta per accendere la Candela.`,
    novenaNotice: 'Nelle Novene e negli impegni quotidiani, la fiamma della tua Candela dipende dalla tua costanza nella preghiera. Ogni nuovo giorno, la tua Candela attenderà che tu faccia la preghiera del giorno per mantenere viva la sua fiamma.',
    emberTitle: 'In attesa della tua preghiera di oggi (Brace latente)',
    emberButton: (d) => `🔥 Continua il Giorno ${d} della Novena per ravvivare la Candela`,
    holding: 'Accendendo...',
    lit: 'Candela Accesa • Offerta Attiva',
    light: 'Accendi Candela',
  },
  fr: {
    question: 'Pour quelle intention offrons-nous cette prière et allumons-nous ce Cierge ?',
    chooseHint: "Touchez le Cierge pour choisir d'abord l'intention de votre prière.",
    linked: (t) => `Intention liée : « ${t} ». Maintenez maintenant le bouton enfoncé pendant 3,5 secondes en élevant votre demande pour allumer le Cierge.`,
    novenaNotice: "Dans les Neuvaines et engagements quotidiens, la flamme de votre Cierge dépend de votre constance dans la prière. Chaque nouveau jour, votre Cierge attendra que vous fassiez la prière du jour pour garder sa flamme vivante.",
    emberTitle: "En attente de votre prière d'aujourd'hui (Braise latente)",
    emberButton: (d) => `🔥 Continuer le Jour ${d} de la Neuvaine pour raviver le Cierge`,
    holding: 'Allumage...',
    lit: 'Cierge Allumé • Offrande Active',
    light: 'Allumer le Cierge',
  },
  pl: {
    question: 'W jakiej intencji ofiarujemy tę modlitwę i zapalamy tę Świecę?',
    chooseHint: 'Dotknij Świecy, aby najpierw wybrać intencję modlitwy.',
    linked: (t) => `Powiązana intencja: „${t}”. Teraz przytrzymaj przycisk przez 3,5 sekundy, wznosząc swoją prośbę, aby zapalić Świecę.`,
    novenaNotice: 'W Nowennach i codziennych zobowiązaniach płomień Twojej Świecy zależy od stałości w modlitwie. Każdego nowego dnia Twoja Świeca będzie czekać na modlitwę dnia, aby podtrzymać płomień.',
    emberTitle: 'Oczekiwanie na dzisiejszą modlitwę (Tlący się żar)',
    emberButton: (d) => `🔥 Kontynuuj Dzień ${d} Nowenny, aby rozniecić Świecę`,
    holding: 'Zapalanie...',
    lit: 'Świeca Zapalona • Aktywna Ofiara',
    light: 'Zapal Świecę',
  },
  de: {
    question: 'Für welche Intention bringen wir dieses Gebet dar und entzünden diese Kerze?',
    chooseHint: 'Tippe auf die Kerze, um zuerst die Intention deines Gebets zu wählen.',
    linked: (t) => `Verknüpfte Intention: „${t}“. Halte nun den Knopf 3,5 Sekunden gedrückt, während du deine Bitte emporhebst, um die Kerze zu entzünden.`,
    novenaNotice: 'Bei Novenen und täglichen Verpflichtungen hängt die Flamme deiner Kerze von deiner Beständigkeit im Gebet ab. An jedem neuen Tag wartet deine Kerze auf das Tagesgebet, um ihre Flamme am Leben zu halten.',
    emberTitle: 'Warten auf dein heutiges Gebet (Glimmende Glut)',
    emberButton: (d) => `🔥 Tag ${d} der Novene fortsetzen, um die Kerze neu zu entfachen`,
    holding: 'Entzünde...',
    lit: 'Kerze brennt • Aktive Gabe',
    light: 'Kerze entzünden',
  },
  tl: {
    question: 'Para sa anong intensyon natin iaalay ang panalanging ito at sisindihan ang Kandilang ito?',
    chooseHint: 'Pindutin ang Kandila upang piliin muna ang intensyon ng iyong panalangin.',
    linked: (t) => `Nakaugnay na intensyon: «${t}». Ngayon, pindutin nang matagal ang button sa loob ng 3.5 segundo habang iniaangat mo ang iyong kahilingan upang sindihan ang Kandila.`,
    novenaNotice: 'Sa mga Nobena at pang-araw-araw na pangako, ang apoy ng iyong Kandila ay nakasalalay sa iyong tiyaga sa panalangin. Bawat bagong araw, hihintayin ng iyong Kandila ang panalangin ng araw upang manatiling buhay ang apoy nito.',
    emberTitle: 'Naghihintay sa iyong panalangin ngayon (Baga)',
    emberButton: (d) => `🔥 Ituloy ang Araw ${d} ng Nobena upang muling sindihan ang Kandila`,
    holding: 'Sinisindihan...',
    lit: 'Nakasinding Kandila • Aktibong Alay',
    light: 'Magsindi ng Kandila',
  },
};

export function getCandleRitualTexts(locale: string): CandleRitualTexts {
  return T[locale] || T.es;
}

