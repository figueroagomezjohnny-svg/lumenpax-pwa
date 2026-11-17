export interface RosaryStepGuide {
  step: number;
  title: string;
  desc: string;
  prayers: string;
}

export interface RosaryGuideData {
  title: string;
  subtitle: string;
  close: string;
  steps: RosaryStepGuide[];
}

export const GUIDE_BUTTON_LABELS: Record<string, string> = {
  es: "Guía",
  en: "Guide",
  pt: "Guia",
  it: "Guida",
  fr: "Guide",
  pl: "Przewodnik",
  de: "Anleitung",
  tl: "Gabay",
  hr: "Vodič",
  id: "Panduan",
  vi: "Hướng dẫn",
  ko: "안내",
  ml: "വഴികാട്ടി",
  sw: "Mwongozo",
  ht: "Gid",
  la: "Dux",
};

export const ROSARY_ANATOMY_GUIDE: Record<string, RosaryGuideData> = {
  es: {
    title: "Anatomía del Santo Rosario",
    subtitle: "Guía paso a paso para aprender a orar y contemplar los Misterios de Cristo con María",
    close: "Entendido, comenzar a orar",
    steps: [
      {
        step: 1,
        title: "Inicio y Profesión de Fe",
        desc: "Sostén el Crucifijo con reverencia, santíguate con la Señal de la Cruz y proclama el Credo Apostólico. Reza 1 Padre Nuestro y 3 Avemarías pidiendo aumento de Fe, Esperanza y Caridad.",
        prayers: "Crucifijo + 1 Padre Nuestro + 3 Avemarías + Gloria"
      },
      {
        step: 2,
        title: "Anuncio del Misterio",
        desc: "Antes de cada decena se proclama el Misterio correspondiente al día (Gozosos, Luminosos, Dolorosos o Gloriosos) y su fruto espiritual, elevando la intención que llevas en el corazón.",
        prayers: "1 Misterio del Evangelio + Ofrecimiento"
      },
      {
        step: 3,
        title: "La Decena Contemplativa",
        desc: "En cada cuenta grande reza el Padre Nuestro; en las diez cuentas pequeñas, reza diez Avemarías meditando interiormente la escena evangélica. Concluye con el Gloria y la Jaculatoria de Fátima.",
        prayers: "1 Padre Nuestro + 10 Avemarías + Gloria + Jaculatoria"
      },
      {
        step: 4,
        title: "Corona y Salve Regina",
        desc: "Al concluir las 5 decenas (50 Avemarías), corona tu oración con la Salve Regina y las Letanías Lauretanas, confiando tu vida entera al amparo maternal de la Virgen.",
        prayers: "Salve Regina + Letanías + Señal de la Cruz"
      }
    ]
  },
  en: {
    title: "Anatomy of the Holy Rosary",
    subtitle: "Step-by-step guide to pray and contemplate the Mysteries of Christ with Mary",
    close: "Understood, begin praying",
    steps: [
      {
        step: 1,
        title: "Beginning & Profession of Faith",
        desc: "Hold the Crucifix reverently, make the Sign of the Cross and pray the Apostles' Creed. Pray 1 Our Father and 3 Hail Marys for the increase of Faith, Hope, and Charity.",
        prayers: "Crucifix + 1 Our Father + 3 Hail Marys + Glory Be"
      },
      {
        step: 2,
        title: "Announce the Mystery",
        desc: "Before each decade, announce the Mystery of the day (Joyful, Luminous, Sorrowful, or Glorious) and its spiritual fruit, placing your intentions before God.",
        prayers: "1 Gospel Mystery + Offering"
      },
      {
        step: 3,
        title: "The Contemplative Decade",
        desc: "On the large bead, pray 1 Our Father; on the ten small beads, pray 10 Hail Marys while meditating on the Gospel scene. Conclude with the Glory Be and the Fatima Prayer.",
        prayers: "1 Our Father + 10 Hail Marys + Glory Be + Fatima Prayer"
      },
      {
        step: 4,
        title: "Conclusion & Salve Regina",
        desc: "After completing all 5 decades (50 Hail Marys), crown the prayer with the Hail Holy Queen (Salve Regina) and Litany, entrusting yourself to Our Lady's protection.",
        prayers: "Hail Holy Queen + Litany + Sign of the Cross"
      }
    ]
  },
  pt: {
    title: "Anatomia do Santo Rosário",
    subtitle: "Guia passo a passo para aprender a rezar e contemplar os Mistérios de Cristo com Maria",
    close: "Compreendido, começar a rezar",
    steps: [
      {
        step: 1,
        title: "Início e Profissão de Fé",
        desc: "Segure o Crucifixo com reverência, faça o Sinal da Cruz e reze o Credo. Reze 1 Pai Nosso e 3 Ave-Marias pedindo o aumento da Fé, Esperança e Caridade.",
        prayers: "Crucifixo + 1 Pai Nosso + 3 Ave-Marias + Glória"
      },
      {
        step: 2,
        title: "Anúncio do Mistério",
        desc: "Antes de cada dezena, anuncia-se o Mistério do dia (Gozosos, Luminosos, Dolorosos ou Gloriosos) e o seu fruto espiritual, entregando as suas intenções.",
        prayers: "1 Mistério do Evangelho + Oferecimento"
      },
      {
        step: 3,
        title: "A Dezena Contemplativa",
        desc: "Na conta grande reza-se 1 Pai Nosso; nas dez contas pequenas, 10 Ave-Marias contemplando a passagem bíblica. Conclui-se com o Glória e a Jaculatória de Fátima.",
        prayers: "1 Pai Nosso + 10 Ave-Marias + Glória + Jaculatória"
      },
      {
        step: 4,
        title: "Conclusão e Salve Rainha",
        desc: "Ao terminar as 5 dezenas (50 Ave-Marias), encerra-se com a Salve Rainha e as Ladainhas, confiando a vida ao carinho maternal de Nossa Senhora.",
        prayers: "Salve Rainha + Ladainha + Sinal da Cruz"
      }
    ]
  },
  it: {
    title: "Anatomia del Santo Rosario",
    subtitle: "Guida passo dopo passo per pregare e contemplare i Misteri di Cristo con Maria",
    close: "Ho capito, inizia a pregare",
    steps: [
      {
        step: 1,
        title: "Inizio e Professione di Fede",
        desc: "Impugna il Crocifisso con riverenza, fa' il Segno della Croce e recita il Credo. Prega 1 Padre Nostro e 3 Ave Maria per chiedere l'accrescimento di Fede, Speranza e Carità.",
        prayers: "Crocifisso + 1 Padre Nostro + 3 Ave Maria + Gloria"
      },
      {
        step: 2,
        title: "Annuncio del Mistero",
        desc: "Prima di ogni decina viene annunciato il Mistero del giorno (Gaudiosi, Luminosi, Dolorosi o Gloriosi) e il suo frutto spirituale, affidando le intenzioni del cuore.",
        prayers: "1 Mistero Evangelico + Intenzione"
      },
      {
        step: 3,
        title: "La Decina Contemplativa",
        desc: "Sul grano grande prega il Padre Nostro; sui dieci grani piccoli, dieci Ave Maria meditando l'episodio evangelico. Concludi con il Gloria e la Giaculatoria di Fatima.",
        prayers: "1 Padre Nostro + 10 Ave Maria + Gloria + Giaculatoria"
      },
      {
        step: 4,
        title: "Conclusione e Salve Regina",
        desc: "Concluse le 5 decine (50 Ave Maria), corona la preghiera con la Salve Regina e le Litanie Lauretane, affidandoti alla protezione materna della Madonna.",
        prayers: "Salve Regina + Litanie + Segno della Croce"
      }
    ]
  },
  fr: {
    title: "Anatomie du Saint Rosaire",
    subtitle: "Guide pas à pas pour apprendre à prier et contempler les Mystères du Christ avec Marie",
    close: "Compris, commencer la prière",
    steps: [
      {
        step: 1,
        title: "Début et Profession de Foi",
        desc: "Tenez la Croix avec respect, faites le Signe de la Croix et récitez le Credo. Priez 1 Notre Père et 3 Je vous salue Marie pour demander la Foi, l'Espérance et la Charité.",
        prayers: "Crucifix + 1 Notre Père + 3 Je vous salue Marie + Gloire au Père"
      },
      {
        step: 2,
        title: "Annonce du Mystère",
        desc: "Avant chaque dizaine, annoncez le Mystère du jour (Joyeux, Lumineux, Douloureux ou Glorieux) et son fruit spirituel en offrant vos intentions.",
        prayers: "1 Mystère de l'Évangile + Offrande"
      },
      {
        step: 3,
        title: "La Dizaine Contemplative",
        desc: "Sur le gros grain, récitez le Notre Père ; sur les dix petits grains, dix Je vous salue Marie en méditant le passage biblique. Terminez par le Gloire au Père et la Prière de Fatima.",
        prayers: "1 Notre Père + 10 Je vous salue Marie + Gloire + Prière de Fatima"
      },
      {
        step: 4,
        title: "Clôture et Salve Regina",
        desc: "Après les 5 dizaines (50 Je vous salue Marie), concluez par le Salve Regina et les Litanies, vous confiant à la tendresse maternelle de la Vierge.",
        prayers: "Salve Regina + Litanies + Signe de la Croix"
      }
    ]
  },
  pl: {
    title: "Anatomia Różańca Świętego",
    subtitle: "Przewodnik krok po kroku, jak modlić się i rozważać Tajemnice Chrystusa z Maryją",
    close: "Rozumiem, rozpocznij modlitwę",
    steps: [
      {
        step: 1,
        title: "Początek i Wyznanie Wiary",
        desc: "Trzymając Krzyż z szacunkiem, uczyń Znak Krzyża i odmów Wierzę w Boga. Odmów 1 Ojcze nasz i 3 Zdrowaś Maryjo o pomnożenie Wiary, Nadziei i Miłości.",
        prayers: "Krzyżyk + 1 Ojcze nasz + 3 Zdrowaś Maryjo + Chwała Ojcu"
      },
      {
        step: 2,
        title: "Zapowiedź Tajemnicy",
        desc: "Przed każdą dziesiątką zapowiada się Tajemnicę dnia (Radosne, Światła, Bolesne lub Chwalebne) oraz jej owoc duchowy, powierzając intencje serca.",
        prayers: "1 Tajemnica Ewangelii + Intencja"
      },
      {
        step: 3,
        title: "Dziesiątka Kontemplacyjna",
        desc: "Na dużym paciorku odmów Ojcze nasz; na dziesięciu małych, dziesięć Zdrowaś Maryjo rozważając scenę biblijną. Zakończ Chwała Ojcu i Modlitwą Fatimską.",
        prayers: "1 Ojcze nasz + 10 Zdrowaś Maryjo + Chwała Ojcu + Modlitwa Fatimska"
      },
      {
        step: 4,
        title: "Zakończenie i Pod Twoją Obronę",
        desc: "Po 5 dziesiątkach (50 Zdrowaś Maryjo) zwieńcz modlitwę pieśnią Witaj Królowo (Salve Regina) oraz Litanią Loretańską, oddając się opiece Matki Bożej.",
        prayers: "Witaj Królowo + Litania Loretańska + Znak Krzyża"
      }
    ]
  },
  de: {
    title: "Anatomie des Heiligen Rosenkranzes",
    subtitle: "Schritt-für-Schritt-Anleitung zum Gebet und zur Betrachtung der Geheimnisse Christi mit Maria",
    close: "Verstanden, Gebet beginnen",
    steps: [
      {
        step: 1,
        title: "Eröffnung und Glaubensbekenntnis",
        desc: "Halte das Kreuz in Ehrfurcht, bezeichne dich mit dem Kreuzzeichen und bete das Apostolische Glaubensbekenntnis. Bete 1 Vaterunser und 3 Ave Maria um Glaube, Hoffnung und Liebe.",
        prayers: "Kruzifix + 1 Vaterunser + 3 Ave Maria + Ehre sei dem Vater"
      },
      {
        step: 2,
        title: "Geheimnis verkünden",
        desc: "Vor jedem Gesätz wird das Geheimnis des Tages (Freudenreich, Lichtreich, Schmerzhaft oder Glorreich) und seine geistliche Frucht genannt.",
        prayers: "1 Evangeliengeheimnis + Anliegen"
      },
      {
        step: 3,
        title: "Das betrachtende Gesätz",
        desc: "Bete auf der großen Perle 1 Vaterunser; auf den zehn kleinen Perlen zehn Ave Maria unter Betrachtung der Heilsgeschichte. Schließe mit dem Ehre sei dem Vater und dem Fatima-Gebet.",
        prayers: "1 Vaterunser + 10 Ave Maria + Ehre sei dem Vater + Fatima-Gebet"
      },
      {
        step: 4,
        title: "Abschluss und Salve Regina",
        desc: "Nach 5 Gesätzen (50 Ave Maria) kröne das Gebet mit dem Salve Regina und der Lauretanischen Litanei und vertraue dich dem Schutz Mariens an.",
        prayers: "Salve Regina + Litanei + Kreuzzeichen"
      }
    ]
  },
  tl: {
    title: "Anatomiya ng Santo Rosaryo",
    subtitle: "Hakbang-hakbang na gabay sa pagdarasal at pagninilay sa mga Misteryo ni Kristo kasama si Maria",
    close: "Naintindihan, simulan ang panalangin",
    steps: [
      {
        step: 1,
        title: "Pagsisimula at Pagpapahayag ng Pananampalataya",
        desc: "Hawakan ang Krusipijo nang may paggalang, mag-antanda ng Krus at dasalin ang Sumasampalataya. Magdasal ng 1 Ama Namin at 3 Aba Ginoong Maria para sa Pananampalataya, Pag-asa, at Pag-ibig.",
        prayers: "Krusipijo + 1 Ama Namin + 3 Aba Ginoong Maria + Luwalhati"
      },
      {
        step: 2,
        title: "Pagpapahayag ng Misteryo",
        desc: "Bago ang bawat dekada, ipinapahayag ang Misteryo ng araw (Tuwa, Liwanag, Hapis, o Luwalhati) at ang bunga nito, habang iniaalay ang iyong mga kahilingan.",
        prayers: "1 Misteryo ng Ebanghelyo + Pag-aalay"
      },
      {
        step: 3,
        title: "Ang Dekada ng Pagninilay",
        desc: "Sa malaking butil, dasalin ang Ama Namin; sa sampung maliliit na butil, sampung Aba Ginoong Maria habang nagninilay sa tagpo sa Bibliya. Magtapos sa Luwalhati at Panalangin ng Fatima.",
        prayers: "1 Ama Namin + 10 Aba Ginoong Maria + Luwalhati + Panalangin ng Fatima"
      },
      {
        step: 4,
        title: "Pangwakas at Aba Po Santa Mariang Reyna",
        desc: "Pagkatapos ng 5 dekada (50 Aba Ginoong Maria), tapusin ang panalangin sa Aba Po Santa Mariang Reyna at Litanya, na ipinagkakatiwala ang sarili sa mapagpalang kalinga ni Maria.",
        prayers: "Aba Po Santa Mariang Reyna + Litanya + Tanda ng Krus"
      }
    ]
  },
  hr: {
    title: "Struktura Svete Krunice",
    subtitle: "Vodič korak po korak za kontemplativnu molitvu",
    close: "Razumijem, započni molitvu",
    steps: [
      {
        step: 1,
        title: "Početak na Raspelu",
        desc: "Prekriži se i izmoli Vjerovanje držeći Raspelo. Zatim na prvom velikom zrnu izmoli Oče naš, na sljedeća tri mala zrna tri Zdravo Marije (za Vjeru, Ufanje i Ljubav) te Slava Ocu.",
        prayers: "Znak križa + Vjerovanje + 1 Oče naš + 3 Zdravo Marije + Slava Ocu"
      },
      {
        step: 2,
        title: "Najava Otajstva",
        desc: "Prije svake od 5 desetica najavi Otajstvo dana (Radosna, Žalosna, Slavna ili Otajstva Svjetla) i kratko razmatraj biblijski prizor.",
        prayers: "Kratko razmatranje i tiha nakana"
      },
      {
        step: 3,
        title: "Desetica Razmatranja",
        desc: "Na velikom zrnu izmoli jedan Oče naš, a na deset malih zrna deset Zdravo Marija razmatrajući otajstvo. Završi sa Slava Ocu i Fatimskom molitvom.",
        prayers: "1 Oče naš + 10 Zdravo Marija + Slava Ocu + Fatimska molitva"
      },
      {
        step: 4,
        title: "Završetak i Zdravo Kraljice",
        desc: "Nakon 5 desetica (50 Zdravo Marija) završi krunicu molitvom Zdravo Kraljice i Litanijama, predajući sebe Marijinoj majčinskoj zaštiti.",
        prayers: "Zdravo Kraljice + Litanije + Znak križa"
      }
    ]
  },
  id: {
    title: "Struktur Rosario Suci",
    subtitle: "Panduan langkah demi langkah untuk doa kontemplatif",
    close: "Mengerti, mulai berdoa",
    steps: [
      {
        step: 1,
        title: "Pembukaan pada Salib",
        desc: "Buat Tanda Salib dan daraskan Aku Percaya sambil memegang Salib. Kemudian pada manik besar pertama, doakan Bapa Kami; pada tiga manik kecil berikutnya, tiga Salam Maria (untuk Iman, Harapan, dan Kasih), lalu Kemuliaan.",
        prayers: "Tanda Salib + Aku Percaya + 1 Bapa Kami + 3 Salam Maria + Kemuliaan"
      },
      {
        step: 2,
        title: "Pengumuman Peristiwa",
        desc: "Sebelum masing-masing dari 5 dekade, sebutkan Peristiwa hari itu (Gembira, Sedih, Mulia, atau Terang) dan renungkan sejenak kutipan Kitab Suci.",
        prayers: "Renungan singkat dan intensi dalam hati"
      },
      {
        step: 3,
        title: "Dekade Perenungan",
        desc: "Pada manik besar doakan satu Bapa Kami, lalu pada sepuluh manik kecil doakan sepuluh Salam Maria sambil merenungkan peristiwa. Tutup dengan Kemuliaan dan Doa Fatima.",
        prayers: "1 Bapa Kami + 10 Salam Maria + Kemuliaan + Doa Fatima"
      },
      {
        step: 4,
        title: "Penutup dan Salam ya Ratu",
        desc: "Setelah 5 dekade (50 Salam Maria), tutup Rosario dengan doa Salam ya Ratu dan Litani, menyerahkan diri ke dalam perlindungan keibuan Maria.",
        prayers: "Salam ya Ratu + Litani + Tanda Salib"
      }
    ]
  },
  vi: {
    title: "Cấu trúc Chuỗi Mân Côi",
    subtitle: "Hướng dẫn từng bước để cầu nguyện chiêm niệm",
    close: "Đã hiểu, bắt đầu cầu nguyện",
    steps: [
      {
        step: 1,
        title: "Khởi đầu nơi Thánh Giá",
        desc: "Làm Dấu Thánh Giá và đọc Kinh Tin Kính khi cầm Thánh Giá. Sau đó đọc 1 Kinh Lạy Cha ở hạt lớn đầu tiên, 3 Kinh Kính Mừng ở ba hạt nhỏ tiếp theo (cầu Đức Tin, Đức Cậy, Đức Mến) và Kinh Sáng Danh.",
        prayers: "Dấu Thánh Giá + Kinh Tin Kính + 1 Lạy Cha + 3 Kính Mừng + Sáng Danh"
      },
      {
        step: 2,
        title: "Công bố Mầu nhiệm",
        desc: "Trước mỗi trong 5 chục, hãy xướng Mầu nhiệm trong ngày (Vui, Thương, Mừng hay Sáng) và suy niệm ngắn gọn biến cố Tin Mừng.",
        prayers: "Suy niệm ngắn và ý nguyện thầm lặng"
      },
      {
        step: 3,
        title: "Một Chục Suy niệm",
        desc: "Nơi hạt lớn đọc 1 Kinh Lạy Cha; nơi mười hạt nhỏ đọc 10 Kinh Kính Mừng trong khi suy niệm mầu nhiệm. Kết thúc với Kinh Sáng Danh và Kinh Fatima.",
        prayers: "1 Lạy Cha + 10 Kính Mừng + Sáng Danh + Kinh Fatima"
      },
      {
        step: 4,
        title: "Kết thúc và Kinh Lạy Nữ Vương",
        desc: "Sau 5 chục (50 Kinh Kính Mừng), kết thúc bằng Kinh Lạy Nữ Vương và Kinh Cầu Đức Bà, phó thác bản thân trong vòng tay từ mẫu của Mẹ Maria.",
        prayers: "Kinh Lạy Nữ Vương + Kinh Cầu + Dấu Thánh Giá"
      }
    ]
  },
  ko: {
    title: "거룩한 묵주기도의 구조",
    subtitle: "관상 기도를 위한 단계별 안내",
    close: "이해했습니다, 기도 시작하기",
    steps: [
      {
        step: 1,
        title: "십자가에서 시작",
        desc: "성호경을 긋고 십자가를 잡은 채 사도신경을 바칩니다. 이어 첫 큰 알에서 주님의 기도를, 다음 세 작은 알에서 성모송 세 번(믿음·희망·사랑)을 바치고 영광송을 바칩니다.",
        prayers: "성호경 + 사도신경 + 주님의 기도 1번 + 성모송 3번 + 영광송"
      },
      {
        step: 2,
        title: "신비 묵상 선언",
        desc: "다섯 단 각각을 시작하기 전에 오늘의 신비(환희·고통·영광·빛)를 선언하고 복음 장면을 잠시 묵상합니다.",
        prayers: "짧은 묵상과 마음속 지향"
      },
      {
        step: 3,
        title: "묵상의 한 단",
        desc: "큰 알에서 주님의 기도를 바치고, 열 개의 작은 알에서 신비를 묵상하며 성모송 열 번을 바칩니다. 영광송과 구원의 기도(파티마 기도)로 마칩니다.",
        prayers: "주님의 기도 1번 + 성모송 10번 + 영광송 + 구원의 기도"
      },
      {
        step: 4,
        title: "마침과 성모 찬송(Salve Regina)",
        desc: "다섯 단(성모송 50번)을 마친 뒤 성모 찬송과 성모 호칭 기도로 기도를 맺으며 마리아의 어머니 같은 보호 아래 자신을 봉헌합니다.",
        prayers: "성모 찬송 + 성모 호칭 기도 + 성호경"
      }
    ]
  },
  ml: {
    title: "പരിശുദ്ധ ജപമാലയുടെ ഘടന",
    subtitle: "ധ്യാനപ്രാർത്ഥനയ്ക്കുള്ള ഘട്ടം ഘട്ടമായുള്ള വഴികാട്ടി",
    close: "മനസ്സിലായി, പ്രാർത്ഥന ആരംഭിക്കുക",
    steps: [
      {
        step: 1,
        title: "കുരിശിൽ നിന്നുള്ള ആരംഭം",
        desc: "കുരിശുവരച്ച് കുരിശുരൂപം പിടിച്ചുകൊണ്ട് വിശ്വാസപ്രമാണം ചൊല്ലുക. തുടർന്ന് ആദ്യത്തെ വലിയ മണിയിൽ സ്വർഗ്ഗസ്ഥനായ പിതാവേ എന്ന പ്രാർത്ഥനയും അടുത്ത മൂന്ന് ചെറിയ മണികളിൽ വിശ്വാസ-ശരണ-സ്നേഹങ്ങൾക്കായി മൂന്ന് നന്മ നിറഞ്ഞ മറിയവും പിന്നെ ത്രിത്വസ്തുതിയും ചൊല്ലുക.",
        prayers: "കുരിശടയാളം + വിശ്വാസപ്രമാണം + 1 സ്വർഗ്ഗസ്ഥനായ + 3 നന്മ നിറഞ്ഞ + ത്രിത്വസ്തുതി"
      },
      {
        step: 2,
        title: "രഹസ്യത്തിന്റെ പ്രഖ്യാപനം",
        desc: "5 ദശകങ്ങളിൽ ഓരോന്നിനും മുൻപായി അന്നത്തെ രഹസ്യം (സന്തോഷം, ദുഃഖം, മഹിമ അല്ലെങ്കിൽ പ്രകാശം) പ്രഖ്യാപിച്ച് സുവിശേഷഭാഗം ധ്യാനിക്കുക.",
        prayers: "ഹ്രസ്വമായ ധ്യാനവും നിശബ്ദ നിയോഗവും"
      },
      {
        step: 3,
        title: "ധ്യാനത്തിന്റെ ഒരു ദശകം",
        desc: "വലിയ മണിയിൽ ഒരു സ്വർഗ്ഗസ്ഥനായ പിതാവേ എന്ന പ്രാർത്ഥനയും പത്ത് ചെറിയ മണികളിൽ രഹസ്യം ധ്യാനിച്ചുകൊണ്ട് പത്ത് നന്മ നിറഞ്ഞ മറിയവും ചൊല്ലുക. ത്രിത്വസ്തുതിയും ഫാത്തിമ പ്രാർത്ഥനയും ചൊല്ലി അവസാനിപ്പിക്കുക.",
        prayers: "1 സ്വർഗ്ഗസ്ഥനായ + 10 നന്മ നിറഞ്ഞ + ത്രിത്വസ്തുതി + ഫാത്തിമ പ്രാർത്ഥന"
      },
      {
        step: 4,
        title: "സമാപനവും പരിശുദ്ധ രാജ്ഞിയും",
        desc: "5 ദശകങ്ങൾ (50 നന്മ നിറഞ്ഞ മറിയം) പൂർത്തിയായ ശേഷം പരിശുദ്ധ രാജ്ഞി എന്ന പ്രാർത്ഥനയും ലുത്തിനിയയും ചൊല്ലി മറിയത്തിന്റെ മാതൃസംരക്ഷണത്തിൽ സ്വയം സമർപ്പിക്കുക.",
        prayers: "പരിശുദ്ധ രാജ്ഞി + ലുത്തിനിയ + കുരിശടയാളം"
      }
    ]
  },
  sw: {
    title: "Muundo wa Rozari Takatifu",
    subtitle: "Mwongozo wa hatua kwa hatua kwa sala ya kutafakari",
    close: "Nimeelewa, anza kusali",
    steps: [
      {
        step: 1,
        title: "Mwanzo kwenye Msalaba",
        desc: "Fanya Ishara ya Msalaba na usali Nasadiki kwa Mungu ukiwa umeshika Msalaba. Kisha kwenye punje kubwa ya kwanza sali Baba Yetu, kwenye punje tatu ndogo zinazofuata Salamu Maria tatu (kwa Imani, Matumaini, na Mapendo), na Atukuzwe Baba.",
        prayers: "Ishara ya Msalaba + Nasadiki + 1 Baba Yetu + 3 Salamu Maria + Atukuzwe"
      },
      {
        step: 2,
        title: "Tangazo la Fumbo",
        desc: "Kabla ya kila fungu kati ya matano, taja Fumbo la siku (Furaha, Uchungu, Utukufu au Mwanga) na utafakari kwa ufupi tukio la Injili.",
        prayers: "Tafakari fupi na nia ya moyoni"
      },
      {
        step: 3,
        title: "Fungu la Tafakari",
        desc: "Kwenye punje kubwa sali Baba Yetu moja; kwenye punje kumi ndogo sali Salamu Maria kumi ukitafakari fumbo. Malizia kwa Atukuzwe Baba na Sala ya Fatima.",
        prayers: "1 Baba Yetu + 10 Salamu Maria + Atukuzwe + Sala ya Fatima"
      },
      {
        step: 4,
        title: "Mwisho na Salamu Malkia",
        desc: "Baada ya mafungu 5 (Salamu Maria 50), malizia kwa Salamu Malkia na Litania, ukijikabidhi chini ya ulinzi wa kimama wa Maria.",
        prayers: "Salamu Malkia + Litania + Ishara ya Msalaba"
      }
    ]
  },
  ht: {
    title: "Estrikti Chaplè Sen an",
    subtitle: "Gid etap pa etap pou lapriyè kontanplatif",
    close: "Mwen konprann, kòmanse priye",
    steps: [
      {
        step: 1,
        title: "Kòmansman sou Krisifi a",
        desc: "Fè Siy Lakwa epi resite Mwen Kwè nan Bondye pandan w kenbe Krisifi a. Apre sa sou premye gwo grenn nan di Papa Nou, sou twa ti grenn ki vin apre yo di twa Bonjou Mari (pou Lafwa, Esperans ak Charite), epi Glwa pou Papa a.",
        prayers: "Siy Lakwa + Mwen Kwè + 1 Papa Nou + 3 Bonjou Mari + Glwa pou Papa a"
      },
      {
        step: 2,
        title: "Anons Mistè a",
        desc: "Anvan chak nan 5 dizèn yo, anonse Mistè jounen an (Lajwa, Doulè, Glwa oswa Limyè) epi medite yon ti moman sou sèn Levanjil la.",
        prayers: "Ti meditasyon ak entansyon an silans"
      },
      {
        step: 3,
        title: "Dizèn Meditasyon an",
        desc: "Sou gwo grenn nan di yon Papa Nou; sou dis ti grenn yo di dis Bonjou Mari pandan w ap medite mistè a. Fini ak Glwa pou Papa a ak Lapriyè Fatima a.",
        prayers: "1 Papa Nou + 10 Bonjou Mari + Glwa pou Papa a + Lapriyè Fatima"
      },
      {
        step: 4,
        title: "Konklizyon ak Salye Rèn nan",
        desc: "Apre 5 dizèn (50 Bonjou Mari), fini ak lapriyè Salye Rèn nan ak Litani yo, pandan w ap konfye tèt ou nan pwoteksyon matènèl Mari.",
        prayers: "Salye Rèn nan + Litani + Siy Lakwa"
      }
    ]
  },
  la: {
    title: "Structura Sanctissimi Rosarii",
    subtitle: "Dux gradatim ad Mysteria Christi cum Maria oranda et contemplanda",
    close: "Intellexi, incipe orare",
    steps: [
      {
        step: 1,
        title: "Initium et Professio Fidei",
        desc: "Tene Crucifixum reverenter, signa te Signo Crucis et recita Symbolum Apostolorum. Deinde dic unum Pater Noster, tres Ave Maria pro augmento Fidei, Spei et Caritatis, ac Gloria Patri.",
        prayers: "Signum Crucis + Credo + 1 Pater Noster + 3 Ave Maria + Gloria Patri"
      },
      {
        step: 2,
        title: "Annuntiatio Mysterii",
        desc: "Ante unamquamque decadem annuntia Mysterium diei (Gaudii, Lucis, Doloris vel Gloriae) eiusque fructum spiritualem, intentionem cordis tui Deo offerens.",
        prayers: "1 Mysterium Evangelii + Oblatio"
      },
      {
        step: 3,
        title: "Decas Contemplativa",
        desc: "In grano maiore recita Pater Noster; in decem granis minoribus recita decem Ave Maria scaenam evangelicam meditando. Conclude cum Gloria Patri et Oratione Fatimae.",
        prayers: "1 Pater Noster + 10 Ave Maria + Gloria Patri + Oratio Fatimae"
      },
      {
        step: 4,
        title: "Corona et Salve Regina",
        desc: "Post quinque decades (quinquaginta Ave Maria), corona orationem tuam per Salve Regina et Litanias Lauretanas, vitam tuam materno tutelae Virginis Mariae committens.",
        prayers: "Salve Regina + Litaniae + Signum Crucis"
      }
    ]
  }
};

export const MYSTERY_MEDITATIONS: Record<string, Array<Record<string, string>>> = {
  joyful: [
    {
      es: "Lc 1, 38: «He aquí la esclava del Señor; hágase en mí según tu palabra». María acoge en silencio y humildad la voluntad del Padre.",
      en: "Lk 1:38: «Behold the handmaid of the Lord; be it done to me according to your word». Mary accepts God's holy will in silent humility.",
      pt: "Lc 1, 38: «Eis a serva do Senhor; faça-se em mim segundo a tua palavra». Maria acolhe em silêncio a vontade de Deus.",
      it: "Lc 1, 38: «Ecco la serva del Signore: avvenga per me secondo la tua parola». Maria accoglie con umiltà il disegno del Padre.",
      fr: "Lc 1, 38 : «Voici la servante du Seigneur ; qu'il me soit fait selon ta parole». Marie s'abandonne avec foi à la volonté du Père.",
      pl: "Łk 1, 38: «Oto ja służebnica Pańska, niech mi się stanie według słowa twego». Maryja przyjmuje wolę Bożą w pokorze.",
      de: "Lk 1, 38: «Siehe, ich bin die Magd des Herrn; mir geschehe nach deinem Wort». Maria nimmt Gottes Willen in Demut an.",
      tl: "Lc 1:38: «Narito ang alipin ng Panginoon; mangyari nawa sa akin ayon sa iyong salita». Buong kababaang-loob na tinanggap ni Maria ang kalooban ng Ama.",
      hr: "Lk 1, 38: «Evo službenice Gospodnje, neka mi bude po tvojoj riječi!» Marija u poniznoj tišini prihvaća Očevu volju.",
      id: "Luk 1:38: «Sesungguhnya aku ini adalah hamba Tuhan; jadilah padaku menurut perkataanmu itu». Maria menerima kehendak Bapa dalam kerendahan hati.",
      vi: "Lc 1, 38: «Vâng, tôi đây là nữ tỳ của Chúa, xin Chúa cứ làm cho tôi như lời sứ thần nói». Đức Maria khiêm tốn vâng phục thánh ý Chúa Cha.",
      ko: "루카 1,38: «보십시오, 저는 주님의 종입니다. 말씀하신 대로 저에게 이루어지기를 바랍니다». 마리아는 침묵과 겸손으로 아버지의 뜻을 받아들입니다.",
      ml: "ലൂക്കാ 1:38: «ഇതാ കർത്താവിന്റെ ദാസി; നിന്റെ വാക്ക് എന്നിൽ നിറവേറട്ടെ». മറിയം എളിമയോടെ ദൈവഹിതം സ്വീകരിക്കുന്നു.",
      sw: "Lk 1:38: «Tazama, mimi ni mjakazi wa Bwana; na iwe kwangu kama ulivyosema». Maria anapokea mapenzi ya Baba kwa unyenyekevu.",
      ht: "Lik 1:38: «Men sèvant Granmèt la; se pou sa fèt pou mwen jan ou di a». Mari aksepte volonte Papa a ak imilite.",
      la: "Lc 1, 38: «Ecce ancilla Domini; fiat mihi secundum verbum tuum». Maria voluntatem Patris in silentio et humilitate suscipit."
    },
    {
      es: "Lc 1, 41: «Al oír Isabel el saludo de María, la criatura saltó en su vientre». La caridad fraterna sale con prontitud al encuentro del prójimo.",
      en: "Lk 1:41: «When Elizabeth heard Mary's greeting, the infant leaped in her womb». Love hastens promptly to serve those in need.",
      pt: "Lc 1, 41: «Quando Isabel ouviu a saudação de Maria, a criança saltou no seu ventre». A caridade vai com presteza ao encontro do irmão.",
      it: "Lc 1, 41: «Appena Elisabetta ebbe udito il saluto di Maria, il bambino sussultò nel suo grembo». La carità si fa servizio sollecito.",
      fr: "Lc 1, 41 : «Dès qu'Élisabeth entendit la salutation de Marie, l'enfant tressaillit en elle». La charité fraternelle court servir le prochain.",
      pl: "Łk 1, 41: «Gdy Elżbieta usłyszała pozdrowienie Maryi, poruszyło się dzieciątko w jej łonie». Miłość spieszy z pomocą bliźniemu.",
      de: "Lk 1, 41: «Als Elisabet den Gruß Marias hörte, hüpfte das Kind in ihrem Leib». Wahre Nächstenliebe eilt herbei, um zu dienen.",
      tl: "Lc 1:41: «Nang marinig ni Elisabet ang bati ni Maria, lumundag ang sanggol sa kanyang sinapupunan». Ang pag-ibig sa kapwa ay nagmamadaling maglingkod.",
      hr: "Lk 1, 41: «Čim Elizabeta začu Marijin pozdrav, zaigra joj čedo u utrobi». Bratska ljubav spremno hita u susret bližnjemu.",
      id: "Luk 1:41: «Ketika Elisabet mendengar salam Maria, melonjaklah anak yang di dalam rahimnya». Kasih persaudaraan bergegas melayani sesama.",
      vi: "Lc 1, 41: «Bà Êlisabét vừa nghe tiếng bà Maria chào, thì đứa con trong bụng nhảy lên». Đức ái huynh đệ vội vã lên đường phục vụ tha nhân.",
      ko: "루카 1,41: «엘리사벳이 마리아의 인사말을 들었을 때 그 태아 안에서 아기가 뛰놀았다». 사랑은 서둘러 이웃을 섬기러 갑니다.",
      ml: "ലൂക്കാ 1:41: «മറിയത്തിന്റെ അഭിവാദനം കേട്ടപ്പോൾ എലിസബത്തിന്റെ ഉദരത്തിലെ ശിശു കുതിച്ചുചാടി». പരസ്നേഹം ശുശ്രൂഷയ്ക്കായി വേഗത്തിൽ പുറപ്പെടുന്നു.",
      sw: "Lk 1:41: «Elisabeti aliposikia salamu ya Maria, mtoto aliruka tumboni mwake». Upendo wa kindugu unaharakisha kumhudumia jirani.",
      ht: "Lik 1:41: «Lè Elizabèt tande Mari salye l, ti bebe a sote nan vant li». Charite frè ak sè kouri al ede moun ki nan bezwen.",
      la: "Lc 1, 41: «Ut audivit salutationem Mariae Elisabeth, exsultavit infans in utero eius». Caritas fraterna cum festinatione ad proximum ministrandum properat."
    },
    {
      es: "Lc 2, 7: «Lo envolvió en pañales y lo acostó en un pesebre». Dios se despoja de su gloria terrenal para nacer en la pobreza de nuestro corazón.",
      en: "Lk 2:7: «She wrapped him in swaddling clothes and laid him in a manger». God enters poverty so that we might become rich in grace.",
      pt: "Lc 2, 7: «Envolveu-o em panos e deitou-o numa manjedoura». Deus se faz pobre para nascer no íntimo de nossa alma.",
      it: "Lc 2, 7: «Lo avvolse in fasce e lo pose in una mangiatoia». Dio sceglie la povertà per donarci la vera ricchezza.",
      fr: "Lc 2, 7 : «Elle l'emmaillota et le coucha dans une crèche». Dieu se fait humble et pauvre pour combler nos cœurs.",
      pl: "Łk 2, 7: «Owinęła Go w pieluszki i położyła w żłobie». Bóg staje się ubogi, aby nas ubogacić swą łaską.",
      de: "Lk 2, 7: «Sie wickelte ihn in Windeln und legte ihn in eine Krippe». Gott wird arm, um unsere Herzen mit Seiner Gnade zu erfüllen.",
      tl: "Lc 2:7: «Binalot niya ito ng lampin at inihiga sa sabsaban». Naging dukha ang Diyos upang tayo ay mapuspos ng Kanyang biyaya.",
      hr: "Lk 2, 7: «Povi ga i položi u jasle». Bog se odriče zemaljske slave da se rodi u siromaštvu našega srca.",
      id: "Luk 2:7: «Ia membungkusnya dengan lampin dan membaringkannya di dalam palungan». Allah menjadi miskin agar hati kita kaya oleh rahmat-Nya.",
      vi: "Lc 2, 7: «Bà lấy tã bọc con, rồi đặt nằm trong máng cỏ». Thiên Chúa trở nên nghèo khó để sinh ra trong tâm hồn chúng ta.",
      ko: "루카 2,7: «아기를 포대기에 싸서 구유에 뉘었다». 하느님께서는 우리 마음에 은총을 채우시려고 가난을 택하십니다.",
      ml: "ലൂക്കാ 2:7: «അവൾ ശിശുവിനെ പിള്ളത്തുണിയിൽ പൊതിഞ്ഞ് പുൽത്തൊട്ടിയിൽ കിടത്തി». നമ്മെ കൃപയാൽ സമ്പന്നരാക്കാൻ ദൈവം ദാരിദ്ര്യം തിരഞ്ഞെടുക്കുന്നു.",
      sw: "Lk 2:7: «Akamvika nguo za kitoto, akamlaza horini». Mungu anashiriki umaskini ili atutajirishe kwa neema yake.",
      ht: "Lik 2:7: «Li vlope l nan twal, li mete l kouche nan yon manjwa». Bondye vin pòv pou l ka ranpli kè nou ak gras li.",
      la: "Lc 2, 7: «Pannis eum involvit et reclinavit eum in praesepio». Deus paupertatem eligit ut nos gratia sua ditemus."
    },
    {
      es: "Lc 2, 22: «Llevaron a Jesús a Jerusalén para presentarlo al Señor». Consagración, obediencia filial y pureza de vida ofrecida al Padre.",
      en: "Lk 2:22: «They brought Jesus up to Jerusalem to present him to the Lord». Total surrender, filial obedience, and purity of heart.",
      pt: "Lc 2, 22: «Levaram Jesus a Jerusalém para apresentá-lo ao Senhor». Consagração total e obediência filial a Deus.",
      it: "Lc 2, 22: «Portarono il bambino a Gerusalemme per presentarlo al Signore». Offerta e consacrazione di sé nell'obbedienza.",
      fr: "Lc 2, 22 : «Ils amenèrent Jésus à Jérusalem pour le présenter au Seigneur». Offrande totale et fidélité à la volonté divine.",
      pl: "Łk 2, 22: «Przynieśli Dzieciątko do Jerozolimy, aby Je przedstawić Panu». Ofiarowanie i posłuszeństwo woli Bożej.",
      de: "Lk 2, 22: «Sie brachten Jesus nach Jerusalem hinauf, um ihn dem Herrn darzustellen». Weihe des Lebens und kindlicher Gehorsam.",
      tl: "Lc 2:22: «Dinala nila si Jesus sa Jerusalem upang iharap sa Panginoon». Buong pusong pag-aalay, pagsunod, at kadalisayan ng buhay.",
      hr: "Lk 2, 22: «Doniješe ga u Jeruzalem da ga prikažu Gospodinu». Posvećenje, sinovska poslušnost i čistoća srca pred Ocem.",
      id: "Luk 2:22: «Mereka membawa Yesus ke Yerusalem untuk menyerahkan-Nya kepada Tuhan». Penyerahan diri, ketaatan bakti, dan kemurnian hati.",
      vi: "Lc 2, 22: «Ông bà đem Con lên Giêrusalem để tiến dâng cho Chúa». Sự hiến dâng trọn vẹn, vâng phục thảo hiếu và lòng thanh khiết.",
      ko: "루카 2,22: «예수님을 주님께 바치려고 예루살렘으로 데리고 올라갔다». 온전한 봉헌과 자녀다운 순명, 마음의 순결을 바칩니다.",
      ml: "ലൂക്കാ 2:22: «കർത്താവിന് സമർപ്പിക്കാനായി അവർ യേശുവിനെ ജറുസലേമിലേക്ക് കൊണ്ടുപോയി». പൂർണ്ണ സമർപ്പണവും അനുസരണയും ഹൃദയശുദ്ധിയും.",
      sw: "Lk 2:22: «Wakamleta Yesu Yerusalemu ili wamweke wakfu kwa Bwana». Kujitoa kikamilifu, utii wa mwana, na usafi wa moyo.",
      ht: "Lik 2:22: «Yo mennen Jezi Jerizalèm pou prezante l bay Granmèt la». Konsakrasyon total, obeyisans ak kè pwòp pou Bondye.",
      la: "Lc 2, 22: «Tulerunt Iesum in Ierusalem, ut sisterent eum Domino». Consecratio totalis, oboedientia filialis et puritas cordis Patri oblata."
    },
    {
      es: "Lc 2, 49: «¿No sabíais que debo ocuparme de las cosas de mi Padre?». Buscar la comunión con Cristo por encima de cualquier afán temporal.",
      en: "Lk 2:49: «Did you not know that I must be in my Father's house?». Seeking Christ above all worldly cares and finding joy in Him.",
      pt: "Lc 2, 49: «Não sabíeis que me cumpre estar na casa de meu Pai?». Buscar a Cristo acima de qualquer preocupação deste mundo.",
      it: "Lc 2, 49: «Non sapevate che io devo occuparmi delle cose del Padre mio?». Cercare sempre la presenza del Signore con gioia.",
      fr: "Lc 2, 49 : «Ne saviez-vous pas qu'il me faut être aux affaires de mon Père ?». Chercher Jésus par-dessus tout souci éphémère.",
      pl: "Łk 2, 49: «Czy nie wiedzieliście, że powinienem być w tym, co należy do mego Ojca?». Szukanie Chrystusa ponad wszystko inne.",
      de: "Lk 2, 49: «Wusstet ihr nicht, dass ich in dem sein muss, was meinem Vater gehört?». Christus über alle weltlichen Sorgen hinaus suchen.",
      tl: "Lc 2:49: «Hindi ba ninyo nalalaman na dapat akong nasa bahay ng aking Ama?». Paghahanap kay Kristo nang higit sa anumang alalahanin sa mundo.",
      hr: "Lk 2, 49: «Zar niste znali da mi je biti u onome što je Oca mojega?». Tražiti Krista iznad svake prolazne brige.",
      id: "Luk 2:49: «Tidakkah kamu tahu, bahwa Aku harus berada di dalam rumah Bapa-Ku?». Mencari Kristus di atas segala kekhawatiran duniawi.",
      vi: "Lc 2, 49: «Cha mẹ không biết là con có bổn phận ở nhà của Cha con sao?». Tìm kiếm Chúa Kitô trên mọi âu lo trần thế.",
      ko: "루카 2,49: «저는 제 아버지의 집에 있어야 하는 줄을 모르셨습니까?». 세상의 모든 염려보다 그리스도를 먼저 찾습니다.",
      ml: "ലൂക്കാ 2:49: «ഞാൻ എന്റെ പിതാവിന്റെ കാര്യങ്ങളിൽ വ്യാപൃതനായിരിക്കേണ്ടതാണെന്ന് നിങ്ങൾ അറിഞ്ഞില്ലേ?». എല്ലാ ലൗകിക ചിന്തകൾക്കും ഉപരിയായി ക്രിസ്തുവിനെ തേടുക.",
      sw: "Lk 2:49: «Hamkujua ya kuwa imenipasa kuwamo katika nyumba ya Baba yangu?». Kumtafuta Kristo kuliko mahangaiko yote ya dunia.",
      ht: "Lik 2:49: «Èske nou pa t konnen mwen dwe okipe zafè Papa mwen?». Chèche Jezi anvan tout sousi ki nan lemonn.",
      la: "Lc 2, 49: «Nesciebatis quia in his quae Patris mei sunt oportet me esse?». Communionem cum Christo super omnes curas saeculi quaerere."
    }
  ],
  sorrowful: [
    {
      es: "Lc 22, 42: «Padre, si quieres, aparta de mí este cáliz; pero no se haga mi voluntad, sino la tuya». Contrición sincera y abandono en la prueba.",
      en: "Lk 22:42: «Father, if you are willing, remove this chalice; yet not my will, but yours be done». Heartfelt sorrow and trust in times of trial.",
      pt: "Lc 22, 42: «Pai, se queres, afasta de mim este cálice; contudo, não se faça a minha vontade, mas a tua». Contrição e entrega confiante.",
      it: "Lc 22, 42: «Padre, se vuoi, allontana da me questo calice! Tuttavia non sia fatta la mia, ma la tua volontà». Contrizione e abbandono filiale.",
      fr: "Lc 22, 42 : «Père, si tu le veux, éloigne de moi cette coupe ; cependant, que ma volonté ne se fasse pas, mais la tienne». Contrition et confiance.",
      pl: "Łk 22, 42: «Ojcze, jeśli chcesz, zabierz ode Mnie ten kielich! Wszakże nie moja wola, lecz Twoja niech się stanie!». Żal za grzechy i ufność.",
      de: "Lk 22, 42: «Vater, wenn du willst, nimm diesen Kelch von mir! Aber nicht mein, sondern dein Wille geschehe». Reue und vertrauensvolle Hingabe.",
      tl: "Lc 22:42: «Ama, kung nais mo, ilayo mo sa akin ang kopang ito; gayunman, huwag ang kalooban ko, kundi ang iyo ang masunod». Taos-pusong pagsisisi.",
      hr: "Lk 22, 42: «Oče, ako hoćeš, otkloni ovu čašu od mene! Ali ne moja volja, nego tvoja neka bude!» Iskreno kajanje i predanje u kušnji.",
      id: "Luk 22:42: «Ya Bapa-Ku, jikalau Engkau berkenan, ambillah cawan ini daripada-Ku; tetapi bukanlah kehendak-Ku, melainkan kehendak-Mulah yang terjadi». Penyesalan tulus dan berserah.",
      vi: "Lc 22, 42: «Lạy Cha, nếu Cha muốn, xin cất chén này xa con. Tuy vậy, xin đừng theo ý con, mà xin theo ý Cha». Lòng ăn năn và phó thác trong thử thách.",
      ko: "루카 22,42: «아버지, 원하시면 이 잔을 저에게서 거두어 주십시오. 그러나 제 뜻이 아니라 아버지의 뜻이 이루어지게 하십시오». 진심 어린 통회와 의탁.",
      ml: "ലൂക്കാ 22:42: «പിതാവേ, അങ്ങേയ്ക്ക് ഇഷ്ടമാണെങ്കിൽ ഈ പാനപാത്രം എന്നിൽ നിന്ന് അകറ്റണമേ; എങ്കിലും എന്റെ ഇഷ്ടമല്ല, അങ്ങയുടെ ഇഷ്ടം നിറവേറട്ടെ». ആത്മാർത്ഥമായ അനുതാപം.",
      sw: "Lk 22:42: «Baba, ikiwa ni mapenzi yako, uniondolee kikombe hiki; walakini si mapenzi yangu, bali yako yatendeke». Toba ya kweli na kumtumaini Mungu.",
      ht: "Lik 22:42: «Papa, si ou vle, wete kalis sa a lwen mwen; men se pa volonte pa m pou ki fèt, se pa w la». Repantans sensè ak konfyans.",
      la: "Lc 22, 42: «Pater, si vis, transfer calicem istum a me; verumtamen non mea voluntas, sed tua fiat». Sincera contritio et fidentia in tentatione."
    },
    {
      es: "Jn 19, 1: «Pilato tomó entonces a Jesús y mandó azotarlo». Mortificación interior, pureza y fortaleza ante los dolores del cuerpo.",
      en: "Jn 19:1: «Then Pilate took Jesus and had him scourged». Spiritual mortification, purity, and patient endurance in physical suffering.",
      pt: "Jo 19, 1: «Pilatos mandou flagelar a Jesus». Mortificação interior, pureza e paciência no sofrimento físico.",
      it: "Gv 19, 1: «Pilato fece prendere Gesù e lo fece flagellare». Mortificazione, purezza e fortezza nelle sofferenze.",
      fr: "Jn 19, 1 : «Alors Pilate fit saisir Jésus pour le faire flageller». Pureté, pénitence et patience dans la souffrance.",
      pl: "J 19, 1: «Wówczas Piłat wziął Jezusa i kazał Go ubiczować». Czystość, opanowanie zmysłów i męstwo w cierpieniu.",
      de: "Joh 19, 1: «Daraufhin ließ Pilatus Jesus geißeln». Reinheit des Herzens und Geduld in körperlichen Leiden.",
      tl: "Jn 19:1: «Kinuha ni Pilato si Jesus at ipinagapos upang hagupitin». Kadalisayan, pagtitimpi, at katatagan sa pagtitiis.",
      hr: "Iv 19, 1: «Tada Pilat uze i izbičeva Isusa». Unutarnje mrtvljenje, čistoća i jakost u tjelesnim bolima.",
      id: "Yoh 19:1: «Lalu Pilatus mengambil Yesus dan menyuruh menyesah Dia». Mati raga batin, kemurnian, dan ketabahan dalam derita.",
      vi: "Ga 19, 1: «Bấy giờ ông Philatô truyền đem Đức Giêsu đi đánh đòn». Sự hãm mình, đức trong sạch và lòng kiên nhẫn khi đau khổ.",
      ko: "요한 19,1: «그때 빌라도는 예수님을 데려다가 채찍질을 하게 하였다». 마음의 극기와 정결, 육체의 고통을 견디는 인내.",
      ml: "യോഹ 19:1: «പീലാത്തോസ് യേശുവിനെ പിടിച്ച് ചമ്മട്ടികൊണ്ട് അടിപ്പിച്ചു». ആത്മസംയമനവും വിശുദ്ധിയും സഹനത്തിലെ ക്ഷമയും.",
      sw: "Yn 19:1: «Ndipo Pilato akamtwaa Yesu, akampiga mijeledi». Kujikana nafsini, usafi wa moyo, na uvumilivu katika mateso.",
      ht: "Jan 19:1: «Lè sa a Pilat pran Jezi, li fè bat li ak fwèt». Mortifikasyon, pite kè ak pasyans nan soufrans.",
      la: "Io 19, 1: «Tunc ergo apprehendit Pilatus Iesum et flagellavit». Mortificatio interior, puritas et fortitudo in doloribus corporis."
    },
    {
      es: "Mt 27, 29: «Trenzaron una corona de espinas y se la pusieron en la cabeza». Humildad de pensamiento frente a las burlas y el orgullo humano.",
      en: "Mt 27:29: «Platting a crown of thorns, they put it upon his head». Moral courage and humility against pride and ridicule.",
      pt: "Mt 27, 29: «Teceram uma coroa de espinhos e puseram-lha na cabeça». Humildade de pensamentos diante do orgulho mundano.",
      it: "Mt 27, 29: «Intrecciata una corona di spine, gliela posero sul capo». Umiltà e coraggio morale contro la superbia.",
      fr: "Mt 27, 29 : «Tressant une couronne d'épines, ils la posèrent sur sa tête». Humilité de l'esprit et victoire sur l'orgueil.",
      pl: "Mt 27, 29: «Uplótłszy wieniec z ciernia włożyli Mu na głowę». Pokora umysłu i odwaga moralna wobec ludzkiej pychy.",
      de: "Mt 27, 29: «Sie flochten eine Krone aus Dornen und setzten sie ihm auf das Haupt». Demut des Geistes gegenüber weltlichem Spott.",
      tl: "Mt 27:29: «Kumuha sila ng mga tinik, ginawang korona, at ipinutong sa kanyang ulo». Pagpapakumbaba ng isip laban sa kapalaluan.",
      hr: "Mt 27, 29: «Spletoše vijenac od trnja i staviše mu na glavu». Poniznost misli naspram poruga i ljudske oholosti.",
      id: "Mat 27:29: «Mereka menganyam sebuah mahkota duri dan menaruhnya di atas kepala-Nya». Kerendahan hati menghadapi ejekan dan kesombongan.",
      vi: "Mt 27, 29: «Họ kết một vòng gai làm vương miện đặt lên đầu Người». Sự khiêm nhường trong tư tưởng trước mọi nhạo báng và kiêu ngạo.",
      ko: "마태 27,29: «가시나무로 관을 엮어 그분 머리에 씌웠다». 세상의 조롱과 교만 앞에서의 겸손과 영적 용기.",
      ml: "മത്താ 27:29: «അവർ മുൾക്കിരീടം മെടഞ്ഞ് അവിടുത്തെ ശിരസ്സിൽ വച്ചു». അഹങ്കാരത്തിനും പരിഹാസത്തിനും എതിരെയുള്ള വിനയം.",
      sw: "Mt 27:29: «Wakasokota taji ya miiba, wakaiweka juu ya kichwa chake». Unyenyekevu wa akili mbele ya dhihaka na kiburi.",
      ht: "Mat 27:29: «Yo trese yon kouwòn pikan, yo mete l sou tèt li». Imilite lespri devan mokri ak ògèy lèzòm.",
      la: "Mt 27, 29: «Plectentes coronam de spinis posuerunt super caput eius». Humilitas mentis contra irrisiones et superbiam humanam."
    },
    {
      es: "Jn 19, 17: «Cargando con su cruz, salió hacia el Calvario». Paciencia cotidiana para abrazar nuestras fatigas y sufrimientos con Cristo.",
      en: "Jn 19:17: «Bearing his own cross, he went forth to Calvary». Patient endurance in embracing our daily crosses united to Jesus.",
      pt: "Jo 19, 17: «Carregando a sua cruz, saiu para o Calvário». Paciência cotidiana para abraçar as nossas cruzes com Cristo.",
      it: "Gv 19, 17: «Portando la croce, si avviò verso il Calvario». Pazienza quotidiana nell'abbracciare la croce insieme a Gesù.",
      fr: "Jn 19, 17 : «Portant lui-même sa croix, il sortit vers le Calvaire». Patience pour porter nos épreuves de chaque jour avec le Christ.",
      pl: "J 19, 17: «A On sam dźwigając krzyż wyszedł na miejsce zwane Golgotą». Cierpliwe niesienie codziennych trudów z Jezusem.",
      de: "Joh 19, 17: «Er trug sein Kreuz und ging hinaus nach Golgota». Geduldiges Tragen der alltäglichen Kreuze in Gemeinschaft mit Christus.",
      tl: "Jn 19:17: «Pinasan niya ang kanyang krus patungo sa Kalbaryo». Matiyagang pagyakap sa ating pang-araw-araw na krus kasama si Kristo.",
      hr: "Iv 19, 17: «Noseći svoj križ, iziđe na mjesto zvano Lubanjsko». Svakodnevna strpljivost u prihvaćanju križa s Kristom.",
      id: "Yoh 19:17: «Sambil memikul salib-Nya Ia pergi ke luar ke tempat yang bernama Kalvari». Kesabaran harian memeluk salib bersama Yesus.",
      vi: "Ga 19, 17: «Chính Người vác lấy thập giá đi ra đến nơi gọi là Đồi Sọ». Lòng kiên trì mỗi ngày đón nhận thập giá cùng Chúa Kitô.",
      ko: "요한 19,17: «예수님께서는 몸소 십자가를 지시고 골고타로 나가셨다». 그리스도와 함께 매일의 십자가를 지는 인내.",
      ml: "യോഹ 19:17: «തന്റെ കുരിശും ചുമന്നുകൊണ്ട് അവിടുന്ന് കാൽവരിയിലേക്ക് പുറപ്പെട്ടു». ക്രിസ്തുവിനോട് ചേർന്ന് അനുദിന കുരിശുകൾ വഹിക്കാനുള്ള ക്ഷമ.",
      sw: "Yn 19:17: «Akatoka hali akijichukulia msalaba wake mpaka Kalvari». Uvumilivu wa kila siku wa kubeba msalaba pamoja na Kristo.",
      ht: "Jan 19:17: «Li pran kwa l, li soti pou l ale nan Kalvè». Pasyans chak jou pou pote kwa nou yo ansanm ak Jezi.",
      la: "Io 19, 17: «Baiulans sibi crucem exivit in eum qui dicitur Calvariae locum». Patientia cotidiana ad cruces nostras cum Christo amplectendas."
    },
    {
      es: "Lc 23, 46: «Padre, en tus manos encomiendo mi espíritu». Amor sacrificial extremo, perdón a los enemigos y perseverancia final.",
      en: "Lk 23:46: «Father, into your hands I commend my spirit». Supreme sacrificial love, forgiveness of enemies, and final perseverance.",
      pt: "Lc 23, 46: «Pai, nas tuas mãos entrego o meu espírito». Perdão aos inimigos, amor até o extremo e perseverança final.",
      it: "Lc 23, 46: «Padre, nelle tue mani consegno il mio spirito». Amore sacrificale supremo, perdono fraterno e perseveranza finale.",
      fr: "Lc 23, 46 : «Père, entre tes mains je remets mon esprit». Amour jusqu'à l'extrême, pardon des ennemis et persévérance finale.",
      pl: "Łk 23, 46: «Ojcze, w Twoje ręce powierzam ducha mojego». Przebaczenie winowajcom, miłość ofiarna i wytrwanie do końca.",
      de: "Lk 23, 46: «Vater, in deine Hände lege ich meinen Geist». Höchste opferbereite Liebe, Vergebung und beharrliche Treue.",
      tl: "Lc 23:46: «Ama, sa iyong mga kamay ay ipinagkakatiwala ko ang aking espiritu». Wagas na pag-ibig, pagpapatawad, at pananatili hanggang wakas.",
      hr: "Lk 23, 46: «Oče, u ruke tvoje predajem duh svoj!» Požrtvovna ljubav, oproštenje neprijateljima i konačna ustrajnost.",
      id: "Luk 23:46: «Ya Bapa, ke dalam tangan-Mu Kuserahkan nyawa-Ku». Kasih pengorbanan tertinggi, pengampunan, dan ketekunan akhir.",
      vi: "Lc 23, 46: «Lạy Cha, con xin phó thác hồn con trong tay Cha». Tình yêu hiến tế tột cùng, tha thứ kẻ thù và bền đỗ đến cùng.",
      ko: "루카 23,46: «아버지, 제 영을 아버지 손에 맡깁니다». 끝없는 희생적 사랑과 용서, 마침내의 인내.",
      ml: "ലൂക്കാ 23:46: «പിതാവേ, അങ്ങയുടെ കരങ്ങളിൽ എന്റെ ആത്മാവിനെ ഞാൻ സമർപ്പിക്കുന്നു». ത്യാഗപൂർണ്ണമായ സ്നേഹവും ക്ഷമയും അന്ത്യം വരെയുള്ള വിശ്വസ്തതയും.",
      sw: "Lk 23:46: «Baba, mikononi mwako naiweka roho yangu». Upendo wa kujitoa mhanga, msamaha kwa maadui, na kudumu hadi mwisho.",
      ht: "Lik 23:46: «Papa, mwen renmèt lespri m nan men ou». Lanmou sakrifis ki pi wo a, padon pou lènmi yo ak pèseverans jis nan fen.",
      la: "Lc 23, 46: «Pater, in manus tuas commendo spiritum meum». Caritas usque in finem, venia inimicorum et finalis perseverantia."
    }
  ],
  glorious: [
    {
      es: "Mt 28, 6: «No está aquí, pues ha resucitado, como había dicho». Firmeza en la Fe y gozo en la victoria definitiva de la Vida sobre la muerte.",
      en: "Mt 28:6: «He is not here; for he has risen, as he said». Firm faith and joyful certitude in Life's triumph over death.",
      pt: "Mt 28, 6: «Não está aqui, porque ressuscitou, como disse». Fé viva e alegria na vitória da Vida sobre a morte.",
      it: "Mt 28, 6: «Non è qui. È risorto, infatti, come aveva detto». Fede salda e gioia nella vittoria della Vita sulla morte.",
      fr: "Mt 28, 6 : «Il n'est pas ici ; car il est ressuscité, comme il l'avait dit». Foi inébranlable en la victoire éternelle de la Vie.",
      pl: "Mt 28, 6: «Nie ma Go tutaj; zmartwychwstał, jak powiedział». Niezłomna wiara i radość ze zwycięstwa Życia nad śmiercią.",
      de: "Mt 28, 6: «Er ist nicht hier; denn er ist auferstanden, wie er gesagt hat». Fester Glaube und Osterfreude über den Sieg des Lebens.",
      tl: "Mt 28:6: «Wala siya rito, sapagkat siya ay muling nabuhay ayon sa kanyang sinabi». Matibay na pananampalataya sa tagumpay ng Buhay laban sa kamatayan.",
      hr: "Mt 28, 6: «Nije ovdje! Uskrsnu kako reče». Čvrsta vjera i radost u pobjedi Života nad smrću.",
      id: "Mat 28:6: «Ia tidak ada di sini, sebab Ia telah bangkit, sama seperti yang telah dikatakan-Nya». Iman yang teguh atas kemenangan Kehidupan.",
      vi: "Mt 28, 6: «Người không có ở đây, vì Người đã trỗi dậy như Người đã nói». Đức tin vững mạnh và niềm vui Phục Sinh.",
      ko: "마태 28,6: «그분께서는 여기에 계시지 않는다. 말씀하신 대로 되살아나셨다». 죽음을 이긴 생명의 승리에 대한 굳건한 믿음.",
      ml: "മത്താ 28:6: «അവിടുന്ന് ഇവിടെയില്ല; അവിടുന്ന് പറഞ്ഞതുപോലെ ഉയിർത്തെഴുന്നേറ്റു». മരണത്തിന്മേൽ ജീവന്റെ വിജയത്തിലുള്ള ഉറച്ച വിശ്വാസം.",
      sw: "Mt 28:6: «Hayupo hapa; kwani amefufuka kama alivyosema». Imani thabiti na furaha katika ushindi wa Uzima.",
      ht: "Mat 28:6: «Li pa isit la; li leve vivan ankò jan li te di a». Lafwa fèm ak lajwa nan viktwa Lavi a sou lanmò.",
      la: "Mt 28, 6: «Non est hic; surrexit enim, sicut dixit». Firmitas in Fide et gaudium de victoria Vitae super mortem."
    },
    {
      es: "Mc 16, 19: «Fue elevado al cielo y se sentó a la diestra de Dios». Esperanza anclada en nuestra patria celestial prometida.",
      en: "Mk 16:19: «He was taken up into heaven and sat down at the right hand of God». Hope firmly anchored in our eternal heavenly home.",
      pt: "Mc 16, 19: «Foi elevado ao céu e sentou-se à direita de Deus». Esperança viva na pátria celeste que nos está preparada.",
      it: "Mc 16, 19: «Fu elevato in cielo e sedette alla destra di Dio». Speranza salda ancorata alla meta del Cielo.",
      fr: "Mc 16, 19 : «Il fut enlevé au ciel et s'assit à la droite de Dieu». Espérance ardente en notre patrie céleste.",
      pl: "Mk 16, 19: «Został wzięty do nieba i zasiadł po prawicy Boga». Żywa nadzieja nieba i życia wiecznego.",
      de: "Mk 16, 19: «Er wurde in den Himmel aufgenommen und setzte sich zur Rechten Gottes». Feste Hoffnung auf die ewige Heimat.",
      tl: "Mc 16:19: «Dinala siya sa langit at naupo sa kanan ng Diyos». Matatag na pag-asa sa ating makalangit na tahanan.",
      hr: "Mk 16, 19: «Uznesen bi na nebo i sjede zdesna Bogu». Nada čvrsto usidrena u našoj nebeskoj domovini.",
      id: "Mrk 16:19: «Ia terangkat ke surga, lalu duduk di sebelah kanan Allah». Harapan teguh pada tanah air surgawi yang dijanjikan.",
      vi: "Mc 16, 19: «Người được rước lên trời và ngự bên hữu Thiên Chúa». Niềm hy vọng vững vàng hướng về quê trời vĩnh cửu.",
      ko: "마르 16,19: «주님께서는 승천하시어 하느님 오른쪽에 앉으셨다». 약속된 하늘 본향에 닻을 내린 희망.",
      ml: "മർക്കോ 16:19: «അവിടുന്ന് സ്വർഗ്ഗത്തിലേക്ക് എടുക്കപ്പെടുകയും ദൈവത്തിന്റെ വലതുഭാഗത്ത് ഉപവിഷ്ടനാകുകയും ചെയ്തു». സ്വർഗ്ഗീയ ഭവനത്തിലുള്ള അചഞ്ചലമായ പ്രത്യാശ.",
      sw: "Mk 16:19: «Alichukuliwa juu mbinguni, akaketi mkono wa kuume wa Mungu». Tumaini thabiti katika makao yetu ya mbinguni.",
      ht: "Mak 16:19: «Li monte nan syèl la, li chita adwat Bondye». Esperans fèm nan peyi syèl la ki pwomèt nou an.",
      la: "Mc 16, 19: «Assumptus est in caelum et sedit a dextris Dei». Spes in patria caelesti nobis promissa firmiter innixa."
    },
    {
      es: "Hch 2, 4: «Se llenaron todos de Espíritu Santo». Fuego de la caridad divina, celo apostólico y docilidad a la gracia.",
      en: "Acts 2:4: «They were all filled with the Holy Spirit». Fire of divine love, apostolic courage, and docility to grace.",
      pt: "At 2, 4: «Todos ficaram cheios do Espírito Santo». Fogo do amor divino, ardor missionário e docilidade à graça.",
      it: "At 2, 4: «Tutti furono colmati di Spirito Santo». Fuoco d'amore, zelo apostolico e docilità allo Spirito Santo.",
      fr: "Ac 2, 4 : «Tous furent remplis d'Esprit Saint». Amour embrasé de Dieu, zèle apostolique et docilité à la grâce.",
      pl: "Dz 2, 4: «I wszyscy zostali napełnieni Duchem Świętym». Ogień Bożej miłości, zapał apostolski i uległość łasce.",
      de: "Apg 2, 4: «Alle wurden mit dem Heiligen Geist erfüllt». Feuer der göttlichen Liebe und mutiges Zeugnis im Alltag.",
      tl: "Gawa 2:4: «Silang lahat ay napuspos ng Espiritu Santo». Apoy ng banal na pag-ibig, katapangan sa pagsaksi, at pagtalima sa biyaya.",
      hr: "Dj 2, 4: «Svi se napuniše Duha Svetoga». Oganj božanske ljubavi, apostolski žar i poslušnost milosti.",
      id: "Kis 2:4: «Maka penuhlah mereka dengan Roh Kudus». Api kasih ilahi, semangat kerasulan, dan kepekaan pada rahmat.",
      vi: "Cv 2, 4: «Ai nấy đều được tràn đầy ơn Chúa Thánh Thần». Ngọn lửa mến Chúa, nhiệt huyết tông đồ và sự vâng phục ơn thánh.",
      ko: "사도 2,4: «그들은 모두 성령으로 가득 찼다». 하느님 사랑의 불길과 사도적 열정, 은총에 대한 유순함.",
      ml: "അപ്പ 2:4: «അവരെല്ലാവരും പരിശുദ്ധാത്മാവിനാൽ നിറഞ്ഞു». ദൈവസ്നേഹത്തിന്റെ അഗ്നിയും പ്രേഷിത തീക്ഷ്ണതയും കൃപയോടുള്ള വിധേയത്വവും.",
      sw: "Mdo 2:4: «Wote wakajazwa Roho Mtakatifu». Moto wa upendo wa kimungu, bidii ya kitume, na utii kwa neema.",
      ht: "Trav 2:4: «Yo tout te vin plen ak Sentespri». Dife lanmou Bondye, zèl apot ak dokilite devan gras li.",
      la: "Act 2, 4: «Repleti sunt omnes Spiritu Sancto». Ignis divinae caritatis, zelus apostolicus et docilitas gratiae."
    },
    {
      es: "Ap 12, 1: «Una mujer vestida del sol, con la luna bajo sus pies». Deseo de santidad y gracia de una santa y confiada muerte.",
      en: "Rev 12:1: «A woman clothed with the sun, with the moon under her feet». Longing for holiness and the grace of a holy, peaceful death.",
      pt: "Ap 12, 1: «Uma mulher vestida de sol, tendo a lua debaixo dos pés». Desejo de santidade e a graça de uma santa morte.",
      it: "Ap 12, 1: «Una donna vestita di sole, con la luna sotto i suoi piedi». Desiderio del Cielo e grazia di una santa morte.",
      fr: "Ap 12, 1 : «Une femme vêtue de soleil, la lune sous les pieds». Désir de sainteté et grâce d'une sainte et douce mort.",
      pl: "Ap 12, 1: «Niewiasta obleczona w słońce i księżyc pod jej stopami». Pragnienie świętości i łaska szczęśliwej śmierci.",
      de: "Offb 12, 1: «Eine Frau, mit der Sonne bekleidet; der Mond war unter ihren Füßen». Sehnsucht nach Heiligkeit und Gnade eines seligen Sterbens.",
      tl: "Pah 12:1: «Isang babaing nadaramtan ng araw, at ang buwan ay nasa ilalim ng kanyang mga paa». Pagnanais sa kabanalan at mapayapang kamatayan.",
      hr: "Otk 12, 1: «Žena odjevena suncem, mjesec joj pod nogama». Čežnja za svetošću i milost blažene smrti.",
      id: "Why 12:1: «Seorang perempuan berselubungkan matahari, dengan bulan di bawah kakinya». Kerinduan akan kekudusan dan kematian yang bahagia.",
      vi: "Kh 12, 1: «Một người phụ nữ mình khoác mặt trời, chân đạp mặt trăng». Lòng khao khát sự thánh thiện và ơn chết lành.",
      ko: "묵시 12,1: «태양을 입고 발 밑에 달을 둔 여인». 성덕에 대한 갈망과 거룩하고 평화로운 선종의 은총.",
      ml: "വെളി 12:1: «സൂര്യനെ ഉടയാടയാക്കിയ ഒരു സ്ത്രീ, അവളുടെ പാദങ്ങൾക്ക് കീഴിൽ ചന്ദ്രൻ». വിശുദ്ധിക്കുള്ള ആഗ്രഹവും സമാധാനപരമായ മരണത്തിന്റെ കൃപയും.",
      sw: "Ufu 12:1: «Mwanamke aliyevikwa jua, na mwezi chini ya miguu yake». Shauku ya utakatifu na neema ya kifo chema.",
      ht: "Rev 12:1: «Yon fanm ki abiye ak solèy la, epi lalin nan anba pye l». Anvi pou sentete ak gras yon lanmò ki sen e ki nan lapè.",
      la: "Ap 12, 1: «Mulier amicta sole, et luna sub pedibus eius». Desiderium sanctitatis et gratia sanctae ac placidae mortis."
    },
    {
      es: "Sal 45, 10: «De pie a tu derecha está la reina». Confianza filial inquebrantable en la intercesión de María como Madre de la Iglesia.",
      en: "Ps 45:9: «At your right hand stands the queen». Unshakable trust in Mary's loving maternal intercession for all her children.",
      pt: "Sl 45, 10: «À tua direita está a rainha». Confiança filial na intercessão de Maria como Mãe e Rainha da Igreja.",
      it: "Sal 45, 10: «Alla tua destra sta la regina». Confidenza filiale nella materna intercessione di Maria.",
      fr: "Ps 45, 10 : «À ta droite se tient la reine». Confiance filiale en l'intercession maternelle de Marie.",
      pl: "Ps 45, 10: «Po twojej prawicy królowa». Niezłomna ufność w orędownictwo Maryi, Matki Kościoła.",
      de: "Ps 45, 10: «Zu deiner Rechten steht die Königin». Kindliches Vertrauen auf die Fürsprache Mariens, der Mutter der Kirche.",
      tl: "Awit 45:9: «Nasa iyong kanang kamay ang reyna». Matibay na pagtitiwala sa maka-inang panalangin ni Maria para sa atin.",
      hr: "Ps 45, 10: «Zdesna ti je kraljica». Nepokolebljivo sinovsko pouzdanje u Marijin majčinski zagovor.",
      id: "Mzm 45:10: «Di sebelah kananmu berdiri permaisuri». Kepercayaan bakti yang teguh pada perantaraan keibuan Maria.",
      vi: "Tv 45, 10: «Bên hữu ngài, hoàng hậu sánh vai». Lòng tín thác vững chắc vào lời chuyển cầu từ mẫu của Đức Maria.",
      ko: "시편 45,10: «오른편에 왕비가 서 있나이다». 교회의 어머니이신 마리아의 전구에 대한 흔들림 없는 신뢰.",
      ml: "സങ്കീ 45:9: «നിന്റെ വലതുഭാഗത്ത് രാജ്ഞി നിൽക്കുന്നു». സഭയുടെ അമ്മയായ മറിയത്തിന്റെ മധ്യസ്ഥതയിലുള്ള അചഞ്ചലമായ വിശ്വാസം.",
      sw: "Zab 45:9: «Mkono wako wa kuume amesimama malkia». Tumaini imara katika maombezi ya kimama ya Bikira Maria.",
      ht: "Sòm 45:9: «Adwat ou a se larenn nan ki kanpe». Konfyans solid nan lapriyè Mari antanke Manman Legliz la.",
      la: "Ps 45, 10: «Astitit regina a dextris tuis». Fiducia filialis inconcussa in intercessionem Mariae Matris Ecclesiae."
    }
  ],
  luminous: [
    {
      es: "Mt 3, 17: «Este es mi Hijo amado, en quien me complazco». Fidelidad a la gracia bautismal y apertura dócil al Espíritu Santo.",
      en: "Mt 3:17: «This is my beloved Son, with whom I am well pleased». Faithfulness to our baptismal promises and openness to the Holy Spirit.",
      pt: "Mt 3, 17: «Este é o meu Filho muito amado». Fidelidade às promessas do Batismo e docilidade ao Espírito Santo.",
      it: "Mt 3, 17: «Questi è il Figlio mio, l'amato». Fedeltà alle promesse battesimali e docilità allo Spirito Santo.",
      fr: "Mt 3, 17 : «Celui-ci est mon Fils bien-aimé». Fidélité aux promesses baptismales et ouverture à l'Esprit Saint.",
      pl: "Mt 3, 17: «Ten jest mój Syn umiłowany». Wierność przyrzeczeniom chrztu świętego i otwartość na Ducha Świętego.",
      de: "Mt 3, 17: «Dieser ist mein geliebter Sohn, an dem ich Gefallen gefunden habe». Treue zum Taufversprechen und Offenheit für den Heiligen Geist.",
      tl: "Mt 3:17: «Ito ang minamahal kong Anak, na lubos kong kinalulugdan». Katapatan sa ating pangakong binyag at pagiging bukas sa Espiritu Santo.",
      hr: "Mt 3, 17: «Ovo je Sin moj, Ljubljeni!». Vjernost krsnim obećanjima i otvorenost Duhu Svetomu.",
      id: "Mat 3:17: «Inilah Anak-Ku yang Kukasihi, kepada-Nyalah Aku berkenan». Kesetiaan pada janji baptis dan keterbukaan terhadap Roh Kudus.",
      vi: "Mt 3, 17: «Đây là Con yêu dấu của Ta, Ta hài lòng về Người». Trung thành với lời hứa rửa tội và mở lòng đón Chúa Thánh Thần.",
      ko: "마태 3,17: «이는 내가 사랑하는 아들, 내 마음에 드는 아들이다». 세례 서약에 대한 충실함과 성령께 대한 열린 마음.",
      ml: "മത്താ 3:17: «ഇവൻ എന്റെ പ്രിയപുത്രൻ; ഇവനിൽ ഞാൻ പ്രസാദിച്ചിരിക്കുന്നു». മാമ്മോദീസ വ്രതങ്ങളോടുള്ള വിശ്വസ്തതയും പരിശുദ്ധാത്മാവിനോടുള്ള വിധേയത്വവും.",
      sw: "Mt 3:17: «Huyu ni Mwanangu, mpendwa wangu, ninayependezwa naye». Uaminifu kwa ahadi za ubatizo na utayari kwa Roho Mtakatifu.",
      ht: "Mat 3:17: «Men Pitit gason mwen renmen anpil la, li fè kè m kontan». Fidelite ak pwomès batèm nou ak disponiblite pou Sentespri.",
      la: "Mt 3, 17: «Hic est Filius meus dilectus, in quo mihi complacui». Fidelitas erga promissa baptismalia et docilitas Spiritui Sancto."
    },
    {
      es: "Jn 2, 5: «Haced lo que él os diga». Ir a Jesús por medio de María con confianza y obediencia incondicional.",
      en: "Jn 2:5: «Do whatever he tells you». Going to Jesus through Mary with trusting, unconditional obedience.",
      pt: "Jo 2, 5: «Fazei tudo o que ele vos disser». Ir a Jesus por Maria com confiança e obediência fiel.",
      it: "Gv 2, 5: «Qualsiasi cosa vi dica, fatela». Andare a Gesù attraverso Maria con confidenza e obbedienza.",
      fr: "Jn 2, 5 : «Faites tout ce qu'il vous dira». Aller à Jésus par Marie avec une obéissance confiante.",
      pl: "J 2, 5: «Zróbcie wszystko, cokolwiek wam powie». Pójście do Jezusa przez Maryję z ufnością i posłuszeństwem.",
      de: "Joh 2, 5: «Was er euch sagt, das tut!». Zu Jesus durch Maria mit kindlichem Vertrauen und Gehorsam.",
      tl: "Jn 2:5: «Gawin ninyo ang anumang sabihin niya sa inyo». Lumapit kay Jesus sa pamamagitan ni Maria nang may buong pagsunod.",
      hr: "Iv 2, 5: «Što god vam rekne, učinite!». Ići k Isusu po Mariji s povjerenjem i bezuvjetnom poslušnošću.",
      id: "Yoh 2:5: «Apa yang dikatakan kepadamu, buatlah itu!». Datang kepada Yesus melalui Maria dengan iman dan ketaatan.",
      vi: "Ga 2, 5: «Người bảo gì, các anh cứ việc làm theo». Đến với Chúa Giêsu qua Mẹ Maria với lòng tín thác và vâng phục.",
      ko: "요한 2,5: «무엇이든지 그가 시키는 대로 하여라». 신뢰와 순명으로 마리아를 통하여 예수님께 나아갑니다.",
      ml: "യോഹ 2:5: «അവൻ നിങ്ങളോട് പറയുന്നത് ചെയ്യുവിൻ». വിശ്വാസത്തോടും അനുസരണയോടും കൂടി മറിയം വഴി യേശുവിലേക്ക് പോകുക.",
      sw: "Yn 2:5: «Lo lote atakalowaambia, fanyeni». Kumwendea Yesu kupitia Maria kwa imani na utii kamili.",
      ht: "Jan 2:5: «Fè tou sa li di nou fè». Ale jwenn Jezi pa mwayen Mari ak konfyans epi obeyisans total.",
      la: "Io 2, 5: «Quodcumque dixerit vobis, facite». Ad Iesum per Mariam accedere cum fiducia et plena oboedientia."
    },
    {
      es: "Mc 1, 15: «El Reino de Dios está cerca; convertíos y creed en el Evangelio». Deseo sincero de conversión continua del corazón.",
      en: "Mk 1:15: «The Kingdom of God is at hand; repent and believe the Gospel». Sincere desire for daily interior conversion.",
      pt: "Mc 1, 15: «O Reino de Deus está próximo; convertei-vos e crede no Evangelho». Desejo sincero de conversão contínua do coração.",
      it: "Mc 1, 15: «Il regno di Dio è vicino; convertitevi e credete nel Vangelo». Desiderio sincero di conversione del cuore.",
      fr: "Mc 1, 15 : «Le règne de Dieu est tout proche : convertissez-vous et croyez à l'Évangile». Appel vibrant à la conversion intérieure.",
      pl: "Mk 1, 15: «Bliskie jest królestwo Boże. Nawracajcie się i wierzcie w Ewangelię!». Szczere pragnienie codziennego nawrócenia.",
      de: "Mk 1, 15: «Das Reich Gottes ist nahe. Kehrt um und glaubt an das Evangelium!». Herzensumkehr und Vertrauen auf das Wort Gottes.",
      tl: "Mc 1:15: «Malapit na ang kaharian ng Diyos; magsisi kayo at maniwala sa Ebanghelyo». Taos-pusong pagnanais ng patuloy na pagbabalik-loob.",
      hr: "Mk 1, 15: «Približilo se kraljevstvo Božje! Obratite se i vjerujte evanđelju!». Iskrena želja za trajnim obraćenjem srca.",
      id: "Mrk 1:15: «Kerajaan Allah sudah dekat. Bertobatlah dan percayalah kepada Injil!». Kerinduan tulus akan pertobatan hati setiap hari.",
      vi: "Mc 1, 15: «Triều Đại Thiên Chúa đã đến gần. Anh em hãy sám hối và tin vào Tin Mừng». Lòng khao khát hoán cải tâm hồn mỗi ngày.",
      ko: "마르 1,15: «하느님의 나라가 가까이 왔다. 회개하고 복음을 믿어라». 날마다 마음을 돌이키고자 하는 진실한 갈망.",
      ml: "മർക്കോ 1:15: «ദൈവരാജ്യം സമീപിച്ചിരിക്കുന്നു; അനുതപിച്ച് സുവിശേഷത്തിൽ വിശ്വസിക്കുവിൻ». അനുദിന മാനസാന്തരത്തിനായുള്ള ആത്മാർത്ഥമായ ആഗ്രഹം.",
      sw: "Mk 1:15: «Ufalme wa Mungu umekaribia; tubuni na kuiamini Injili». Nia ya kweli ya uongofu wa moyo kila siku.",
      ht: "Mak 1:15: «Wayòm Bondye a toupre; tounen vin jwenn Bondye epi kwè nan Bòn Nouvèl la». Dezi sensè pou konvèsyon kè chak jou.",
      la: "Mc 1, 15: «Appropinquavit regnum Dei; paenitemini et credite Evangelio». Sincerum desiderium conversionis cotidianae cordis."
    },
    {
      es: "Mt 17, 2: «Su rostro resplandeció como el sol y sus vestiduras se volvieron blancas como la luz». Anhelo profundo de santidad y contemplación.",
      en: "Mt 17:2: «His face shone like the sun, and his garments became white as light». Deep yearning for holiness and contemplative prayer.",
      pt: "Mt 17, 2: «O seu rosto resplandeceu como o sol e as suas vestes tornaram-se brancas como a luz». Desejo ardente de santidade.",
      it: "Mt 17, 2: «Il suo volto brillò come il sole e le sue vesti divennero candide come la luce». Desiderio profondo di santità e preghiera.",
      fr: "Mt 17, 2 : «Son visage resplendit comme le soleil, et ses vêtements devinrent blancs comme la lumière». Désir profond de sainteté.",
      pl: "Mt 17, 2: «Twarz Jego zajaśniała jak słońce, odzienie zaś stało się białe jak światło». Głębokie pragnienie świętości i kontemplacji.",
      de: "Mt 17, 2: «Sein Gesicht leuchtete wie die Sonne und seine Kleider wurden weiß wie das Licht». Sehnsucht nach Heiligkeit und Gebet.",
      tl: "Mt 17:2: «Nagliwanag ang kanyang mukha tulad ng araw, at naging kasingputi ng liwanag ang kanyang kasuotan». Malalim na pagnanais sa kabanalan.",
      hr: "Mt 17, 2: «Lice mu zasja kao sunce, a haljine mu postadoše bijele kao svjetlost». Duboka čežnja za svetošću i kontemplacijom.",
      id: "Mat 17:2: «Wajah-Nya bercahaya seperti matahari dan pakaian-Nya menjadi putih bersinar seperti terang». Kerinduan mendalam akan kekudusan.",
      vi: "Mt 17, 2: «Dung nhan Người chói lọi như mặt trời, và y phục Người trở nên trắng tinh như ánh sáng». Niềm khao khát sâu xa sự thánh thiện và chiêm niệm.",
      ko: "마태 17,2: «그분의 얼굴은 해처럼 빛나고 그분의 겉옷은 빛처럼 하얘졌다». 거룩함과 관상 기도를 향한 깊은 열망.",
      ml: "മത്താ 17:2: «അവിടുത്തെ മുഖം സൂര്യനെപ്പോലെ പ്രകാശിച്ചു; വസ്ത്രങ്ങൾ പ്രകാശം പോലെ വെളുത്തു». വിശുദ്ധിക്കും ധ്യാനപ്രാർത്ഥനയ്ക്കുമുള്ള ആഴമായ ദാഹം.",
      sw: "Mt 17:2: «Uso wake ukang'aa kama jua, mavazi yake yakawa meupe kama nuru». Shauku kubwa ya utakatifu na sala ya kutafakari.",
      ht: "Mat 17:2: «Figi l klere tankou solèy la, rad li vin blan tankou limyè». Dezi pwofon pou sentete ak lapriyè kontanplatif.",
      la: "Mt 17, 2: «Resplenduit facies eius sicut sol, vestimenta autem eius facta sunt alba sicut lux». Profundum desiderium sanctitatis et contemplationis."
    },
    {
      es: "Lc 22, 19: «Esto es mi cuerpo, que por vosotros es dado; haced esto en memoria mía». Adoración reverente y gratitud por la Sagrada Eucaristía.",
      en: "Lk 22:19: «This is my body, which is given for you; do this in remembrance of me». Reverent adoration and gratitude for the Holy Eucharist.",
      pt: "Lc 22, 19: «Isto é o meu corpo entregue por vós; fazei isto em memória de mim». Adoração reverente da Sagrada Eucaristia.",
      it: "Lc 22, 19: «Questo è il mio corpo, che è dato per voi; fate questo in memoria di me». Adorazione riconoscente della Santissima Eucaristia.",
      fr: "Lc 22, 19 : «Ceci est mon corps, donné pour vous ; faites cela en mémoire de moi». Adoration fervente de la Sainte Eucharistie.",
      pl: "Łk 22, 19: «To jest Ciało moje, które za was będzie wydane; to czyńcie na moją pamiątkę!». Pełna czci adoracja Najświętszego Sakramentu.",
      de: "Lk 22, 19: «Das ist mein Leib, der für euch hingegeben wird; tut dies zu meinem Gedächtnis!». Ehrfürchtige Anbetung des heiligsten Sakraments.",
      tl: "Lc 22:19: «Ito ang aking katawan na ibinibigay para sa inyo; gawin ninyo ito bilang pag-alaala sa akin». Magalang na pagsamba sa Banal na Eukaristiya.",
      hr: "Lk 22, 19: «Ovo je tijelo moje koje se za vas predaje. Ovo činite meni na spomen». Pobožno klanjanje i zahvalnost za Presvetu Euharistiju.",
      id: "Luk 22:19: «Inilah tubuh-Ku yang diserahkan bagi kamu; perbuatlah ini menjadi peringatan akan Aku». Sembah sujud penuh syukur atas Ekaristi Kudus.",
      vi: "Lc 22, 19: «Đây là mình Thầy, hiến tế vì anh em. Anh em hãy làm việc này, mà tưởng nhớ đến Thầy». Lòng tôn thờ và tạ ơn Bí tích Thánh Thể.",
      ko: "루카 22,19: «이는 너희를 위하여 내어 주는 내 몸이다. 너희는 나를 기억하여 이를 행하여라». 지극히 거룩한 성체성사에 대한 경건한 흠숭과 감사.",
      ml: "ലൂക്കാ 22:19: «ഇത് നിങ്ങൾക്കുവേണ്ടി നൽകപ്പെടുന്ന എന്റെ ശരീരമാണ്; എന്റെ ഓർമ്മയ്ക്കായി ഇതു ചെയ്യുവിൻ». പരിശുദ്ധ കുർബാനയോടുള്ള ഭക്തിപൂർണ്ണമായ ആരാധനയും നന്ദിയും.",
      sw: "Lk 22:19: «Huu ndio mwili wangu unaotolewa kwa ajili yenu; fanyeni hivi kwa ukumbusho wangu». Kuabudu na kushukuru kwa ajili ya Ekaristi Takatifu.",
      ht: "Lik 22:19: «Sa a se kò mwen ki bay pou nou an; fè sa pou nou chonje m». Adorasyon ak rekonesans pou Sen Ekaristi a.",
      la: "Lc 22, 19: «Hoc est corpus meum, quod pro vobis datur; hoc facite in meam commemorationem». Adoratio reverens et gratitudo pro Sanctissima Eucharistia."
    }
  ]
};

export function getRosaryGuide(locale: string = "es"): RosaryGuideData {
  return ROSARY_ANATOMY_GUIDE[locale] || ROSARY_ANATOMY_GUIDE.es;
}

export function getMysteryMeditation(mysteryType: string, decadeIndex: number, locale: string = "es"): string | null {
  const list = MYSTERY_MEDITATIONS[mysteryType];
  if (!list || !list[decadeIndex]) return null;
  const med = list[decadeIndex];
  return med[locale] || med.es || null;
}
