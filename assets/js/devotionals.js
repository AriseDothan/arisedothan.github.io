/* Church 13:8 — App devotionals (edit freely; this is Pastor Brian's to make his own).
 *
 * HOW IT WORKS
 *  - `dated`  : a devotional pinned to a specific calendar date (YYYY-MM-DD, local time).
 *               Used for the New Year devotions (Jan 1–3, 2027) and the 21 Days of Prayer
 *               (Jan 4–24, 2027 = Day 1–21). On those dates the app shows exactly this.
 *  - `pool`   : the everyday rotation for every other date (picked by day-of-year so it
 *               changes daily and repeats through the year).
 *
 * Each entry: { tag, ref, verse, reflect, prayer, + Spanish twins tag_es/ref_es/verse_es/reflect_es/prayer_es }
 *   tag     — small label above the card (e.g. "New Year", "21 Days · Day 3")
 *   ref     — Scripture reference
 *   verse   — a short quote or paraphrase (keep quotes short; NIV where quoted)
 *   reflect — the reflection (2–4 sentences)
 *   prayer  — a one-line prayer
 *   *_es    — the Spanish version, shown when the app language is set to Español. Verses use
 *             the public-domain Reina-Valera (matching the Abide offices); reflections and
 *             prayers are a warm "tú"-voice translation. The app-home renderer picks the _es
 *             fields when the language toggle is on Español.
 *
 * The 21-Days entries follow the official Foursquare "Praying Like Jesus" plan BY SCRIPTURE
 * AND THEME (Day N → the same passage the book uses). The reflections here are original —
 * replace any of them with your own words anytime; the app reads this file as-is.
 */
window.C138_DEVOTIONALS = {
  dated: {
    /* ---------- New Year (lead-in to 21 Days) ---------- */
    "2027-01-01": {
      tag: "New Year · The Same Jesus",
      ref: "Hebrews 13:8",
      verse: "“Jesus Christ is the same yesterday and today and forever.”",
      reflect: "A new year opens in front of you — new calendar, new hopes, new unknowns. But the One you follow has not changed. The Jesus who carried you through last year is the same Jesus who goes before you into this one. Begin the year anchored not to your resolutions, but to him.",
      prayer: "Jesus, you are my constant. I give you this new year — lead me. Amen.",
      tag_es: "Año Nuevo · El mismo Jesús",
      ref_es: "Hebreos 13:8",
      verse_es: "«Jesucristo es el mismo ayer, y hoy, y por los siglos.»",
      reflect_es: "Un año nuevo se abre delante de ti — nuevo calendario, nuevas esperanzas, cosas nuevas por descubrir. Pero aquel a quien sigues no ha cambiado. El mismo Jesús que te sostuvo el año pasado es el mismo que va delante de ti en este. Comienza el año anclado no a tus propósitos, sino a él.",
      prayer_es: "Jesús, tú eres mi constante. Te entrego este año nuevo — guíame. Amén."
    },
    "2027-01-02": {
      tag: "New Year · Prepare Your Heart",
      ref: "Psalm 139:23–24",
      verse: "“Search me, God, and know my heart… lead me in the way everlasting.”",
      reflect: "Before our 21 Days of Prayer begin, let God search you. Not so he can shame you — he already knows you and loves you — but so you can begin this season with an open, honest heart. Ask him to make room in you for more of himself.",
      prayer: "Search me and know me, Father. Prepare my heart for these days. Amen.",
      tag_es: "Año Nuevo · Prepara tu corazón",
      ref_es: "Salmo 139:23–24",
      verse_es: "«Examíname, oh Dios, y conoce mi corazón… guíame en el camino eterno.»",
      reflect_es: "Antes de que comiencen nuestros 21 Días de Oración, deja que Dios te examine. No para avergonzarte — él ya te conoce y te ama — sino para que empieces esta temporada con un corazón abierto y sincero. Pídele que haga espacio en ti para más de él.",
      prayer_es: "Examíname y conóceme, Padre. Prepara mi corazón para estos días. Amén."
    },
    "2027-01-03": {
      tag: "New Year · Why We Fast",
      ref: "Matthew 6:16–18",
      verse: "Jesus said “when you fast” — not if, but when.",
      reflect: "Tomorrow we begin 21 Days of Prayer and Fasting together. Fasting isn’t about earning something from God; it’s about making space — trading a little of what fills us for more of him. Decide now how you’ll fast, and remember the point is nearness, not performance.",
      prayer: "Lord, as I set things aside, fill the space with you. Amen.",
      tag_es: "Año Nuevo · Por qué ayunamos",
      ref_es: "Mateo 6:16–18",
      verse_es: "Jesús dijo «cuando ayunéis» — no si ayunas, sino cuando ayunas.",
      reflect_es: "Mañana comenzamos juntos 21 Días de Oración y Ayuno. El ayuno no se trata de ganarnos algo de Dios; se trata de hacer espacio — cambiar un poco de lo que nos llena por más de él. Decide ahora cómo vas a ayunar, y recuerda que la meta es la cercanía, no el desempeño.",
      prayer_es: "Señor, mientras aparto algunas cosas, llena ese espacio contigo. Amén."
    },

    /* ---------- 21 Days of Prayer & Fasting 2027 (Jan 4–24) ---------- */
    /* Week 1 — Jesus’ life of prayer */
    "2027-01-04": {
      tag: "21 Days · Day 1 — Praying Like Jesus",
      ref: "Mark 1:35",
      verse: "“Very early in the morning… Jesus… went off to a solitary place, where he prayed.”",
      reflect: "Before the crowds, before the miracles, before the demands of the day — Jesus pulled away to be with his Father. Prayer wasn’t a task on his list; it was the rhythm of his life, the place he drew everything from. What would change if prayer became your first move instead of your last resort?",
      prayer: "Father, teach me to come to you first. Make prayer the rhythm of my life. Amen.",
      tag_es: "21 Días · Día 1 — Orar como Jesús",
      ref_es: "Marcos 1:35",
      verse_es: "«Levantándose muy de mañana… Jesús… se fue a un lugar desierto, y allí oraba.»",
      reflect_es: "Antes de las multitudes, antes de los milagros, antes de las exigencias del día — Jesús se apartaba para estar con su Padre. La oración no era una tarea en su lista; era el ritmo de su vida, el lugar del que sacaba todo. ¿Qué cambiaría si la oración fuera tu primer paso en vez de tu último recurso?",
      prayer_es: "Padre, enséñame a venir a ti primero. Haz de la oración el ritmo de mi vida. Amén."
    },
    "2027-01-05": {
      tag: "21 Days · Day 2",
      ref: "John 11:41–42",
      verse: "“Father, I thank you that you heard me. I know that you always hear me.”",
      reflect: "At Lazarus’ tomb, Jesus prayed from settled confidence: his Father always hears him. We often pray wondering if anyone is listening. Jesus invites you to pray from that same place — not anxious, but assured that the Father bends close to every word.",
      prayer: "Thank you that you always hear me, Father. I bring you my heart today. Amen.",
      tag_es: "21 Días · Día 2",
      ref_es: "Juan 11:41–42",
      verse_es: "«Padre, gracias te doy por haberme oído. Yo sabía que siempre me oyes.»",
      reflect_es: "Ante la tumba de Lázaro, Jesús oró desde una confianza serena: su Padre siempre lo oye. Nosotros muchas veces oramos preguntándonos si alguien escucha. Jesús te invita a orar desde ese mismo lugar — no con ansiedad, sino con la certeza de que el Padre se inclina cerca de cada palabra.",
      prayer_es: "Gracias porque siempre me oyes, Padre. Hoy te traigo mi corazón. Amén."
    },
    "2027-01-06": {
      tag: "21 Days · Day 3",
      ref: "Luke 6:12–13",
      verse: "Jesus “spent the night praying to God,” then chose the Twelve.",
      reflect: "Before one of the biggest decisions of his ministry, Jesus prayed all night. He didn’t lean on his own wisdom; he sought his Father’s. Whatever decision is in front of you this year, bring it into prayer before you bring it anywhere else.",
      prayer: "Lead me, Lord. I want your wisdom more than my own. Amen.",
      tag_es: "21 Días · Día 3",
      ref_es: "Lucas 6:12–13",
      verse_es: "Jesús «pasó la noche orando a Dios», y luego escogió a los doce.",
      reflect_es: "Antes de una de las decisiones más grandes de su ministerio, Jesús oró toda la noche. No se apoyó en su propia sabiduría; buscó la de su Padre. Cualquier decisión que tengas delante este año, llévala a la oración antes de llevarla a cualquier otro lugar.",
      prayer_es: "Guíame, Señor. Quiero tu sabiduría más que la mía. Amén."
    },
    "2027-01-07": {
      tag: "21 Days · Day 4",
      ref: "Luke 10:21",
      verse: "Jesus, “full of joy through the Holy Spirit,” praised the Father.",
      reflect: "We don’t often picture Jesus praying with joy — but here he overflows with it, delighting in his Father’s goodness. Prayer isn’t only for the hard days. Let some of your prayer today simply be gladness in who God is.",
      prayer: "Father, thank you. I delight in you today. Amen.",
      tag_es: "21 Días · Día 4",
      ref_es: "Lucas 10:21",
      verse_es: "Jesús, «lleno de gozo en el Espíritu Santo», alabó al Padre.",
      reflect_es: "No solemos imaginar a Jesús orando con gozo — pero aquí rebosa de él, deleitándose en la bondad de su Padre. La oración no es solo para los días difíciles. Que parte de tu oración hoy sea simplemente alegría por quién es Dios.",
      prayer_es: "Padre, gracias. Hoy me deleito en ti. Amén."
    },
    "2027-01-08": {
      tag: "21 Days · Day 5",
      ref: "Matthew 26:39",
      verse: "“My Father… not as I will, but as you will.”",
      reflect: "In Gethsemane, Jesus was honest about his anguish and still surrendered to his Father. Real prayer isn’t pretending we’re fine; it’s telling God the truth and then trusting him with it. You can bring him your hardest ‘if possible’ — and your ‘yet not my will.’",
      prayer: "Father, here is my honest heart. Not my will, but yours. Amen.",
      tag_es: "21 Días · Día 5",
      ref_es: "Mateo 26:39",
      verse_es: "«Padre mío… no sea como yo quiero, sino como tú.»",
      reflect_es: "En Getsemaní, Jesús fue sincero acerca de su angustia y aun así se entregó a su Padre. La oración verdadera no es fingir que estamos bien; es decirle a Dios la verdad y luego confiársela. Puedes traerle tu “si es posible” más difícil — y también tu “pero no sea mi voluntad”.",
      prayer_es: "Padre, aquí está mi corazón sincero. No mi voluntad, sino la tuya. Amén."
    },
    "2027-01-09": {
      tag: "21 Days · Day 6",
      ref: "Matthew 27:46; Psalm 22:1",
      verse: "“My God, my God, why have you forsaken me?”",
      reflect: "From the cross, Jesus prayed a psalm of lament — carrying our darkness so we would never be truly forsaken. When words fail and God feels far, Scripture gives us honest prayers to pray. He meets us in the lament, not only on the other side of it.",
      prayer: "Even here, Lord, I will trust you. Thank you that you were forsaken so I never will be. Amen.",
      tag_es: "21 Días · Día 6",
      ref_es: "Mateo 27:46; Salmo 22:1",
      verse_es: "«Dios mío, Dios mío, ¿por qué me has desamparado?»",
      reflect_es: "Desde la cruz, Jesús oró un salmo de lamento — cargando nuestra oscuridad para que nosotros nunca fuéramos verdaderamente desamparados. Cuando faltan las palabras y Dios se siente lejos, la Escritura nos da oraciones sinceras para orar. Él nos encuentra en el lamento, no solo al otro lado de él.",
      prayer_es: "Aun aquí, Señor, confiaré en ti. Gracias porque tú fuiste desamparado para que yo nunca lo sea. Amén."
    },
    "2027-01-10": {
      tag: "21 Days · Day 7 — Week 1 Reflection",
      ref: "Psalm 27:4",
      verse: "“One thing I ask… that I may dwell in the house of the Lord.”",
      reflect: "Take a breath at the close of week one. We’ve watched Jesus pray early, honestly, joyfully, and in agony — always from relationship, never from religion. Where have you sensed God drawing you closer this week? Let that be your prayer today.",
      prayer: "One thing I ask, Lord — nearness to you. Amen.",
      tag_es: "21 Días · Día 7 — Reflexión de la Semana 1",
      ref_es: "Salmo 27:4",
      verse_es: "«Una cosa he demandado a Jehová… que esté yo en la casa de Jehová.»",
      reflect_es: "Respira al cerrar la primera semana. Hemos visto a Jesús orar temprano, con sinceridad, con gozo y en agonía — siempre desde la relación, nunca desde la religión. ¿Dónde has sentido que Dios te acercaba esta semana? Que eso sea tu oración hoy.",
      prayer_es: "Una cosa te pido, Señor — estar cerca de ti. Amén."
    },
    /* Week 2 — Learning to pray */
    "2027-01-11": {
      tag: "21 Days · Day 8",
      ref: "1 John 2:3–6",
      verse: "We know him when we walk as Jesus walked.",
      reflect: "Knowing God isn’t just knowing about him; it shows up in how we live. Prayer and obedience grow together — the more we’re with him, the more we become like him. Ask him today not only to hear you, but to shape you.",
      prayer: "Jesus, I want to know you and walk as you walked. Shape me. Amen.",
      tag_es: "21 Días · Día 8",
      ref_es: "1 Juan 2:3–6",
      verse_es: "Lo conocemos cuando andamos como Jesús anduvo.",
      reflect_es: "Conocer a Dios no es solo saber acerca de él; se nota en cómo vivimos. La oración y la obediencia crecen juntas — mientras más estamos con él, más llegamos a ser como él. Pídele hoy no solo que te escuche, sino que te forme.",
      prayer_es: "Jesús, quiero conocerte y andar como tú anduviste. Fórmame. Amén."
    },
    "2027-01-12": {
      tag: "21 Days · Day 9",
      ref: "Matthew 7:7–8",
      verse: "“Ask and it will be given to you; seek and you will find; knock and the door will be opened.”",
      reflect: "Jesus invites a persistence that can feel almost bold — keep asking, keep seeking, keep knocking. Not because the Father is reluctant, but because he’s good and wants children who keep coming. What have you stopped praying for? Pick it back up today.",
      prayer: "Father, I keep coming to you. Here is my request again. Amen.",
      tag_es: "21 Días · Día 9",
      ref_es: "Mateo 7:7–8",
      verse_es: "«Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.»",
      reflect_es: "Jesús invita a una persistencia que casi parece atrevida — sigue pidiendo, sigue buscando, sigue llamando. No porque el Padre sea reacio, sino porque es bueno y quiere hijos que sigan viniendo. ¿Qué dejaste de pedir en oración? Retómalo hoy.",
      prayer_es: "Padre, sigo viniendo a ti. Aquí está mi petición otra vez. Amén."
    },
    "2027-01-13": {
      tag: "21 Days · Day 10",
      ref: "Psalm 100",
      verse: "“Shout for joy to the Lord… come before him with joyful songs.”",
      reflect: "Not every prayer is a request. Some of the best prayer is simply praise — remembering who God is and thanking him. Thanksgiving re-sizes our problems and re-centers our hearts. Spend a few minutes today just saying thank you.",
      prayer: "Lord, you are good and your love endures forever. Thank you. Amen.",
      tag_es: "21 Días · Día 10",
      ref_es: "Salmo 100",
      verse_es: "«Cantad alegres a Dios… venid ante su presencia con regocijo.»",
      reflect_es: "No toda oración es una petición. Parte de la mejor oración es simplemente alabanza — recordar quién es Dios y darle gracias. La gratitud redimensiona nuestros problemas y recentra nuestro corazón. Dedica unos minutos hoy a solo decir gracias.",
      prayer_es: "Señor, tú eres bueno y tu amor es para siempre. Gracias. Amén."
    },
    "2027-01-14": {
      tag: "21 Days · Day 11",
      ref: "Romans 8:18",
      verse: "“Our present sufferings are not worth comparing with the glory that will be revealed in us.”",
      reflect: "Prayer doesn’t always remove our suffering, but it lifts our eyes past it. Whatever weighs on you today is real — and it is not the end of the story. Hold it before God in the light of the glory that’s coming.",
      prayer: "Father, I trust you with what I’m carrying. Fix my eyes on what’s ahead. Amen.",
      tag_es: "21 Días · Día 11",
      ref_es: "Romanos 8:18",
      verse_es: "«Las aflicciones del tiempo presente no son comparables con la gloria venidera que en nosotros ha de manifestarse.»",
      reflect_es: "La oración no siempre quita nuestro sufrimiento, pero levanta nuestros ojos más allá de él. Lo que hoy te pesa es real — y no es el final de la historia. Sostenlo delante de Dios a la luz de la gloria que viene.",
      prayer_es: "Padre, confío en ti con lo que estoy cargando. Fija mis ojos en lo que viene. Amén."
    },
    "2027-01-15": {
      tag: "21 Days · Day 12",
      ref: "Matthew 6:25–26",
      verse: "“Do not worry about your life… Look at the birds… your heavenly Father feeds them.”",
      reflect: "Anxiety and prayer can’t share the same space for long. Jesus doesn’t dismiss our worries; he points us to a Father who sees and provides. Whatever you’re anxious about today, name it to him and leave it with him.",
      prayer: "Father, I give you my worries. Thank you that you care for me. Amen.",
      tag_es: "21 Días · Día 12",
      ref_es: "Mateo 6:25–26",
      verse_es: "«No os afanéis por vuestra vida… Mirad las aves… vuestro Padre celestial las alimenta.»",
      reflect_es: "La ansiedad y la oración no pueden compartir el mismo espacio por mucho tiempo. Jesús no desprecia nuestras preocupaciones; nos señala a un Padre que ve y provee. Sea lo que sea que te inquiete hoy, nómbralo ante él y déjalo con él.",
      prayer_es: "Padre, te entrego mis preocupaciones. Gracias porque cuidas de mí. Amén."
    },
    "2027-01-16": {
      tag: "21 Days · Day 13",
      ref: "Matthew 18:21–22",
      verse: "Forgive “seventy-seven times.”",
      reflect: "We pray best with open hands — and forgiveness is how we keep them open. Carrying offense poisons our prayers; releasing it sets us free. Is there someone God is nudging you to forgive? Prayer is where we begin.",
      prayer: "Lord, you forgave me everything. Help me release what I’m holding. Amen.",
      tag_es: "21 Días · Día 13",
      ref_es: "Mateo 18:21–22",
      verse_es: "Perdona «setenta veces siete».",
      reflect_es: "Oramos mejor con las manos abiertas — y el perdón es como las mantenemos abiertas. Cargar la ofensa envenena nuestras oraciones; soltarla nos libera. ¿Hay alguien a quien Dios te está moviendo a perdonar? La oración es donde empezamos.",
      prayer_es: "Señor, tú me perdonaste todo. Ayúdame a soltar lo que estoy guardando. Amén."
    },
    "2027-01-17": {
      tag: "21 Days · Day 14 — The Lord’s Prayer",
      ref: "Luke 11:1–4; Matthew 6:9–13",
      verse: "“Lord, teach us to pray.”",
      reflect: "When the disciples asked how to pray, Jesus gave them words we still pray today. The Lord’s Prayer isn’t a formula to rush through; it’s a pattern — worship, surrender, dependence, forgiveness, protection. Pray it slowly today, line by line, and mean every word.",
      prayer: "Our Father in heaven, hallowed be your name; your kingdom come, your will be done. Amen.",
      tag_es: "21 Días · Día 14 — El Padre Nuestro",
      ref_es: "Lucas 11:1–4; Mateo 6:9–13",
      verse_es: "«Señor, enséñanos a orar.»",
      reflect_es: "Cuando los discípulos preguntaron cómo orar, Jesús les dio palabras que todavía oramos hoy. El Padre Nuestro no es una fórmula para recitar de prisa; es un patrón — adoración, entrega, dependencia, perdón, protección. Órala despacio hoy, línea por línea, y dilo todo de corazón.",
      prayer_es: "Padre nuestro que estás en los cielos, santificado sea tu nombre; venga tu reino, hágase tu voluntad. Amén."
    },
    /* Week 3 — Jesus’ prayer for us */
    "2027-01-18": {
      tag: "21 Days · Day 15 — Jesus Prays for Us",
      ref: "John 17:1",
      verse: "“Father, the hour has come. Glorify your Son.”",
      reflect: "In his final hours, Jesus prayed — not mostly for himself, but for his Father’s glory and for us. As we enter the last stretch of these 21 days, let your prayers lift past your own needs. Ask that God would be glorified in your life.",
      prayer: "Father, be glorified in me. Let my life point to you. Amen.",
      tag_es: "21 Días · Día 15 — Jesús ora por nosotros",
      ref_es: "Juan 17:1",
      verse_es: "«Padre, la hora ha llegado; glorifica a tu Hijo.»",
      reflect_es: "En sus últimas horas, Jesús oró — no principalmente por sí mismo, sino por la gloria de su Padre y por nosotros. Al entrar en el último tramo de estos 21 días, deja que tus oraciones se eleven más allá de tus propias necesidades. Pide que Dios sea glorificado en tu vida.",
      prayer_es: "Padre, sé glorificado en mí. Que mi vida te señale a ti. Amén."
    },
    "2027-01-19": {
      tag: "21 Days · Day 16",
      ref: "John 17:15",
      verse: "“My prayer is not that you take them out of the world but that you protect them.”",
      reflect: "Jesus prayed for you — by name, in the Father’s presence — for your protection and your joy. Let that sink in: the Son of God has already prayed over your life. Today, rest in the truth that you are prayed for.",
      prayer: "Thank you, Jesus, that you prayed for me. I rest in your care. Amen.",
      tag_es: "21 Días · Día 16",
      ref_es: "Juan 17:15",
      verse_es: "«No ruego que los quites del mundo, sino que los guardes del mal.»",
      reflect_es: "Jesús oró por ti — por tu nombre, en la presencia del Padre — por tu protección y tu gozo. Deja que eso cale hondo: el Hijo de Dios ya ha orado por tu vida. Hoy, descansa en la verdad de que alguien ha orado por ti.",
      prayer_es: "Gracias, Jesús, porque oraste por mí. Descanso en tu cuidado. Amén."
    },
    "2027-01-20": {
      tag: "21 Days · Day 17",
      ref: "John 17:17",
      verse: "“Sanctify them by the truth; your word is truth.”",
      reflect: "Jesus prayed that we’d be shaped and set apart by God’s Word. We become what we behold. Let Scripture do its slow, good work in you this year — not just information, but formation. Give the Word room today.",
      prayer: "Father, make me more like Jesus. Shape me by your truth. Amen.",
      tag_es: "21 Días · Día 17",
      ref_es: "Juan 17:17",
      verse_es: "«Santifícalos en tu verdad; tu palabra es verdad.»",
      reflect_es: "Jesús oró para que fuéramos formados y apartados por la Palabra de Dios. Llegamos a ser aquello que contemplamos. Deja que la Escritura haga su obra lenta y buena en ti este año — no solo información, sino formación. Dale lugar a la Palabra hoy.",
      prayer_es: "Padre, hazme más como Jesús. Fórmame por tu verdad. Amén."
    },
    "2027-01-21": {
      tag: "21 Days · Day 18",
      ref: "John 17:21",
      verse: "“That all of them may be one, Father.”",
      reflect: "On the night before the cross, Jesus prayed for our unity — that the church would be a family reflecting the love shared between the Father and the Son. Pray today for our church, and for a heart that builds unity rather than division.",
      prayer: "Lord, make us one. Let your love hold us together. Amen.",
      tag_es: "21 Días · Día 18",
      ref_es: "Juan 17:21",
      verse_es: "«Que todos sean uno, Padre.»",
      reflect_es: "La noche antes de la cruz, Jesús oró por nuestra unidad — que la iglesia fuera una familia que refleja el amor compartido entre el Padre y el Hijo. Ora hoy por nuestra iglesia, y por un corazón que construya unidad en lugar de división.",
      prayer_es: "Señor, haznos uno. Que tu amor nos mantenga unidos. Amén."
    },
    "2027-01-22": {
      tag: "21 Days · Day 19",
      ref: "John 17:24",
      verse: "“Father, I want those you have given me to be with me where I am.”",
      reflect: "Here is Jesus’ deepest desire for you: that you’d be with him. Not just saved by him or used by him — but with him, forever. You are wanted. Let that love steady you today.",
      prayer: "Jesus, thank you that you want me with you. I want to be with you too. Amen.",
      tag_es: "21 Días · Día 19",
      ref_es: "Juan 17:24",
      verse_es: "«Padre, quiero que los que me has dado estén conmigo donde yo estoy.»",
      reflect_es: "Aquí está el deseo más profundo de Jesús para ti: que estés con él. No solo salvado por él o usado por él — sino con él, para siempre. Eres deseado. Deja que ese amor te sostenga hoy.",
      prayer_es: "Jesús, gracias porque me quieres contigo. Yo también quiero estar contigo. Amén."
    },
    "2027-01-23": {
      tag: "21 Days · Day 20",
      ref: "Romans 8:34",
      verse: "“Christ Jesus… is at the right hand of God and is also interceding for us.”",
      reflect: "Right now, in heaven, Jesus is praying for you. When you don’t have the words, he does. When you’re too weary to pray, he isn’t. Nothing can separate you from his love. Pray today from that unshakable place.",
      prayer: "Thank you, Jesus, that you are praying for me right now. I am safe in your love. Amen.",
      tag_es: "21 Días · Día 20",
      ref_es: "Romanos 8:34",
      verse_es: "«Cristo Jesús… está a la diestra de Dios, e intercede por nosotros.»",
      reflect_es: "Ahora mismo, en el cielo, Jesús está orando por ti. Cuando no tienes las palabras, él las tiene. Cuando estás demasiado cansado para orar, él no lo está. Nada puede separarte de su amor. Ora hoy desde ese lugar inquebrantable.",
      prayer_es: "Gracias, Jesús, porque estás orando por mí ahora mismo. Estoy seguro en tu amor. Amén."
    },
    "2027-01-24": {
      tag: "21 Days · Day 21 — He Always Lives to Pray",
      ref: "Hebrews 7:25",
      verse: "“He always lives to intercede for them.”",
      reflect: "We’ve reached the final day — but the prayer doesn’t end here. Jesus, our great High Priest, never stops praying for us. These 21 days were never the finish line; they were training for a life of prayer. Carry this rhythm forward, and keep coming to the Father who always hears.",
      prayer: "Jesus, thank you for these days. Keep me praying long after they end. Lead me on. Amen.",
      tag_es: "21 Días · Día 21 — Él siempre vive para orar",
      ref_es: "Hebreos 7:25",
      verse_es: "«Viviendo siempre para interceder por ellos.»",
      reflect_es: "Hemos llegado al último día — pero la oración no termina aquí. Jesús, nuestro gran Sumo Sacerdote, nunca deja de orar por nosotros. Estos 21 días nunca fueron la meta final; fueron entrenamiento para una vida de oración. Lleva este ritmo hacia adelante, y sigue viniendo al Padre que siempre te oye.",
      prayer_es: "Jesús, gracias por estos días. Mantenme orando mucho después de que terminen. Guíame adelante. Amén."
    }
  },

  /* ---------- Everyday rotation (every date not listed above) ---------- */
  pool: [
    { tag: "A Word for Today", ref: "Hebrews 13:8",
      verse: "“Jesus Christ is the same yesterday and today and forever.”",
      reflect: "Whatever today holds, the One you follow does not change. His love for you is not greater on your best day or smaller on your worst. Build today on him — he is steady ground.",
      prayer: "Jesus, you are my constant. I rest my day on you. Amen.",
      tag_es: "Una palabra para hoy", ref_es: "Hebreos 13:8",
      verse_es: "«Jesucristo es el mismo ayer, y hoy, y por los siglos.»",
      reflect_es: "Pase lo que pase hoy, aquel a quien sigues no cambia. Su amor por ti no es mayor en tu mejor día ni menor en tu peor día. Construye el día de hoy sobre él — él es tierra firme.",
      prayer_es: "Jesús, tú eres mi constante. Apoyo mi día en ti. Amén." },
    { tag: "A Word for Today", ref: "John 15:5",
      verse: "Jesus is the vine; we are the branches. Apart from him we can do nothing.",
      reflect: "Fruit doesn’t come from trying harder; it comes from staying close. Before you work today, abide.",
      prayer: "Keep me near you today, Lord. Live your life through me. Amen.",
      tag_es: "Una palabra para hoy", ref_es: "Juan 15:5",
      verse_es: "Jesús es la vid; nosotros los pámpanos. Sin él nada podemos hacer.",
      reflect_es: "El fruto no viene de esforzarse más; viene de permanecer cerca. Antes de trabajar hoy, permanece en él.",
      prayer_es: "Mantenme cerca de ti hoy, Señor. Vive tu vida a través de mí. Amén." },
    { tag: "A Word for Today", ref: "Lamentations 3:22–23",
      verse: "His mercies are new every morning; great is his faithfulness.",
      reflect: "You don’t have to carry yesterday into today. There is fresh mercy for this morning — enough for whatever you face.",
      prayer: "Thank you for new mercy, Father. I receive it now. Amen.",
      tag_es: "Una palabra para hoy", ref_es: "Lamentaciones 3:22–23",
      verse_es: "Sus misericordias son nuevas cada mañana; grande es su fidelidad.",
      reflect_es: "No tienes que cargar el ayer hasta el hoy. Hay misericordia nueva para esta mañana — suficiente para lo que sea que enfrentes.",
      prayer_es: "Gracias por tu misericordia nueva, Padre. La recibo ahora. Amén." },
    { tag: "A Word for Today", ref: "Matthew 11:28",
      verse: "“Come to me, all you who are weary and burdened, and I will give you rest.”",
      reflect: "He is not asking you to push harder — he is inviting you to come. Bring him the weight you are carrying.",
      prayer: "Jesus, I bring my weariness to you. Give me your rest. Amen.",
      tag_es: "Una palabra para hoy", ref_es: "Mateo 11:28",
      verse_es: "«Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.»",
      reflect_es: "Él no te pide que te esfuerces más — te invita a venir. Tráele el peso que estás cargando.",
      prayer_es: "Jesús, te traigo mi cansancio. Dame tu descanso. Amén." },
    { tag: "A Word for Today", ref: "Zephaniah 3:17",
      verse: "The Lord your God is with you; he takes delight in you.",
      reflect: "You are not merely tolerated by God — you are delighted in. Let that truth reshape how you see yourself today.",
      prayer: "Thank you for loving me like this, Lord. Amen.",
      tag_es: "Una palabra para hoy", ref_es: "Sofonías 3:17",
      verse_es: "El Señor tu Dios está contigo; se deleita en ti.",
      reflect_es: "No eres meramente tolerado por Dios — él se deleita en ti. Deja que esa verdad cambie cómo te ves a ti mismo hoy.",
      prayer_es: "Gracias por amarme así, Señor. Amén." },
    { tag: "A Word for Today", ref: "Galatians 2:20",
      verse: "“I no longer live, but Christ lives in me.”",
      reflect: "The Christian life is not you living for Jesus by willpower — it is Jesus living his life through you. Lean into that today.",
      prayer: "Live through me, Jesus, today. Amen.",
      tag_es: "Una palabra para hoy", ref_es: "Gálatas 2:20",
      verse_es: "«Ya no vivo yo, mas vive Cristo en mí.»",
      reflect_es: "La vida cristiana no es que tú vivas para Jesús por fuerza de voluntad — es Jesús viviendo su vida a través de ti. Apóyate en eso hoy.",
      prayer_es: "Vive a través de mí, Jesús, hoy. Amén." },
    { tag: "A Word for Today", ref: "Psalm 46:10",
      verse: "“Be still, and know that I am God.”",
      reflect: "Slow down. Put down the striving and simply be with him. Stillness is where we remember who God is.",
      prayer: "Quiet my heart, Lord. Help me be still and know you. Amen.",
      tag_es: "Una palabra para hoy", ref_es: "Salmo 46:10",
      verse_es: "«Estad quietos, y conoced que yo soy Dios.»",
      reflect_es: "Baja el ritmo. Deja el afán y simplemente está con él. La quietud es donde recordamos quién es Dios.",
      prayer_es: "Aquieta mi corazón, Señor. Ayúdame a estar quieto y conocerte. Amén." }
  ]
};
