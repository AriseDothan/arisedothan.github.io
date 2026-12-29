/* Church 13:8 — "Welcome to Church 13:8" orientation pathway content.
 * Each lesson: a short teaching video (added later via `video`), written
 * sections, and a quiz (multiple-choice + true/false) with instant feedback.
 * Content data only — the pathway page (app-orientation.html) renders it and
 * tracks progress in localStorage. Divine pronouns he/him/his are lowercase
 * (except sentence-start), per the Church 13:8 style. Scripture is woven into
 * the essential points; quotations are from the NIV (do NOT label the version).
 * Edit freely; the app reads this file as-is, and we add/refine lessons over time.
 *
 * video: a YouTube/Vimeo EMBED url (e.g. "https://www.youtube.com/embed/XXXX")
 *        or "" to show a friendly "video coming soon" placeholder.
 * links: optional [{label, href}] action buttons shown after the sections.
 * quiz item: { type:'mc', q, options:[...], answer:<index>, explain }
 *         or { type:'tf', q, answer:<true|false>, explain }
 */
window.C138_ORIENTATION = {
  title: 'Welcome to Church 13:8',
  intro: 'Welcome to the family. If you’ve said yes to Jesus and begun to follow him, this is your next step on the journey — and if you’re still exploring, you’re just as welcome here. A short, self-paced walk through who we are: our name, our heart, our rhythms, what we believe, and how we grow together. Take it at your own pace; we’ll save your place.',
  lessons: [
    {
      id: 'name',
      title: 'The Name: Church 13:8',
      subtitle: 'Why we’re called what we’re called.',
      video: '',
      sections: [
        { heading: 'Jesus Christ, the same forever', body: 'Our name comes straight from Scripture — “Jesus Christ is the same yesterday and today and forever” (Hebrews 13:8). (We say it out loud as “Church thirteen eight.”) Every church has to decide what it will be built on. We decided to build on the one thing — the one person — who never changes.' },
        { heading: 'An anchor in a changing world', body: 'Culture shifts. Seasons change. Our own lives can feel uncertain from one year to the next. But the Jesus who loved you yesterday loves you today and will love you forever. He is our anchor (Hebrews 6:19). When we gather as Church 13:8, we’re saying something simple: we are not following a trend, a personality, or a program — we are following him.' }
      ],
      quiz: [
        { type: 'mc', q: 'Our name comes from which verse?', options: ['Hebrews 13:8', 'John 3:16', 'Philippians 4:13', 'Psalm 23:1'], answer: 0, explain: 'Hebrews 13:8 — “Jesus Christ is the same yesterday and today and forever.”' },
        { type: 'tf', q: 'Church 13:8 is named after the church’s street address.', answer: false, explain: 'It’s named after Hebrews 13:8 — the verse about the unchanging Jesus.' },
        { type: 'mc', q: 'What does Hebrews 13:8 tell us about Jesus?', options: ['He changes with the times', 'He is the same yesterday, today, and forever', 'He lived a long time ago', 'He prefers large churches'], answer: 1, explain: 'Jesus never changes — he is our constant in every season.' }
      ]
    },
    {
      id: 'heart',
      title: 'Our Heart: Follow. Become. Do.',
      subtitle: 'The mission that drives everything we do.',
      video: '',
      sections: [
        { heading: 'Three words, one life', body: 'If you ever want to know what Church 13:8 is about, it’s three words: Follow. Become. Do. It begins with Jesus’ own invitation — “Come, follow me” (Matthew 4:19). We follow him, we become like him, and we do what he did. That was the pattern of his first disciples, and it’s the pattern for us.' },
        { heading: 'So what is a disciple?', body: 'Here’s our definition: a disciple is a believer in Christ who, together with others and by the power of the Holy Spirit, intentionally pursues Jesus, is being changed by Jesus, and is actively engaged in the mission of Jesus. Those three movements are exactly Follow (pursue), Become (changed), and Do (his mission) — and notice they’re always lived as a believer, together with others, by the Spirit’s power. Never alone, never on willpower.' },
        { heading: 'Multiplying disciples', body: 'Our vision is simple and enormous at the same time: that people all over Dothan and the Wiregrass would follow Jesus, become like him, and do what he did in the power of the Spirit. His last command was to “go and make disciples of all nations” (Matthew 28:19), so we’re not just trying to gather a crowd — we’re praying to make disciples who make disciples. One person helping the next, over and over, until Jesus’ love reaches our whole region.' }
      ],
      quiz: [
        { type: 'mc', q: 'Our mission is summed up in which three words?', options: ['Hope. Love. Serve.', 'Follow. Become. Do.', 'Gather. Give. Grow.', 'Pray. Read. Obey.'], answer: 1, explain: 'Follow. Become. Do. — follow Jesus, become like him, do what he did.' },
        { type: 'tf', q: 'Our vision is to multiply disciples, not just gather a crowd.', answer: true, explain: 'Jesus’ command was to make disciples (Matthew 28:19) — one friendship at a time.' },
        { type: 'tf', q: 'A disciple pursues Jesus, is being changed by Jesus, and joins his mission — always with others and by the Spirit’s power.', answer: true, explain: 'That’s our definition: pursue (Follow), changed (Become), mission (Do) — as a believer, together with others, by the power of the Holy Spirit.' },
        { type: 'mc', q: 'In our mission, “Become” means…', options: ['Become more religious', 'Become like Jesus', 'Become a member', 'Become a leader'], answer: 1, explain: 'To become like Jesus — formed into his character by the Spirit (Romans 8:29).' }
      ]
    },
    {
      id: 'rhythms',
      title: 'Our Rhythms: Move Up, Move In, Move Out',
      subtitle: 'How we actually live this out together.',
      video: '',
      sections: [
        { heading: 'Up, In, and Out', body: 'A disciple of Jesus lives in three directions at once. We call them our Kingdom Rhythms: Move Up, Move In, and Move Out. They’re not programs to attend — they’re the heartbeat of a life with Jesus.' },
        { heading: 'Move Up — worship', body: 'Move Up is turning our hearts upward to worship Jesus. He told us the Father is seeking those who “worship in the Spirit and in truth” (John 4:23–24). So we gather to sing, to pray, to open Scripture, and to be filled with his Spirit. Everything starts here — with him, not with us.' },
        { heading: 'Move In — a Disciple Making Community', body: 'Move In is where real change happens. The first believers “devoted themselves to the apostles’ teaching and to fellowship, to the breaking of bread and to prayer” (Acts 2:42). A Disciple Making Community (DMC) is a small group learning to become like Jesus together — sharing life, Scripture, prayer, and honest friendship. You were never meant to follow Jesus alone.' },
        { heading: 'Move Out — serving our city', body: 'Move Out is carrying the love of Jesus beyond our walls. He said, “let your light shine before others, that they may see your good deeds and glorify your Father in heaven” (Matthew 5:16). Once a month we Serve the City together — simple, practical help offered freely in his name. Following Jesus always leads us outward.' }
      ],
      links: [
        { label: 'Open Mission & Discipleship', href: '/mission/' },
        { label: 'Find or start a DMC', href: '/dmc/' },
        { label: 'My Daily Mission', href: '/bells/' }
      ],
      quiz: [
        { type: 'mc', q: 'A “DMC” (Move In) is…', options: ['A worship service', 'A Disciple Making Community', 'A giving fund', 'A mission trip'], answer: 1, explain: 'A Disciple Making Community — the kind of shared life the first church had (Acts 2:42).' },
        { type: 'tf', q: '“Move Out” means serving our city with the love of Jesus.', answer: true, explain: 'We let our light shine through good deeds that point people to God (Matthew 5:16).' },
        { type: 'mc', q: '“Move Up” is primarily about…', options: ['Climbing in leadership', 'Worshiping Jesus', 'Moving to a new building', 'Growing the crowd'], answer: 1, explain: 'Worshiping the Father in the Spirit and in truth (John 4:23).' },
        { type: 'tf', q: 'The three rhythms are programs you attend, not a way of life.', answer: false, explain: 'They’re the heartbeat of a disciple’s life — up to God, in with others, out to the world.' }
      ]
    },
    {
      id: 'value-love-jesus',
      title: 'Core Value: Love Jesus',
      subtitle: 'He comes first — before everything.',
      video: '',
      sections: [
        { heading: 'Our first love', body: 'When Jesus was asked for the greatest commandment, he answered: “Love the Lord your God with all your heart and with all your soul and with all your mind” (Matthew 22:37–38). So this is where we start and where we return: we love Jesus. Not as a duty to perform, but as the deepest affection of our hearts. Before we are a church that does anything, we are people who love him.' },
        { heading: 'Everything flows from here', body: 'When our love for Jesus is alive, everything comes alive with it — worship, mission, generosity, community. And when that love grows cold, no amount of activity can replace it. Jesus once said to a busy, hardworking church, “You have forsaken the love you had at first” (Revelation 2:4). So we guard this above all: we keep coming back to him. He is not a means to something else. He is the point.' }
      ],
      quiz: [
        { type: 'mc', q: 'Which value comes first for us?', options: ['Live on Mission', 'Love Jesus', 'Steward Faithfully', 'Live in Community'], answer: 1, explain: 'Love Jesus — the first and greatest commandment (Matthew 22:37–38).' },
        { type: 'tf', q: 'Loving Jesus is mainly a duty to perform.', answer: false, explain: 'It’s the deepest affection of our hearts — love, not mere duty.' },
        { type: 'mc', q: 'Why do we treasure this value most?', options: ['It’s the easiest', 'Everything else flows from loving him', 'It grows the crowd', 'It’s tradition'], answer: 1, explain: 'When our love for Jesus is alive, everything else comes alive with it.' }
      ]
    },
    {
      id: 'value-spirit-led',
      title: 'Core Value: Be Spirit Led',
      subtitle: 'Following the Holy Spirit, not just our own strength.',
      video: '',
      sections: [
        { heading: 'Led, not driven', body: 'Scripture says, “those who are led by the Spirit of God are the children of God” (Romans 8:14). We want to be led — not driven by our own plans, pressure, or cleverness, but guided by the Holy Spirit. That means holding our plans loosely and staying ready to follow him, even when he surprises us.' },
        { heading: 'Listening and obeying', body: 'Being Spirit led is a posture: we listen for his voice in Scripture, in prayer, and in one another, and we obey. Paul put it simply — “keep in step with the Spirit” (Galatians 5:25). It keeps us humble, because we can’t do this in our own power, and expectant, because the Spirit is always at work. We’d rather move slowly with him than quickly without him.' }
      ],
      quiz: [
        { type: 'mc', q: '“Be Spirit Led” means we follow…', options: ['our own strategy', 'the Holy Spirit', 'the latest trend', 'the loudest voice'], answer: 1, explain: 'We’re led by the Spirit of God (Romans 8:14).' },
        { type: 'tf', q: 'We rely mainly on our own cleverness and effort.', answer: false, explain: 'We depend on the Holy Spirit — led, not driven.' },
        { type: 'mc', q: 'Being Spirit led looks like…', options: ['ignoring Scripture', 'listening for and obeying the Spirit', 'doing whatever we want', 'never making plans'], answer: 1, explain: 'Keeping in step with the Spirit (Galatians 5:25) — listening and obeying.' }
      ]
    },
    {
      id: 'value-multiply',
      title: 'Core Value: Multiply Disciples',
      subtitle: 'Not just gathering people — making disciples who make disciples.',
      video: '',
      sections: [
        { heading: 'More than addition', body: 'It would be easy to measure a church by how many people show up. But Jesus didn’t say “gather a crowd” — he said, “go and make disciples of all nations” (Matthew 28:19). We want more than addition; we want multiplication: a disciple who helps someone else follow Jesus, who then helps someone else, and on it goes. That’s how a few followers once reached the world.' },
        { heading: 'This is for you', body: 'Multiplying disciples isn’t reserved for pastors or professionals. Paul told Timothy to take what he’d learned and “entrust [it] to reliable people who will also be qualified to teach others” (2 Timothy 2:2). If you follow Jesus, you can help someone else follow him too — by sharing your life, your story, and what you’re learning.' }
      ],
      quiz: [
        { type: 'mc', q: '“Multiply Disciples” means…', options: ['making disciples who make disciples', 'filling more seats', 'starting more events', 'building bigger buildings'], answer: 0, explain: 'Multiplication — the Great Commission to make disciples (Matthew 28:19).' },
        { type: 'tf', q: 'Multiplying disciples is only the pastors’ job.', answer: false, explain: 'It’s for every follower — entrust what you’ve learned to others (2 Timothy 2:2).' },
        { type: 'mc', q: 'The difference we’re after is…', options: ['addition, not multiplication', 'multiplication, not just addition', 'neither', 'attendance only'], answer: 1, explain: 'More than adding attenders — multiplying disciples.' }
      ]
    },
    {
      id: 'value-community',
      title: 'Core Value: Live in Community',
      subtitle: 'Real life is shared, not solo.',
      video: '',
      sections: [
        { heading: 'You were not meant to be alone', body: 'From the beginning, following Jesus was never a solo project. The first church “devoted themselves… to fellowship” and shared life together — meals, prayer, their needs and their joys (Acts 2:42–47). We believe the Christian life grows best in real relationships, not in isolation. That’s a big reason our Disciple Making Communities matter so much.' },
        { heading: 'Known and carried', body: 'Scripture calls us to “spur one another on toward love and good deeds” and to keep “meeting together… encouraging one another” (Hebrews 10:24–25). Living in community means being truly known — the real you, not the polished version — and being carried by people who love you. It’s harder than going it alone, and far better. We grow into the likeness of Jesus together.' }
      ],
      quiz: [
        { type: 'mc', q: '“Live in Community” means…', options: ['following Jesus on your own', 'sharing real life together', 'only attending services', 'keeping to yourself'], answer: 1, explain: 'Shared life, like the first church (Acts 2:42–47) — we grow best together.' },
        { type: 'tf', q: 'The Christian life is meant to be lived mostly alone.', answer: false, explain: 'We’re to keep meeting and encouraging one another (Hebrews 10:24–25).' },
        { type: 'mc', q: 'Where does this community especially happen?', options: ['a Disciple Making Community', 'the parking lot', 'online only', 'nowhere in particular'], answer: 0, explain: 'A DMC — a small group becoming like Jesus together.' }
      ]
    },
    {
      id: 'value-mission',
      title: 'Core Value: Live on Mission',
      subtitle: 'Every one of us is sent.',
      video: '',
      sections: [
        { heading: 'Sent ones', body: 'After the resurrection, Jesus told his followers, “As the Father has sent me, I am sending you” (John 20:21). Mission isn’t a department of the church or a trip a few people take — it’s who we are. Every follower of Jesus is a sent one. In a real sense we are the church, scattered across the Wiregrass on mission.' },
        { heading: 'Right where you are', body: 'Jesus promised, “you will receive power when the Holy Spirit comes on you; and you will be my witnesses” — beginning right where we are and reaching out from there (Acts 1:8). Living on mission starts with the people already around you: your home, your work, your neighborhood. You don’t need a title or a stage — just love people the way Jesus loves them, pray for them, and be ready to point them to him.' }
      ],
      quiz: [
        { type: 'mc', q: '“Live on Mission” means…', options: ['mission is for a special few', 'every one of us is sent', 'only overseas work counts', 'leave it to the pastors'], answer: 1, explain: '“As the Father has sent me, I am sending you” (John 20:21) — every follower is sent.' },
        { type: 'tf', q: 'Mission is only for missionaries who go overseas.', answer: false, explain: 'We’re his witnesses right where we are, and to the ends of the earth (Acts 1:8).' },
        { type: 'mc', q: 'Living on mission begins…', options: ['right where you are', 'only in another country', 'after years of training', 'once you’re on staff'], answer: 0, explain: 'With the people already around you — home, work, neighborhood.' }
      ]
    },
    {
      id: 'value-steward',
      title: 'Core Value: Steward Faithfully',
      subtitle: 'Everything we have belongs to God.',
      video: '',
      sections: [
        { heading: 'A trust from God', body: 'A steward manages what belongs to another. That’s us. “The earth is the Lord’s, and everything in it” (Psalm 24:1) — our time, money, gifts, relationships, and our very lives are entrusted to us by God, to be used for him. That changes how we hold everything: with open hands.' },
        { heading: 'Faithful with what we’re given', body: 'Of a steward, Scripture says, “those who have been given a trust must prove faithful” (1 Corinthians 4:2). Jesus told a story about servants entrusted with their master’s resources, and the praise went to the faithful ones: “Well done, good and faithful servant!” (Matthew 25:21). So we want to be faithful — generous with our money, intentional with our time, and willing to put our gifts to work. Generosity isn’t a tax on the Christian life; it’s one of its great joys.' }
      ],
      quiz: [
        { type: 'mc', q: '“Steward Faithfully” means…', options: ['what we own is ours to keep', 'handling what God gives us as a trust from him', 'giving only when it’s easy', 'ignoring money entirely'], answer: 1, explain: 'The earth is the Lord’s (Psalm 24:1) — all we have is entrusted to us by God.' },
        { type: 'tf', q: 'Our time and money ultimately belong to us.', answer: false, explain: 'They’re a trust from God, to be used for him — we hold them with open hands.' },
        { type: 'mc', q: 'What does God look for in a steward?', options: ['how much they were given', 'faithfulness with what they have', 'cleverness', 'reputation'], answer: 1, explain: '“Those who have been given a trust must prove faithful” (1 Corinthians 4:2).' }
      ]
    },
    {
      id: 'gospel',
      title: 'The Gospel We Preach',
      subtitle: 'Jesus is Savior, Baptizer, Healer, and Soon-Coming King.',
      video: '',
      sections: [
        { heading: 'Good news, and his name is Jesus', body: 'Everything we are rests on the gospel — “God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life” (John 3:16). Anyone who comes to Jesus is forgiven, made new, and brought home. We don’t preach a system; we preach a Savior.' },
        { heading: 'The Foursquare Gospel', body: 'Our Foursquare family sums up who Jesus is in four truths drawn from Scripture. He is the Savior who forgives us — “salvation is found in no one else” (Acts 4:12). He is the Baptizer with the Holy Spirit — “he will baptize you with the Holy Spirit and fire” (Matthew 3:11). He is the Healer who still heals today (James 5:14–15). And he is the Soon-Coming King — the angels promised this same Jesus “will come back” (Acts 1:11). That four-fold picture of Jesus is where the name “Foursquare” comes from.' }
      ],
      links: [
        { label: 'Walk through the Gospel Story', href: '/gospel/' }
      ],
      quiz: [
        { type: 'mc', q: 'The Foursquare Gospel presents Jesus as Savior, Baptizer, Healer, and…', options: ['Teacher', 'Soon-Coming King', 'Carpenter', 'Prophet'], answer: 1, explain: 'Savior (Acts 4:12), Baptizer (Matthew 3:11), Healer (James 5:14–15), and Soon-Coming King (Acts 1:11).' },
        { type: 'tf', q: 'The word “Foursquare” points to four truths about who Jesus is.', answer: true, explain: 'Savior, Baptizer with the Spirit, Healer, and Soon-Coming King.' },
        { type: 'mc', q: 'We believe Jesus the Healer…', options: ['healed only in Bible times', 'still heals today', 'only heals the soul', 'cannot heal'], answer: 1, explain: 'We believe he still heals today (James 5:14–15).' }
      ]
    },
    {
      id: 'spirit',
      title: 'Living in the Spirit',
      subtitle: 'A Spirit-filled church, empowered for today.',
      video: '',
      sections: [
        { heading: 'Filled and empowered', body: 'We are a Spirit-filled church. On the day of Pentecost the first believers were “all filled with the Holy Spirit” (Acts 2:4), and Scripture calls every one of us to “be filled with the Spirit” (Ephesians 5:18). We believe in the baptism in the Holy Spirit — Jesus filling his people with power to live for him, to love, and to witness. This isn’t for a special few; it’s for every believer who asks. It’s a step on the journey, too — if you haven’t yet, you can seek it now, with a short walk and a prayer to be filled.' },
        { heading: 'Gifts for today', body: 'We believe the gifts of the Spirit are still given today — and we welcome them. Scripture says, “to each one the manifestation of the Spirit is given for the common good” (1 Corinthians 12:7). Speaking in tongues is available to every believer as a personal prayer language (1 Corinthians 14:2, 4), and we lovingly encourage it. God gives his gifts as he wills, to build up his church.' },
        { heading: 'The fruit is the proof', body: 'Here’s the heart of it: the clearest evidence of a Spirit-filled life is not a particular gift — it’s the fruit of the Spirit: love, joy, peace, patience, kindness, and the rest (Galatians 5:22–23). A life that looks more and more like Jesus is the surest sign the Spirit is at work.' }
      ],
      links: [
        { label: 'Be filled with the Spirit', href: '/spirit/' }
      ],
      quiz: [
        { type: 'mc', q: 'What is the clearest evidence of a Spirit-filled life?', options: ['A big personality', 'The fruit of the Spirit', 'Perfect attendance', 'Speaking loudly'], answer: 1, explain: 'The fruit of the Spirit (Galatians 5:22–23) — a life growing to look like Jesus.' },
        { type: 'tf', q: 'We believe the gifts of the Spirit are for today.', answer: true, explain: 'Given to each one for the common good (1 Corinthians 12:7).' },
        { type: 'mc', q: 'Speaking in tongues is available to every believer as…', options: ['a requirement for salvation', 'a personal prayer language', 'a sign of status', 'something only pastors do'], answer: 1, explain: 'A personal prayer language (1 Corinthians 14:2, 4) — available to every believer who seeks it.' }
      ]
    },
    {
      id: 'family',
      title: 'Our Foursquare Family',
      subtitle: 'Who leads us, and the family we belong to.',
      video: '',
      sections: [
        { heading: 'Led by Pastor Brian & Jaclyn', body: 'Church 13:8 is led by Pastor Brian Turner, together with his wife Jaclyn. Brian is a credentialed minister with the Foursquare Church and holds a Master of Divinity. But leadership here isn’t about a title — Scripture says leaders are given “to equip his people for works of service” (Ephesians 4:11–12). That’s the goal: to serve you and help you follow Jesus.' },
        { heading: 'Part of something bigger', body: 'We’re a Foursquare church plant — part of the Foursquare Church, a global family founded in 1923 by the evangelist Aimee Semple McPherson. We’re not on our own. In Christ, Scripture says, we are “fellow citizens with God’s people and also members of his household” (Ephesians 2:19) — joined to a worldwide movement of Spirit-filled, Jesus-centered churches praying and working for the same thing we are.' }
      ],
      links: [
        { label: 'Read our full statement of faith', href: '/beliefs/' }
      ],
      quiz: [
        { type: 'mc', q: 'Church 13:8 is part of which church family?', options: ['The Foursquare Church', 'It’s completely independent', 'A brand-new denomination', 'None of these'], answer: 0, explain: 'We’re a Foursquare church plant — part of a global family (Ephesians 2:19).' },
        { type: 'tf', q: 'Pastor Brian is a credentialed minister with the Foursquare Church.', answer: true, explain: 'Yes — and he holds a Master of Divinity as well.' },
        { type: 'mc', q: 'What are church leaders ultimately for?', options: ['to be served', 'to equip God’s people for works of service', 'to grow the crowd', 'to hold a title'], answer: 1, explain: 'Leaders equip God’s people for works of service (Ephesians 4:11–12).' }
      ]
    },
    {
      id: 'pathway',
      title: 'Your Walk With Jesus',
      subtitle: 'The journey we take together — and your place in it.',
      video: '',
      sections: [
        { heading: 'A journey, not a ladder', body: 'Following Jesus isn’t a one-time event — it’s a journey, and you don’t walk it alone. We picture it like this: exploring who Jesus is, then saying yes to him, being baptized, being filled with his Spirit, getting oriented (that’s this!), joining a Disciple Making Community, finding your part in it, and helping others follow him too. You’ve already heard about most of these in the lessons so far. It isn’t a ranking where some people are “better” — it’s a path of growth, and the Spirit sets the pace. “He who began a good work in you will carry it on to completion” (Philippians 1:6).' },
        { heading: 'Every part matters', body: 'Here’s something we never want you to miss: you don’t have to become a group leader to be a “real” disciple. Scripture says the church is a body with many parts, and “the parts that seem to be weaker are indispensable” (1 Corinthians 12:22). Some open their homes, some care for people, some lead a group’s mission, some facilitate the study — and every one of them is serving Jesus fully. Your job isn’t to climb a ladder; it’s to find the part God has gifted you and pour your life into others from there.' },
        { heading: 'The app walks it with you', body: 'Your Church 13:8 app keeps this journey in front of you on the Mission & Discipleship page — it even checks off steps as you take them, so you can always see your next faithful one. Wherever you are on the path today, there’s a place for you and a next step waiting.' }
      ],
      links: [
        { label: 'See your walk with Jesus', href: '/mission/' }
      ],
      quiz: [
        { type: 'tf', q: 'The pathway is a ranking where some disciples are “better” than others.', answer: false, explain: 'It’s a journey of growth, not a ladder — and every part of the body matters (1 Corinthians 12).' },
        { type: 'mc', q: 'To grow as a disciple on the pathway, you need to…', options: ['become a group leader', 'find the part God gifted you and serve from there', 'do everything perfectly', 'have it all figured out first'], answer: 1, explain: 'Host, care, mission, facilitate — every part is serving Jesus fully (1 Corinthians 12:22).' },
        { type: 'mc', q: 'Where can you see your journey and your next step?', options: ['nowhere', 'the Mission & Discipleship page in the app', 'only at a Sunday service', 'you can’t'], answer: 1, explain: 'The app keeps your walk with Jesus in front of you and checks off steps as you take them.' }
      ]
    },
    {
      id: 'next',
      title: 'Your Next Step',
      subtitle: 'You have a place here.',
      video: '',
      sections: [
        { heading: 'Come as you are', body: 'Here’s something we never want you to miss: you don’t have to clean yourself up or have it all figured out to belong here. Jesus’ invitation is wide open — “Come to me, all you who are weary and burdened, and I will give you rest” (Matthew 11:28). He meets us in grace, and then, by his Spirit, he leads us. There’s a place for you.' },
        { heading: 'Your next step: community', body: 'After today, the next step is others. Get into the everyday rhythm of a Daily Mission — the simple B.E.L.L.S. habits of living sent — and into a Disciple Making Community, where we read his Word, obey it, and spur one another on. Start praying for your “My One”: the few people God has already put in your life. “To all who did receive him, to those who believed in his name, he gave the right to become children of God” (John 1:12). You belong — so reach out, and let’s take the next step together.' }
      ],
      links: [
        { label: 'Mission & Discipleship', href: '/mission/' },
        { label: 'Find or start a DMC', href: '/dmc/' },
        { label: 'Say hello', href: '/connect/' },
        { label: 'Give', href: '/give/' }
      ],
      quiz: [
        { type: 'mc', q: 'A great first step to get connected is to…', options: ['Wait to be noticed', 'Reach out and say hello', 'Have it all figured out first', 'Join the staff'], answer: 1, explain: 'Just reach out — say hello and let us know you’re here.' },
        { type: 'tf', q: 'You have to have your life all figured out before you can belong.', answer: false, explain: 'Come as you are — “Come to me, all you who are weary and burdened” (Matthew 11:28).' },
        { type: 'mc', q: 'Joining a Disciple Making Community (Move In) helps you…', options: ['stay anonymous', 'become like Jesus with others', 'skip church', 'lead immediately'], answer: 1, explain: 'A DMC is where we become like Jesus together, in real community.' }
      ]
    }
  ]
};
