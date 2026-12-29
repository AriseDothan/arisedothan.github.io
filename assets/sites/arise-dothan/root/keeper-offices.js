/* The Daily Offices — Pastor Brian's own Morning, Midday, and Evening prayers,
   transcribed verbatim for the Plan Keeper's Rule of Life.
   Served at /keeper-offices.js and precached for offline praying.

   Each section: { t: title, b: [ [kind, text], ... ] }
     kind 'r' = rubric / instruction (how to pray — shown quietly in italics)
     kind 'p' = prayer or body (prayed slowly)
     kind 'v' = set text / verse (Creed, Lord's Prayer, Gloria, Scripture) —
                newlines are preserved as line breaks and centered.
   Scripture references inside the text are linkified to the NIV 2011 by the
   office page. Divine address is kept exactly as Pastor Brian wrote it. */
window.OFFICES = {

  morning: {
    key: 'morning',
    title: 'A Morning Office of Prayer',
    subtitle: 'Abiding in Christ, formed by Scripture, empowered by the Spirit',
    sections: [
      { t: 'Silence and Contemplation', b: [
        ['r', `Sit comfortably with your Bible nearby. Release your hurry. Spend three to five minutes in silence, returning your attention gently to Jesus whenever your mind wanders.`],
        ['p', `Father, Son, and Holy Spirit, I come into your presence with gratitude. Before I speak, you know me. Before I accomplish anything, you love me. Before I enter the responsibilities of this day, you are already there.`],
        ['p', `I receive this morning as your gift. I surrender my hurry, my need to control, and my desire to prove myself. Quiet the noise within me. Gather my scattered thoughts and turn my heart toward you.`],
        ['p', `Jesus, you are the vine, and I am a branch. Teach me to abide in you. Let my life and ministry flow from communion with you.`],
        ['p', `Holy Spirit, make me attentive to the Father's love, the words of Jesus, and your presence within me. Form in me a heart that listens and a will that obeys.`],
        ['p', `Here I am, Lord. I belong to you.`],
        ['r', `Remain silent. You may return slowly to these words:`],
        ['v', `"Speak, Lord, for your servant is listening."`],
        ['r', `Read a psalm or a short passage from the Gospels. Receive its words prayerfully. Pause over a phrase that draws your attention, considering it in the context of the passage.`]
      ]},
      { t: 'Prayer of Indifference', b: [
        ['p', `Heavenly Father, I come before You with an open heart and surrendered will. Lord, make me indifferent to everything except Your will. Free me from my own ambitions, preferences, expectations, and attachments. Remove anything within me that would prevent me from hearing Your voice and following Your leading. If You call me to go, I will go. If You call me to stay, I will stay. If You call me to move forward, I will move forward. If You call me to wait, I will wait. I surrender my plans, my desires, my ministry, my future, and my understanding of what should happen. Holy Spirit, search my heart. Reveal where I am holding too tightly to my own way. Give me the grace to release what I want so that I may fully embrace what You desire. Above all else, I want Jesus. I want Your kingdom, Your purposes, and Your glory. Father, not my will, but Yours be done. Nothing more. Nothing less. Nothing else. In Jesus' name, Amen.`]
      ]},
      { t: 'Intercession for Two People', b: [
        ['r', `Name the two people on your monthly prayer list. Pause over each person individually.`],
        ['p', `Father, I bring before you [name] and [name]. Thank you for creating them in your image and loving them with a love deeper than I can comprehend.`],
        ['p', `Draw them near to Jesus. Where they do not yet know you, awaken faith and bring them into the joy of salvation. Where they already follow you, deepen their roots in your love and strengthen their obedience to your Word.`],
        ['p', `You know their circumstances, relationships, burdens, and hidden struggles. Give them daily bread, wise counsel, faithful companions, and courage for the responsibilities before them. Bring healing where they are wounded, clarity where they are confused, and hope where they are discouraged.`],
        ['p', `Protect them from evil and deliver them from whatever holds them captive. Let truth overcome deception, forgiveness interrupt bitterness, and your peace steady their hearts.`],
        ['p', `Holy Spirit, fill them with your presence. Give them wisdom to recognize your leading and courage to take their next faithful step.`],
        ['p', `Show me whether there is a practical way I can serve them today. Make my intercession attentive, persistent, and full of love.`],
        ['r', `Pause to pray specifically for each person. Allow room for prayer in the Spirit, with your mind engaged and your heart submitted to Scripture.`]
      ]},
      { t: 'Intercession for Two Countries', b: [
        ['r', `Name today's two countries — for example, Venezuela and Nigeria.`],
        ['p', `Lord of all the earth, I lift before you [country] and [country]. Every person within their borders bears your image. Every language, people, and culture is known to you.`],
        ['p', `Let the good news of Jesus Christ be heard and understood. Raise up faithful witnesses, strengthen local churches, and form disciples who make disciples. Give pastors, missionaries, and Christian leaders wisdom, humility, integrity, and endurance.`],
        ['p', `Protect those who suffer for their faith. Give them courage without hatred, wisdom without fear, and the comfort of your abiding presence. Open doors for worship, witness, and the faithful teaching of Scripture.`],
        ['p', `Grant those who govern a concern for truth, justice, and the common good. Restrain corruption, exploitation, violence, and the abuse of power. Protect children and vulnerable adults. Bring relief to those facing hunger, displacement, disease, or war.`],
        ['p', `Strengthen peacemakers. Provide honest work, just institutions, accessible education, and compassionate care. Help your church serve its neighbors with generosity and courage.`],
        ['p', `Pour out your Spirit. Let salvation, healing, reconciliation, and holiness bear witness to the reign of Jesus. Gather people from these nations into the great multitude that will worship before your throne.`]
      ]},
      { t: 'Prayer for "the Least of These"', b: [
        ['p', `Jesus, you draw near to the hungry, the thirsty, the stranger, the unclothed, the sick, and the imprisoned. Give me eyes to recognize the people I am tempted to overlook.`],
        ['p', `I pray for those without sufficient food, safe housing, clean water, companionship, or protection. Remember refugees, immigrants, people experiencing homelessness, and those living under oppression.`],
        ['p', `Draw near to children who are neglected or abused, older adults who are forgotten, people with disabilities who are excluded, and those whose labor is exploited. Comfort the grieving and the lonely. Bring freedom and help to those trapped in addiction, trafficking, or destructive relationships.`],
        ['p', `Provide through your people and through those who serve the common good. Strengthen caregivers, counselors, social workers, relief workers, and ministries of mercy.`],
        ['p', `Forgive my indifference. Deliver me from treating people as projects or problems. Teach me to receive them as neighbors with names, dignity, gifts, and stories.`],
        ['p', `Show me whom I can welcome, feed, visit, encourage, defend, or serve. Let my prayers become embodied love, and let my generosity carry the humility of Jesus.`]
      ]},
      { t: 'Salvation for My Immediate and Extended Family', b: [
        ['p', `Father, I entrust my household and my extended family to your faithful love.`],
        ['p', `I pray for Jaclyn, Christian, Austin, Kirstin, Rhema Grace, my grandchildren, and every member of our family. I bring before you our parents, siblings, relatives by marriage, nieces, nephews, cousins, and generations still to come.`],
        ['r', `Name family members individually, especially those whose salvation is on your heart.`],
        ['p', `Draw each one to Jesus. By your Spirit, open their hearts to the truth of the gospel. Bring conviction that leads to repentance, faith that rests in Christ, and the assurance of belonging to you.`],
        ['p', `Where faith has been wounded by disappointment, hypocrisy, suffering, or unanswered questions, meet them with truth and patient love. Bring trustworthy Christians into their lives. Remove obstacles that obscure the beauty of Jesus.`],
        ['p', `Keep our children and grandchildren close to you as they grow. Let them encounter your love personally and learn to follow you freely and faithfully.`],
        ['p', `Make our home a place where the gospel is credible: where we repent, forgive, speak truth, practice hospitality, and love one another well. Guard me from anxiety, manipulation, and self-righteousness. Give me patience to trust your work and courage to speak when love calls for words.`],
        ['p', `May our family become a testimony to your grace, passing faith, mercy, and truth from one generation to the next.`]
      ]},
      { t: 'Healing for My Immediate and Extended Family', b: [
        ['p', `Jesus Christ, our Savior and Healer, I bring before you the needs of my family.`],
        ['r', `Name each person and the healing they need.`],
        ['p', `I ask boldly for healing in their bodies. Relieve pain, restore strength, and bring recovery from illness and injury. Bring healing to troubled minds and wounded hearts. Restore healthy relationships and give freedom from destructive patterns.`],
        ['p', `Holy Spirit, minister where words cannot reach. Comfort those who are frightened, exhausted, or discouraged. Let them know they are loved and accompanied.`],
        ['p', `Guide physicians, nurses, counselors, and caregivers. Give wisdom concerning treatment, medication, rest, nutrition, and the care of the body. Provide access to the help each person needs.`],
        ['p', `We welcome your healing gifts and your compassionate power. Keep us faithful in prayer, patient in uncertainty, and generous in practical care.`],
        ['p', `Where healing is delayed, sustain hope and deepen trust. Let no one carry shame or feel abandoned in suffering. Keep us close to Jesus and close to one another as we await the day when death, mourning, crying, and pain will be no more.`]
      ]},
      { t: 'Dothan and the Wiregrass', b: [
        ['p', `Father, I lift before you Dothan and the whole Wiregrass region. Thank you for the people, neighborhoods, churches, schools, businesses, farms, and institutions that make up our shared life.`],
        ['p', `Let your kingdom come and your will be done here as in heaven.`],
        ['p', `Draw people to salvation in Jesus Christ. Awaken those who have never heard the gospel clearly, restore those who have wandered, and renew those whose faith has grown weary.`],
        ['p', `Send revival marked by repentance, holiness, reconciliation, generosity, and enduring love. Let the power of your Spirit bring bold witness, compassionate ministry, and freedom from sin. Give us discernment to recognize your work and humility to be corrected by your Word.`],
        ['p', `Unite the churches of our region around Jesus Christ. Heal rivalry, suspicion, prejudice, and pride. Help pastors pray for one another, celebrate one another's faithfulness, and work together for the good of our neighbors. Give us grace to honor real differences while pursuing the unity you have given us in Christ.`],
        ['p', `May our shared worship, service, and witness become a sign and foretaste of the new heaven and new earth: people reconciled to God and one another, creation cherished, justice practiced, and Jesus honored as Lord.`],
        ['p', `Bless our public servants, first responders, educators, healthcare workers, and community leaders. Give them wisdom, integrity, and compassion.`],
        ['p', `Show me how to love this region faithfully. Make me a peaceful presence, a truthful voice, and a willing servant.`]
      ]},
      { t: 'Local, State, and Federal Government Leaders', b: [
        ['p', `Sovereign Father, you call your people to offer prayers, intercessions, and thanksgiving for all people, including those entrusted with public authority. I bring before you our local, state, and federal government leaders.`],
        ['p', `I pray for Dothan's mayor, city commissioners, and public administrators; our county commissioners, judges, sheriffs, and other local officials; and those who serve communities throughout the Wiregrass.`],
        ['p', `I pray for Alabama's governor, legislators, judges, and state agencies. I pray for our president and vice president, members of Congress, federal judges, and all who carry responsibilities within our national government.`],
        ['r', `Name particular leaders and decisions that are on your heart.`],
        ['p', `Give them wisdom to recognize what is right, humility to receive sound counsel, and courage to act with integrity. Draw them to Jesus and surround them with people who speak truthfully and serve faithfully.`],
        ['p', `Protect their families and sustain their health. Keep them attentive to the people affected by their decisions, especially those whose voices are easily overlooked.`],
        ['p', `Restrain corruption, dishonesty, cruelty, and the abuse of power. Bring wrongdoing into the light and establish just accountability. Help those in authority protect human dignity, administer justice impartially, steward public resources faithfully, and pursue peace.`],
        ['p', `Guide decisions concerning education, healthcare, public safety, employment, housing, and the care of creation. Protect freedom of conscience and religious liberty for all. Give our leaders a willingness to cooperate across differences for the good of the people they serve.`],
        ['p', `Holy Spirit, search my own heart as I pray. Free me from contempt, fear, partisan idolatry, and the temptation to excuse wrongdoing among those I favor. Help me honor people, assess policies honestly, speak with grace, and remain faithful to Jesus above every political allegiance.`],
        ['p', `Form me as a shepherd who cares for people affected by public decisions, a scholar who seeks understanding before speaking, and a statesman who pursues truth, justice, mercy, and reconciliation.`],
        ['p', `May we live peaceful and godly lives, serve our neighbors faithfully, and bear clear witness to the kingdom of Jesus Christ. Amen.`]
      ]},
      { t: 'The Foursquare Church and Its Leadership', b: [
        ['p', `Jesus, Head of the church, I pray for the Foursquare family throughout the world.`],
        ['p', `Keep us faithful to you as Savior, Baptizer with the Holy Spirit, Healer, and Soon-Coming King. Let our proclamation remain rooted in Scripture, centered on your person, and empowered by your Spirit.`],
        ['p', `Bless those entrusted with leadership at every level — internationally, nationally, regionally, and locally. Strengthen our pastors, missionaries, church planters, chaplains, educators, and ministry teams.`],
        ['r', `Name leaders you know and those under whose care you serve.`],
        ['p', `Give them wisdom for difficult decisions, courage to tell the truth, and humility to receive correction. Guard their marriages, families, health, and spiritual lives. Surround them with honest friends and trustworthy accountability.`],
        ['p', `Keep our churches safe for children and vulnerable people. Bring hidden wrongdoing into the light, protect those who have been harmed, and establish faithful practices of care and responsibility.`],
        ['p', `Renew our love for prayer, worship, evangelism, disciple-making, and mission. Raise up women and men who lead with the character of Jesus. Let spiritual gifts flourish in love, with discernment and good order.`],
        ['p', `Make us generous partners in your wider church and faithful witnesses among all peoples.`]
      ]},
      { t: 'Northside Methodist Academy', b: [
        ['p', `Father, I pray for Northside Methodist Academy — its administration, teachers, staff, students, and parents.`],
        ['p', `Give administrators wisdom, fairness, courage, and compassion. Help them establish a school culture where truth is honored, learning flourishes, and people are treated with dignity.`],
        ['p', `Strengthen teachers and staff in their daily work. Renew those who are tired, encourage those who feel unseen, and provide what they need to serve well.`],
        ['p', `Bless every student. Help them grow in knowledge, character, wisdom, and love. Protect those facing bullying, loneliness, anxiety, family hardship, or struggles with learning. Let each child be noticed and supported.`],
        ['p', `Draw students to a living faith in Jesus. Give them freedom to ask honest questions and guidance to understand Scripture faithfully.`],
        ['p', `Bless parents and caregivers with patience, provision, and wisdom. Strengthen cooperation between home and school.`],
        ['p', `In my classroom, make me attentive, prepared, fair, and kind. Help me see the child beneath the behavior. Give me calm authority, clear expectations, appropriate boundaries, and a ready sense of joy. Let my teaching make room for curiosity, and let my conduct commend the truth I teach.`]
      ]},
      { t: 'Kelly Springs, Girard, and South Dale', b: [
        ['p', `God of wisdom and compassion, I pray for Kelly Springs Elementary School, Girard Elementary School, and South Dale Middle School.`],
        ['p', `Bless their principals, teachers, counselors, support staff, students, and families. Grant them safety, adequate resources, strong relationships, and the conditions they need for learning.`],
        ['p', `Strengthen those serving children with complex needs. Give them patience, skill, and support. Protect children facing abuse, neglect, hunger, instability, or fear. Help responsible adults recognize concerns and respond wisely.`],
        ['p', `Encourage students who struggle academically or socially. Give them confidence to learn, courage to ask for help, and friendships that nurture kindness.`],
        ['p', `May Christians within these school communities reflect Jesus through honesty, diligence, compassion, and respectful service. Help churches become dependable neighbors who listen carefully and meet practical needs.`],
        ['p', `Show Church 13:8 how to serve these schools with humility, consistency, and love.`]
      ]},
      { t: 'Church 13:8 and Those Being Discipled', b: [
        ['p', `Lord Jesus, Church 13:8 belongs to you. Build your church, and shape us into a people who gladly participate in your kingdom by multiplying disciples across our city.`],
        ['p', `Keep our vision clear: to see people in Dothan follow Jesus, become like him, and do what he did in the power of the Spirit.`],
        ['p', `Form our life together through our kingdom rhythms:`],
        ['p', `As we Move Up, teach us to worship Jesus with reverence, joy, surrender, and faith.`],
        ['p', `As we Move In, build authentic disciple-making community where people are known, Scripture is obeyed, burdens are shared, and gifts are offered in love.`],
        ['p', `As we Move Out, send us into everyday life as witnesses who serve our neighbors, proclaim the gospel, and make disciples who make disciples.`],
        ['p', `Root our values deeply within us: Love Jesus, Be Spirit Led, Multiply Disciples, Live in Community, Live on Mission, and Steward Faithfully.`],
        ['p', `Bless those currently being discipled through this ministry.`],
        ['r', `Name them one by one.`],
        ['p', `Bring each person toward maturity in Christ. Strengthen their understanding of Scripture, their life of prayer, their freedom from sin, and their willingness to obey. Help them discover and use the gifts you have entrusted to them.`],
        ['p', `Provide faithful leaders, healthy relationships, suitable gathering places, and resources for the work you are calling us to do. Give us patience with your timing and courage for the next faithful step.`],
        ['p', `Bless Jaclyn and me as we serve together. Protect our marriage, our family, and our joy in you. Keep our leadership prayerful, accountable, and tenderhearted.`],
        ['p', `Let gathered worship and everyday disciple-making strengthen one another. Give us fruit that remains and a love for people that grows deeper as the work grows.`]
      ]},
      { t: 'Those Who Consider Me Their Enemy', b: [
        ['p', `Father, I bring before you those who regard me with hostility, distrust, resentment, or opposition.`],
        ['p', `You know their stories and mine. You see clearly where I see only in part.`],
        ['p', `Bless them with what is truly good. Draw them near to Jesus. Meet their needs, protect their families, heal their wounds, and lead them into truth and peace.`],
        ['p', `Search my conduct. Where I have sinned against them, give me courage to confess, make amends, and change. Where misunderstanding has divided us, open a way for honest conversation.`],
        ['p', `Where I have been wronged, free me from revenge, contempt, and the desire to humiliate. Help me entrust judgment to you.`],
        ['p', `Give me wisdom to pursue peace with appropriate boundaries and truthful speech. Protect everyone involved from further harm.`],
        ['p', `Teach me to love as Jesus loves and to leave room for your grace to work in ways I cannot yet imagine.`]
      ]},
      { t: 'Confession and Forgiveness', b: [
        ['r', `Pause in silence. Ask the Holy Spirit to search your heart. Name particular sins honestly.`],
        ['p', `Most merciful Father, I confess that I have sinned in thought, word, and deed, through what I have done and what I have left undone.`],
        ['p', `I have not loved you with my whole heart. I have not loved my neighbor as myself.`],
        ['p', `Forgive my pride, impatience, defensiveness, and unbelief. Forgive careless words, unkind judgments, neglected responsibilities, and opportunities for love that I have passed by.`],
        ['p', `Forgive the times I have sought recognition more eagerly than faithfulness, trusted my own understanding without prayer, or spoken beyond what I truly knew.`],
        ['p', `Have mercy on me for the sake of Jesus Christ, who died and rose again for our salvation. Cleanse me and renew a steadfast spirit within me.`],
        ['p', `Holy Spirit, lead me into repentance that bears fruit. Show me where confession, restitution, apology, or changed behavior is needed. Give me courage to obey.`],
        ['p', `I receive your forgiveness with gratitude. Help me forgive those who have sinned against me, bringing my wounds into your care and releasing my claim to revenge.`],
        ['p', `Thank you that in Christ I may come into the light, receive mercy, and begin again.`],
        ['r', `Rest briefly in the promise of 1 John 1:9: God is faithful and just to forgive and cleanse those who confess their sins.`]
      ]},
      { t: "The Apostles' Creed", b: [
        ['v', `I believe in God, the Father almighty,
creator of heaven and earth.

I believe in Jesus Christ, his only Son, our Lord.
He was conceived by the power of the Holy Spirit
and born of the Virgin Mary.
He suffered under Pontius Pilate,
was crucified, died, and was buried.
He descended to the dead.
On the third day he rose again.
He ascended into heaven,
and is seated at the right hand of the Father.
He will come again to judge the living and the dead.

I believe in the Holy Spirit,
the holy catholic Church,
the communion of saints,
the forgiveness of sins,
the resurrection of the body,
and the life everlasting.

Amen.`]
      ]},
      { t: "The Lord's Prayer", b: [
        ['v', `Our Father, who art in heaven,
hallowed be thy name.
Thy kingdom come,
thy will be done,
on earth — in Dothan and the Wiregrass — as it is in heaven.

Give us this day our daily bread.
And forgive us our trespasses,
as we forgive those who trespass against us.
And lead us not into temptation,
but deliver us from evil — and the evil one.

For thine is the kingdom,
and the power,
and the glory,
forever and ever.

Amen.`]
      ]},
      { t: 'Holy Communion', b: [
        ['r', `Set bread and a cup of grape juice before you. Read 1 Corinthians 11:23-26 slowly. Remember that you receive this meal as a member of Christ's body, joined to his people near and far.`],
        ['p', `Lord Jesus, thank you for welcoming me to your table by grace. I come trusting in your mercy and in the sufficiency of your sacrifice.`],
        ['p', `On the night you were betrayed, you took bread, gave thanks, broke it, and gave it to your disciples as your body given for them. You took the cup as the new covenant in your blood and commanded your people to remember you.`],
        ['p', `Holy Spirit, turn my attention fully toward Jesus. Deepen my communion with him and my love for his whole church.`],
        ['r', `Take the bread.`],
        ['p', `Jesus, I remember your body given for me. Thank you for entering our suffering and giving yourself for our salvation. By faith, I receive with gratitude.`],
        ['r', `Eat the bread. Pause.`],
        ['r', `Take the cup.`],
        ['p', `Jesus, I remember your blood shed for the forgiveness of sins. Thank you for the new covenant and for reconciling me to the Father. By faith, I receive with gratitude.`],
        ['r', `Drink from the cup. Pause.`],
        ['p', `Risen Lord, nourish my faith and strengthen me to love. Heal what is wounded, restore what is divided, and make me willing to give myself in service to others.`],
        ['p', `As I remember your death, I rejoice in your resurrection and await your coming. Keep me faithful until the day I share the feast of your kingdom with all your people.`],
        ['v', `Amen. Come, Lord Jesus.`]
      ]},
      { t: 'Anointing and Sending in the Holy Spirit', b: [
        ['r', `Place a small amount of oil on your fingertip and make the sign of the cross on your forehead.`],
        ['p', `Father, I mark my forehead with oil in the sign of the cross as a sign of my belonging to Jesus and my dependence upon the Holy Spirit.`],
        ['p', `Thank you that your Spirit dwells within your people. Fill me afresh today. I offer you my body, mind, emotions, words, work, and relationships.`],
        ['p', `Let the cross shape my ambitions and your resurrection strengthen my hope.`],
        ['p', `Send me to follow Jesus, become like him, and do what he did in the power of his Spirit.`],
        ['p', `Anoint me to proclaim good news, serve the poor, pray for the sick, welcome the stranger, make disciples, and bear faithful witness to your kingdom.`],
        ['p', `Give me boldness with gentleness, spiritual hunger with discernment, and expectancy grounded in Scripture. Let your gifts operate through love, and let the fruit of the Spirit give credibility to my witness.`],
        ['p', `Form me as a shepherd who knows, feeds, protects, and serves your people.`],
        ['p', `Form me as a scholar who loves truth, studies diligently, interprets Scripture faithfully, and remains teachable.`],
        ['p', `Form me as a statesman who listens carefully, speaks truthfully, builds bridges, and serves the common good with integrity.`],
        ['p', `Make me sane, sensitive, and sensible: sound in judgment, tender toward people, and wise in action. Keep me sober-minded, courageous, and compassionate.`],
        ['p', `Guide my speech. Help me distinguish between your leading, my own desires, and the pressures around me. Give me willingness to test impressions by Scripture, seek wise counsel, and receive correction.`],
        ['p', `Order my steps today. Help me recognize interruptions that call for love and responsibilities that require patient attention.`],
        ['p', `I go in the name of Jesus, under his authority, and in the power of the Holy Spirit.`],
        ['r', `Spend several minutes praying in the Spirit, including in tongues as you are enabled. Pray also with understanding. Yield the day ahead to God.`]
      ]},
      { t: 'The Whole Armor of God', b: [
        ['r', `Read Ephesians 6:10-20 slowly. Stand, if you wish, as an expression of your readiness to remain faithful to Jesus.`],
        ['p', `Heavenly Father, I come before you in the name of Jesus Christ. Strengthen me in the Lord and in his mighty power. My confidence rests in your faithfulness, the victory of Jesus, and the presence of the Holy Spirit.`],
        ['p', `I acknowledge that our struggle is against the devil and his schemes, against rulers and authorities, against the powers of this dark world, and against the spiritual forces of evil in the heavenly realms. Keep me mindful that people are not my enemy. Teach me to resist evil while loving people, seeking reconciliation, and speaking truth with grace.`],
        ['p', `In submission to you, I resist Satan and every demonic work that seeks to deceive, accuse, tempt, divide, intimidate, or draw us away from Jesus. Deliver us from evil. Expose the enemy's schemes, frustrate his purposes, and strengthen your people to stand firm.`],
        ['p', `Guard me from fear, fascination with darkness, and careless assumptions about spiritual activity. Give me discernment rooted in Scripture, humility to receive counsel, and courage to obey what you have clearly revealed.`],
        ['p', `Father, I receive the whole armor you provide.`],
        ['p', `Fasten the belt of truth around me. Establish me in the truth of your Word and the faithfulness of Jesus. Expose lies I have believed and dishonesty I have tolerated. Make me truthful in my thoughts, words, relationships, and conduct. Help me recognize deception and remain anchored in the gospel.`],
        ['p', `Clothe me with the breastplate of righteousness. Thank you that I am received through Jesus Christ. Guard my heart against accusation and against the temptation to excuse sin. Lead me into practical holiness, integrity, justice, and love. Where I have sinned, bring me quickly to repentance and renewed obedience.`],
        ['p', `Fit my feet with the readiness that comes from the gospel of peace. Steady me in the peace Christ has made through his cross. Make me ready to carry his good news into every place you send me. Keep me from spreading hostility, stirring division, or answering anger with anger. Help me stand firmly and walk peaceably.`],
        ['p', `Help me take up the shield of faith. When the evil one directs fiery arrows of temptation, accusation, fear, or discouragement against me, strengthen my trust in your character and promises. Help me bring troubling thoughts into the light and answer deception with truth. Sustain my faith when circumstances are difficult and answers are delayed.`],
        ['p', `Place the helmet of salvation upon me. Guard my mind with the assurance that I belong to Jesus. Renew my thinking through Scripture. Protect me from despair and confusion, and keep the hope of your final redemption before me. Let the saving work of Christ shape how I understand myself, my circumstances, and my future.`],
        ['p', `Teach me to take up the sword of the Spirit, which is the word of God. Bring Scripture to remembrance and help me understand it faithfully. Give me wisdom to apply your Word in temptation, suffering, and spiritual opposition. Keep me from twisting Scripture to serve my preferences. Let your truth correct me, strengthen me, and guide my witness.`],
        ['p', `Holy Spirit, teach me to pray at all times with every kind of prayer and petition. Keep me spiritually alert, patient, and persistent. Help me pray with understanding and in the Spirit, remaining attentive to you throughout the day.`],
        ['p', `Strengthen Jaclyn, our family, Church 13:8, and all your people to stand together in faith. Protect our unity, deepen our love, and help us bear one another's burdens. Remember believers facing persecution, temptation, exhaustion, or opposition. Give them endurance and faithful companions.`],
        ['p', `As Paul asked for prayer, I ask you to give me words whenever I speak, so that I may make known the mystery of the gospel with boldness. Strengthen pastors, missionaries, teachers, and every believer to speak of Jesus clearly and courageously.`],
        ['p', `Let spiritual opposition deepen our dependence on you and strengthen our faithfulness. Help us overcome evil with good, persevere in love, and continue making disciples in the power of the Holy Spirit.`],
        ['p', `Having put on your whole armor, help me stand firm today: grounded in truth, walking in righteousness, ready with the gospel of peace, trusting your promises, assured of salvation, guided by your Word, and persevering in prayer.`],
        ['p', `Jesus Christ is Lord. To him belong my allegiance, my obedience, and my praise.`],
        ['p', `In his mighty name, Amen.`]
      ]},
      { t: 'Thanksgiving and Praise', b: [
        ['p', `Father, I thank you for the gift of this day, for breath in my lungs, for daily bread, and for mercies I have already received.`],
        ['p', `Thank you for Jaclyn, our children and grandchildren, our extended family, our friends, and the people you have entrusted to our care.`],
        ['p', `Thank you for the privilege of teaching, studying, shepherding, and serving. Thank you for your church, for Church 13:8, and for the opportunity to love Dothan and the Wiregrass.`],
        ['p', `Thank you for answered prayers and for your presence in the prayers whose answers I still await.`],
        ['p', `Jesus, I praise you as Savior, Healer, Shepherd, and King. You have conquered sin and death. You are faithful in every season, and your kingdom will have no end.`],
        ['p', `Holy Spirit, thank you for your comforting presence, your transforming work, and your power for witness. Continue to form Christ in me throughout this day.`],
        ['p', `I entrust to you what I cannot control. I receive the work you have given me and the grace to do it. Help me carry an awareness of your presence into every room, conversation, lesson, and task.`],
        ['p', `May my life today bring honor to the Father, reflect the character of Jesus, and bear the fruit of the Holy Spirit.`],
        ['v', `Glory to the Father,
and to the Son,
and to the Holy Spirit,
now and forever.`],
        ['v', `Your kingdom come. Your will be done.
Here I am, Lord. Send me.
Amen.`]
      ]}
    ]
  },

  midday: {
    key: 'midday',
    title: 'A Midday Office of Prayer',
    subtitle: 'Returning to Jesus in the midst of the day',
    sections: [
      { t: 'Pause and Become Still', b: [
        ['r', `Set aside your work briefly. Take a few unhurried breaths and become attentive to God.`],
        ['p', `Father, Son, and Holy Spirit, you are here with me.`],
        ['p', `I pause to receive your love and renew my attention to you. Quiet the noise within me. Help me release the morning and meet the rest of this day with grace.`],
        ['p', `Jesus, I belong to you. Keep me abiding in you.`],
        ['r', `Remain silent for a few moments.`]
      ]},
      { t: 'Receive the Word', b: [
        ['r', `Recall Jesus' words in John 15:5:`],
        ['v', `"I am the vine, you are the branches."`],
        ['p', `Jesus, you are the source of my life and the strength of my service. Renew my dependence on you. Let my words, decisions, and actions bear fruit through fellowship with you.`]
      ]},
      { t: 'Give Thanks and Receive Mercy', b: [
        ['p', `Father, thank you for sustaining me this morning.`],
        ['r', `Name one gift or moment of grace.`],
        ['r', `Show me where I have responded faithfully and where I need your forgiveness. Pause briefly.`],
        ['p', `Forgive my impatience, careless words, distracted attention, and missed opportunities to love. Help me receive your mercy and repair whatever needs my attention.`],
        ['p', `I release resentment and entrust difficult moments to you. Give me grace for a fresh beginning.`]
      ]},
      { t: 'Pray for My School Community', b: [
        ['p', `Father, bless Northside Methodist Academy — its administration, teachers, staff, students, and parents.`],
        ['p', `Give wisdom to those making decisions, strength to those who are tired, and encouragement to those who feel unseen.`],
        ['p', `I bring before you [name a student, colleague, or family]. You know what they need. Draw near with truth, provision, healing, and peace.`],
        ['p', `In my classroom, help me see each student clearly. Give me patience with those who struggle, calm authority when correction is needed, and wisdom to recognize what lies beneath disruptive behavior.`],
        ['p', `Let my teaching be clear, my expectations fair, and my manner kind. Help my students grow in understanding, character, and the knowledge of Jesus.`]
      ]},
      { t: 'Be Strengthened in the Spirit', b: [
        ['p', `Holy Spirit, fill me afresh for the hours ahead.`],
        ['p', `Strengthen me against temptation and the schemes of the evil one. Guard my mind with truth and my heart with righteousness. Steady my steps in the gospel of peace, strengthen my faith, and bring your Word to remembrance.`],
        ['p', `Keep me mindful that people are not my enemy. Help me respond to difficulty with discernment, courage, and love.`],
        ['p', `Form in me a shepherd's care, a scholar's humility, and a statesman's wisdom. Make me sound in judgment, sensitive to people, and sensible in action.`],
        ['r', `Pause for quiet prayer in the Spirit as time and setting allow.`]
      ]},
      { t: 'Surrender and Return', b: [
        ['p', `Father, I surrender the rest of this day to you. Give me courage for what requires action and patience for what requires waiting.`],
        ['p', `Help me follow Jesus, become like him, and do what he did in the power of the Holy Spirit.`],
        ['p', `Bless my family while we are apart. Prepare me to return home with attention and love.`],
        ['v', `Your kingdom come. Your will be done.
Guide my next conversation.
Help me love the person before me.
In Jesus' name, Amen.`]
      ]}
    ]
  },

  evening: {
    key: 'evening',
    title: 'An Evening Office of Prayer',
    subtitle: 'Reviewing the day with God, surrendering its burdens, resting in Christ',
    sections: [
      { t: 'Silence and Contemplation', b: [
        ['r', `Set aside your phone and the work of the day. Sit quietly for three to five minutes. Let your breathing settle as you turn your attention toward God.`],
        ['p', `Father, Son, and Holy Spirit, I come before you at the close of this day.`],
        ['p', `You were with me when I awakened, and you have been present through every hour. You know what I have accomplished, what remains unfinished, and what I carry into this evening.`],
        ['p', `Help me become still in your presence. Quiet my thoughts and soften my heart. I release the need to explain myself, defend myself, or solve everything before I rest.`],
        ['p', `Jesus, I come to you with my weariness and my gratitude. Teach me to receive your gentle care.`],
        ['p', `Holy Spirit, draw my attention to the love of the Father. Help me recognize your presence as I look back over this day.`],
        ['v', `"Speak, Lord, for your servant is listening."`],
        ['r', `Remain silent. Receive this time as an invitation to be with God.`]
      ]},
      { t: 'Evening Scripture', b: [
        ['r', `Read a short passage slowly. You might use Psalm 23, Psalm 121, Psalm 130, Matthew 11:28-30, or Romans 8:31-39. Choose one passage and remain with it.`],
        ['p', `Father, thank you for speaking through Scripture. Give me understanding, and let your truth settle deeply within me.`],
        ['p', `Where I need correction, make me teachable. Where I need comfort, help me receive it. Where I need courage, strengthen my faith.`],
        ['p', `Let your Word guide my reflection, guard my imagination, and shape my prayers.`],
        ['r', `Pause over a word or phrase from the passage. Consider what it reveals about God and how you might respond faithfully.`]
      ]},
      { t: 'Thanksgiving for the Day', b: [
        ['p', `Father of every good gift, thank you for sustaining me today.`],
        ['p', `Thank you for the ordinary mercies I easily overlook: food, shelter, meaningful work, moments of laughter, opportunities to learn, and the presence of people who love me.`],
        ['p', `Thank you for Jaclyn, our children and grandchildren, our extended family, and the people with whom I shared this day.`],
        ['p', `Thank you for every opportunity to teach, encourage, listen, serve, and bear witness to Jesus. Thank you for grace that met me in weakness and help that arrived through others.`],
        ['r', `Name three specific gifts from today. Remember small moments as well as significant ones.`],
        ['p', `Help me receive these gifts with gratitude. Keep me attentive to your goodness, including in days that are difficult or disappointing.`],
        ['p', `All that is good comes from you. To you be the glory.`]
      ]},
      { t: 'A Prayerful Review of the Day', b: [
        ['r', `Ask the Holy Spirit to help you review the day truthfully and without self-condemnation. Move gently from morning to evening.`],
        ['p', `Holy Spirit, search my heart and help me see this day in the light of God's love.`],
        ['r', `Where did I recognize your presence?`],
        ['r', `Where did I respond to your grace?`],
        ['r', `When did I love well, listen carefully, speak truthfully, or serve willingly?`],
        ['r', `Where did I resist you, overlook someone, or allow fear, pride, anger, or hurry to direct my actions?`],
        ['r', `What brought life and gratitude? What left me troubled, defensive, or withdrawn?`],
        ['p', `Help me understand what these moments reveal about my heart. Keep me from excusing my sin or accusing myself beyond the truth.`],
        ['r', `Pause over one or two moments that deserve attention.`],
        ['p', `Jesus, meet me in these memories. Teach me what I need to learn. Show me what to celebrate, what to confess, and what requires a faithful response.`]
      ]},
      { t: 'Confession and Receiving Forgiveness', b: [
        ['p', `Merciful Father, I confess the sins of this day.`],
        ['p', `I have not loved you with my whole heart. I have not loved my neighbor as myself.`],
        ['p', `Forgive the words I spoke carelessly, the judgments I made too quickly, and the good I neglected to do.`],
        ['p', `Forgive my impatience with people, my resistance to correction, my desire to control outcomes, and my tendency to protect my own importance.`],
        ['p', `Forgive the times I served outwardly while inwardly resenting the people before me. Forgive the times I allowed work or ministry to crowd out attention to those closest to me.`],
        ['r', `Name particular sins honestly.`],
        ['p', `For the sake of Jesus Christ, forgive me and cleanse me. Thank you that your mercy welcomes those who come into the light.`],
        ['p', `Holy Spirit, lead me into repentance that bears fruit. Where an apology, restitution, difficult conversation, or changed habit is needed, give me courage to respond.`],
        ['p', `Help me receive forgiveness without continuing to punish myself. Let your grace teach me to live faithfully tomorrow.`],
        ['r', `Rest quietly in the promise of 1 John 1:9.`]
      ]},
      { t: 'Forgiving Others and Releasing Offenses', b: [
        ['p', `Jesus, you know the moments that hurt me today.`],
        ['p', `You know the words, actions, misunderstandings, and disappointments I continue to replay. I bring them into your presence.`],
        ['r', `Name the people and circumstances honestly.`],
        ['p', `I choose to forgive, and I ask you to help me where my willingness is weak. Release me from revenge, contempt, and the desire to make others suffer as I have suffered.`],
        ['p', `Bless those who have wronged me with repentance, healing, truth, and the knowledge of your love.`],
        ['p', `Give me wisdom about reconciliation, accountability, and appropriate boundaries. Help me address what needs attention with courage and grace.`],
        ['p', `Where I have misunderstood someone, correct my judgment. Where I have been harmed, bring healing and trustworthy support.`],
        ['p', `I entrust justice to you. Keep bitterness from taking root in me, and teach me to love with the freedom of Jesus.`]
      ]},
      { t: 'Prayer of Indifference and Surrender', b: [
        ['p', `Heavenly Father, I come before You with an open heart and surrendered will. Lord, make me indifferent to everything except Your will. Free me from my own ambitions, preferences, expectations, and attachments. Remove anything within me that would prevent me from hearing Your voice and following Your leading. If You call me to go, I will go. If You call me to stay, I will stay. If You call me to move forward, I will move forward. If You call me to wait, I will wait. I surrender my plans, my desires, my ministry, my future, and my understanding of what should happen. Holy Spirit, search my heart. Reveal where I am holding too tightly to my own way. Give me the grace to release what I want so that I may fully embrace what You desire. Above all else, I want Jesus. I want Your kingdom, Your purposes, and Your glory. Father, not my will, but Yours be done. Nothing more. Nothing less. Nothing else. In Jesus' name, Amen.`]
      ]},
      { t: 'My Marriage, Household, and Family', b: [
        ['p', `Father, thank you for the family you have entrusted to my love and care.`],
        ['p', `Bless Jaclyn tonight. Renew her strength, quiet her concerns, and surround her with the assurance of your love. Help me be attentive to her heart and faithful in the responsibilities we share.`],
        ['p', `Deepen our friendship, tenderness, unity, and joy. Where the day has left tension between us, give us grace to listen, speak honestly, and seek peace.`],
        ['p', `Watch over Rhema Grace. Give her restful sleep and healthy growth. Help us nurture her with patience, delight, and wisdom.`],
        ['p', `I entrust Christian, Austin, Kirstin, our grandchildren, and every member of our immediate and extended family to you.`],
        ['r', `Name particular family members and their needs.`],
        ['p', `Draw each one closer to Jesus. Bring salvation, healing, freedom, and reconciliation wherever these are needed.`],
        ['p', `Be near to those who are sick, worried, grieving, or alone. Sustain those who are caring for others or working through the night.`],
        ['p', `Let our family rest in your faithful care.`]
      ]},
      { t: 'Those Who Carry Burdens Tonight', b: [
        ['p', `Compassionate Father, I remember those for whom this night will be difficult.`],
        ['p', `Be near to people in hospitals, nursing homes, shelters, prisons, and places of danger. Comfort those who are grieving and those who dread the quiet because it makes their loneliness more deeply felt.`],
        ['p', `Provide safety for people without secure housing. Protect children and adults living with abuse. Open pathways to help, and move trustworthy people to respond.`],
        ['p', `Strengthen those struggling with anxiety, depression, addiction, or despair. Give them courage to seek support and people who will remain faithfully beside them.`],
        ['p', `Bless healthcare workers, first responders, caregivers, and all who serve while others sleep. Sustain those who are exhausted and protect those whose work places them at risk.`],
        ['p', `Bring peace to places torn by violence. Strengthen your persecuted church and shelter those displaced from their homes.`],
        ['p', `Show me whether there is someone I should contact, encourage, or help. As I rest, continue your work of mercy throughout the world.`]
      ]},
      { t: 'My Students and School Communities', b: [
        ['p', `Father, I place Northside Methodist Academy into your care tonight.`],
        ['p', `Bless its administration, teachers, staff, students, and parents. Renew those who are weary and give wisdom for the responsibilities of tomorrow.`],
        ['p', `I remember the students I taught today.`],
        ['r', `Name those who especially come to mind.`],
        ['p', `Where a student felt discouraged, misunderstood, embarrassed, or overlooked, bring comfort and help. Where there was conflict, prepare a way toward repair.`],
        ['p', `Help me learn from the day's challenges. Show me where I need clearer instruction, greater patience, firmer boundaries, or a more attentive response.`],
        ['p', `Protect children whose homes are unsettled. Provide food, safety, rest, and caring adults. Help those facing learning difficulties or emotional struggles receive the support they need.`],
        ['p', `I also pray for Kelly Springs Elementary School, Girard Elementary School, and South Dale Middle School. Bless these communities and strengthen everyone who serves their children.`],
        ['p', `Let your peace settle over homes tonight, and prepare us to meet one another tomorrow with renewed grace.`]
      ]},
      { t: 'Church 13:8 and the Wider Church', b: [
        ['p', `Lord Jesus, Church 13:8 belongs to you.`],
        ['p', `Thank you for every person you are drawing into discipleship and community. I entrust them to your care tonight.`],
        ['r', `Name those currently being discipled through the ministry.`],
        ['p', `Deepen their love for you. Establish them in Scripture, fill them with your Spirit, and strengthen their obedience in everyday life.`],
        ['p', `Help us Move Up in worship, Move In through authentic disciple-making community, and Move Out on mission. Let our gathered worship and scattered witness work together to form disciples who multiply others.`],
        ['p', `I surrender the concerns I carry about people, provision, gathering places, decisions, and the future of the ministry. Give us wisdom for what requires action and patience for what requires time.`],
        ['p', `Bless the Foursquare Church and its leaders. Renew pastors, missionaries, church planters, and ministry families. Protect their homes, restore their strength, and keep them faithful to Jesus.`],
        ['p', `Unite the churches of Dothan and the Wiregrass in truth and love. Let our life together become a sign and foretaste of your coming new creation.`],
        ['p', `You remain faithful through the night. Help me rest in your care for your church.`]
      ]},
      { t: 'My Formation as Shepherd, Scholar, Statesman', b: [
        ['p', `Father, continue forming me into the person you are calling me to become.`],
        ['p', `As a shepherd, deepen my love for people. Help me notice the vulnerable, listen without haste, speak with kindness, and lead with integrity. Teach me to care faithfully while respecting the limits of my responsibility.`],
        ['p', `As a scholar, deepen my love for truth. Help me study diligently, interpret Scripture responsibly, and remain humble about what I do not know. Let learning lead me toward worship, wisdom, and faithful service.`],
        ['p', `As a statesman, deepen my concern for the common good. Teach me to understand before speaking, to bring calm into conflict, and to build relationships across differences without surrendering conviction.`],
        ['p', `Make me sane, sensitive, and sensible: sound in judgment, tender toward people, and wise in action.`],
        ['p', `Holy Spirit, form the character of Jesus within me. Let love govern my gifts, humility shape my influence, and faithfulness guide my decisions.`],
        ['p', `Help me recognize how you were forming me today, including through difficulty. Give me grace to carry that learning into tomorrow.`]
      ]},
      { t: 'Releasing Tomorrow and Unfinished Work', b: [
        ['p', `Father, I place tomorrow into your hands.`],
        ['p', `You know the lessons I need to prepare, the conversations I need to have, the responsibilities I need to fulfill, and the decisions I need to make.`],
        ['r', `If a practical concern keeps returning, write down the next step, then return to prayer.`],
        ['p', `Give me clarity about what is mine to do. Help me accept the limits of this day and trust you with unfinished work.`],
        ['p', `I release my desire to anticipate every difficulty or secure every outcome. Give me daily bread when tomorrow comes.`],
        ['p', `Protect my rest from the pressure to remain constantly available. Teach me to honor my body, receive sleep, and practice the humility of stopping.`],
        ['p', `Where I am afraid, strengthen trust. Where I am uncertain, grant patience. Where I know the next faithful step, give me courage to take it.`],
        ['p', `Your grace has sustained me today. I trust you to meet me again tomorrow.`]
      ]},
      { t: "The Lord's Prayer", b: [
        ['v', `Our Father, who art in heaven,
hallowed be thy name.
Thy kingdom come,
thy will be done,
on earth as it is in heaven.

Give us this day our daily bread.
And forgive us our trespasses,
as we forgive those who trespass against us.
And lead us not into temptation,
but deliver us from evil.

For thine is the kingdom,
and the power,
and the glory,
forever and ever.

Amen.`]
      ]},
      { t: 'Prayer in the Spirit and Quiet Listening', b: [
        ['r', `Spend a few minutes praying in the Spirit, including in tongues as you are enabled. Pray also with understanding. Allow your words to give way to silence.`],
        ['p', `Holy Spirit, you know the needs I cannot express and the burdens I do not fully understand.`],
        ['p', `Help me in my weakness. Lead my prayers according to the will of God.`],
        ['p', `Fill me afresh with your presence. Bring peace to my troubled thoughts, tenderness to my heart, and renewed trust in the Father.`],
        ['p', `Where something requires my attention, give me clarity consistent with Scripture and the character of Jesus. Help me hold impressions humbly and test them wisely.`],
        ['p', `Where there is nothing more to say, teach me to remain quietly with you.`],
        ['r', `Rest in silence. You do not need to produce an insight or experience. Receive God's faithful presence.`]
      ]},
      { t: 'Standing Firm in Christ Against Evil', b: [
        ['r', `Pause and remember the assurance of Ephesians 6:10-20: your strength is in the Lord and his mighty power.`],
        ['p', `Heavenly Father, as this day ends, strengthen me in the Lord and in his mighty power. Thank you that I belong to Jesus Christ and remain in your care through the night.`],
        ['p', `In submission to you, I resist Satan, his demons, and the spiritual forces of evil in the heavenly realms. Frustrate their schemes of deception, accusation, temptation, and division. Deliver us from evil, and keep our hearts faithful to Jesus.`],
        ['p', `Keep your whole armor upon me: truth to guard against deception, righteousness to protect my heart, the gospel of peace to steady my steps, faith to extinguish the enemy's fiery arrows, salvation to guard my mind, and your Word to guide and strengthen me.`],
        ['p', `Where I have sinned, lead me to repentance and help me receive your forgiveness. Where troubling thoughts linger, bring clarity and peace. Give me discernment without fear and confidence grounded in Scripture.`],
        ['p', `Protect Jaclyn, our family, our home, and Church 13:8. Strengthen your people everywhere, especially those facing persecution or spiritual opposition tonight. Keep us united in love, remembering that people are not our enemy.`],
        ['p', `Holy Spirit, help me persevere in prayer and entrust to you what I cannot control. Give us courage to proclaim the gospel faithfully when a new day comes.`],
        ['p', `Jesus, you are Lord over this home and over my life. In your faithful care, I lay down the burdens of this day and receive the gift of rest.`],
        ['p', `In Jesus' name, Amen.`]
      ]},
      { t: 'Protection and Rest', b: [
        ['p', `Father, watch over our home and all who dwell here.`],
        ['p', `Protect us from evil, harm, and fear. Keep our minds and hearts in Christ Jesus. Help us attend wisely to our safety and rest confidently in your care.`],
        ['p', `Bless our bodies with restorative sleep. Quiet the strain of the day and ease the burdens we have carried.`],
        ['p', `If I awaken during the night, meet me with your peace. Help me turn toward you without becoming anxious about the hours that remain.`],
        ['p', `Be close to those I love who are far away. Keep those who travel, sustain those who work, and comfort those who cannot sleep.`],
        ['p', `Into your hands I entrust my household, my work, my ministry, and my life.`],
        ['v', `In peace I will lie down and sleep,
for you alone, Lord,
make me dwell in safety.`]
      ]},
      { t: 'Thanksgiving and Final Commendation', b: [
        ['p', `Father, thank you for receiving me at the end of this day.`],
        ['p', `Thank you for every grace I recognized and every mercy I failed to notice. Thank you for forgiving my sins, hearing my prayers, and remaining faithful through all the changes of my life.`],
        ['p', `Jesus, I praise you as my Savior, Shepherd, Healer, and King. You have died, you are risen, and you will come again. My life is held within your faithful love.`],
        ['p', `Holy Spirit, thank you for dwelling within me, guiding me into truth, and forming the character of Christ in me.`],
        ['p', `I lay down the work of this day. I entrust to you its joys and sorrows, its fruit and failures, its answers and unresolved questions.`],
        ['p', `Keep me through the night. If you grant me another morning, awaken me ready to love you and serve the people you place before me.`],
        ['v', `Glory to the Father,
and to the Son,
and to the Holy Spirit,
now and forever.`],
        ['v', `Into your hands, O Lord, I commend my spirit.
Let your peace guard this home.
Let your grace sustain those I love.
Let me rest in you.
Amen.`]
      ]}
    ]
  }
};

/* Every country on earth — the 195 sovereign states (193 UN members + the two
   UN observer states, the Holy See / Vatican City and Palestine). The Morning
   Office's "Intercession for Two Countries" steps through this list two nations
   a day, in order, and begins again once it has prayed through them all. The
   list length is odd, so the daily pairing keeps shifting and every nation is
   lifted up before any pair repeats. Kept here with the offices so it is
   precached and prays fully offline. */
window.OFFICE_COUNTRIES = [
  'Afghanistan','Albania','Algeria','Andorra','Angola','Antigua and Barbuda','Argentina','Armenia','Australia','Austria',
  'Azerbaijan','the Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium','Belize','Benin','Bhutan',
  'Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria','Burkina Faso','Burundi','Cabo Verde','Cambodia',
  'Cameroon','Canada','the Central African Republic','Chad','Chile','China','Colombia','Comoros','the Republic of the Congo','the Democratic Republic of the Congo',
  'Costa Rica','Côte d’Ivoire','Croatia','Cuba','Cyprus','Czechia','Denmark','Djibouti','Dominica','the Dominican Republic',
  'Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia','Eswatini','Ethiopia','Fiji','Finland',
  'France','Gabon','the Gambia','Georgia','Germany','Ghana','Greece','Grenada','Guatemala','Guinea',
  'Guinea-Bissau','Guyana','Haiti','Honduras','Hungary','Iceland','India','Indonesia','Iran','Iraq',
  'Ireland','Israel','Italy','Jamaica','Japan','Jordan','Kazakhstan','Kenya','Kiribati','Kuwait',
  'Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho','Liberia','Libya','Liechtenstein','Lithuania','Luxembourg',
  'Madagascar','Malawi','Malaysia','the Maldives','Mali','Malta','the Marshall Islands','Mauritania','Mauritius','Mexico',
  'Micronesia','Moldova','Monaco','Mongolia','Montenegro','Morocco','Mozambique','Myanmar','Namibia','Nauru',
  'Nepal','the Netherlands','New Zealand','Nicaragua','Niger','Nigeria','North Korea','North Macedonia','Norway','Oman',
  'Pakistan','Palau','Palestine','Panama','Papua New Guinea','Paraguay','Peru','the Philippines','Poland','Portugal',
  'Qatar','Romania','Russia','Rwanda','Saint Kitts and Nevis','Saint Lucia','Saint Vincent and the Grenadines','Samoa','San Marino','São Tomé and Príncipe',
  'Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore','Slovakia','Slovenia','the Solomon Islands','Somalia',
  'South Africa','South Korea','South Sudan','Spain','Sri Lanka','Sudan','Suriname','Sweden','Switzerland','Syria',
  'Tajikistan','Tanzania','Thailand','Timor-Leste','Togo','Tonga','Trinidad and Tobago','Tunisia','Turkey','Turkmenistan',
  'Tuvalu','Uganda','Ukraine','the United Arab Emirates','the United Kingdom','the United States','Uruguay','Uzbekistan','Vanuatu','Vatican City',
  'Venezuela','Vietnam','Yemen','Zambia','Zimbabwe'
];

/* The standing monthly prayer list (Pastor Brian's own handwritten sheet,
   transcribed in his written order). The Morning Office's "Intercession for
   Two People" prays through these two a day and begins again, and the office
   page BLENDS this list with the live "My One" oikos and the Plan Keeper people
   so everyone Brian is carrying is prayed through in turn. Kept here so the base
   list is precached and the intercession works fully offline; the live names are
   merged in when there is a connection and cached for offline afterward.
   A few surnames on the sheet are hard to read — flagged for Brian to correct
   (marked with a trailing comment). Edit freely: any length works, and an odd
   total gives the smoothest rotation. */
window.OFFICE_PRAYER_PEOPLE = [
  'Adam Gonzalez','Matt Thames','Brad Alford','Ben Baker','Bobby Borland','Jonathan Bost',
  'Ray Bright','Thomas Brown','Robert Byrd','Shawn Cast','Sam Davis','Deacon Joe',
  'Jake Donnay','Paul Edenfield','Kirstin Cuevas','James Fitts','Dave Garrett','Kyle Gatlin',
  'Lijo George','Thomas Giddens','Henry Gillespie','Jerry Grillo, Sr.','Jerry Grillo, Jr.',
  'Clay Hatcher','Bryan Hernandez','John Howell','Huey Hudson','Kerry Kizer','Jeff Lamont',
  'Clayton Lassiter','Jeremy Lopez','John McIntosh','Brad Melton','Cheri Melton','Jason Miller',
  'David Moore','Sean Morgan','Zackary O’Neal','Jeff Peacock','Ricky Poteat','Suhail Ranjha',
  'Rudy','Gabriel Rutledge','Nick Shepherd','Joel Sigler','Ralph Sigler','Bill Smith',
  'Vance Smith','Samantha Tate','Ken Tuck','Austin Turner','Christian Turner','Haley Turner',
  'Char Turner','Jaclyn Turner','Rhema Turner','Joe Vickers','Nakisha Wenzel','Glenn Burris',
  'Chanda Crutcher','Randy Remington'
];

/* Government leaders for daily intercession in the Morning Office.
   Five tiers; the office names ONE from each tier per day, stepping forward
   one each day and wrapping — so over time every leader is prayed for by name,
   across local, county, state, federal, and education. Each entry carries a
   party label (for the pastor's information only — he prays across all lines).
   Covers both Dothan / Houston County (the church) and Ozark / Dale County
   (the pastor's home). Federal + state names are refreshed monthly from public
   data; county/local/education are curated by hand. "as of" = last confirmed.
   A blank name renders as "the one who holds this office" so a vacancy or an
   unconfirmed seat still prays gracefully. NOTHING here changes the prayer's
   own words — it only fills the "Name particular leaders…" moment. */
window.OFFICE_LEADERS = {
  as_of: '2026-12-23',
  tiers: [
    { key:'local', label:'Local', people:[
      { office:'Mayor of Dothan', name:'Mark Saliba', party:'Nonpartisan', area:'Dothan' },
      { office:'Mayor of Ozark', name:'Charles Ward', party:'Nonpartisan', area:'Ozark' },
      { office:'Mayor of Pinckard', name:'Robert Borland', party:'Nonpartisan', area:'Pinckard' }
    ]},
    { key:'county', label:'County', people:[
      { office:'Houston County Sheriff', name:'Donald Valenza', party:'Republican', area:'Houston Co.' },
      { office:'Houston County Probate Judge', name:'Patrick Davenport', party:'Republican', area:'Houston Co.' },
      { office:'Houston County Commission Chairman', name:'Brandon Shoupe', party:'Republican', area:'Houston Co.' },
      { office:'Dale County Sheriff', name:'Mason Bynum', party:'Republican', area:'Dale Co.' },
      { office:'Dale County Commission Chairman', name:'Steve McKinnon', party:'Republican', area:'Dale Co.' },
      { office:'Dale County Probate Judge', name:'Sharon A. Michalic', party:'Republican', area:'Dale Co.' }
    ]},
    { key:'state', label:'State', people:[
      { office:'Governor of Alabama', name:'Kay Ivey', party:'Republican', area:'Alabama' },
      { office:'Lieutenant Governor of Alabama', name:'Will Ainsworth', party:'Republican', area:'Alabama' },
      { office:'State Senator, District 29', name:'Donnie Chesteen', party:'Republican', area:'Houston & Dale' },
      { office:'State Representative, District 93', name:'Steve Clouse', party:'Republican', area:'Ozark & Houston' }
    ]},
    { key:'federal', label:'Federal', people:[
      { office:'President of the United States', name:'Donald J. Trump', party:'Republican', area:'Nation' },
      { office:'Vice President of the United States', name:'JD Vance', party:'Republican', area:'Nation' },
      { office:'U.S. Senator for Alabama', name:'Katie Britt', party:'Republican', area:'Alabama' },
      { office:'U.S. Senator for Alabama', name:'Tommy Tuberville', party:'Republican', area:'Alabama' },
      { office:'U.S. Representative, Alabama 2nd District', name:'Shomari Figures', party:'Democrat', area:'Wiregrass' }
    ]},
    { key:'education', label:'Education', people:[
      { office:'Dothan City Schools Superintendent', name:'Dr. Garrick Askew', party:'Appointed', area:'Dothan' },
      { office:'Houston County Schools Superintendent', name:'Brandy White', party:'Elected', area:'Houston Co.' },
      { office:'Dale County Schools Superintendent', name:'Ben Baker', party:'Appointed', area:'Dale Co.' },
      { office:'Ozark City Schools Superintendent', name:'Marsielena Williams', party:'Appointed', area:'Ozark' }
    ]}
  ]
};

/* Foursquare Church leadership for daily intercession in the Morning Office.
   Same rotation as the government roster: the office names ONE leader from each
   tier per day, stepping forward one a day and wrapping, so every leader is
   prayed for by name in turn. Five tiers: the global/denominational leaders,
   the Atlantic District team, the South Central regional/area pastors, Pastor
   Brian's own coach (named every day), and a longer rotation of pastors Brian
   carries. Curated by Pastor Brian himself — the monthly auto-refresh does NOT
   touch this roster. Changes NO prayer wording; it only fills the "Name leaders
   you know…" moment. (party is left blank here — no party chips.) */
window.OFFICE_FOURSQUARE = {
  as_of: '2026-12-23',
  tiers: [
    { key:'global', label:'Global', people:[
      { office:'President of The Foursquare Church (worldwide)', name:'Randy Remington', area:'Denomination' },
      { office:'Global VP \u0026 Director of Foursquare Missions Intl', name:'Ted Vail', area:'FMI' },
      { office:'General Supervisor (VP)', name:'Kimberly Dirmann', area:'The Foursquare Church' },
      { office:'Chief Executive Officer (EVP)', name:'Adam Davidson', area:'The Foursquare Church' }
    ]},
    { key:'district', label:'District', people:[
      { office:'District Supervisor', name:'Chanda Crutcher', area:'Atlantic District' },
      { office:'Associate Supervisor', name:'Durant Kreider', area:'Atlantic District' },
      { office:'Associate Supervisor', name:'Jake Cordell', area:'Atlantic District' },
      { office:'Associate Supervisor', name:'Gil Dorman', area:'Atlantic District' }
    ]},
    { key:'region', label:'Region', people:[
      { office:'Regional Pastor, South Central Region', name:'Huey Hudson', area:'South Central' },
      { office:'Area Pastor', name:'Brad Melton', area:'AL \u00b7 GA' },
      { office:'Area Pastor', name:'James Fitts', area:'TN' },
      { office:'Area Pastor', name:'Rachel Ross', area:'KY' }
    ]},
    { key:'coach', label:'Coach', people:[
      { office:'My Foursquare coach', name:'Trey Abney', area:'' }
    ]},
    { key:'pastors', label:'Pastor', people:[
      { office:'', name:'Russell Joyce', area:'' },
      { office:'', name:'Ben Dixon', area:'' },
      { office:'', name:'A. J. Swoboda', area:'' },
      { office:'', name:'Phillip Manginelli', area:'' },
      { office:'', name:'Jordan Roe', area:'' },
      { office:'', name:'Bryan Hernandez', area:'' },
      { office:'', name:'Bobby Howell', area:'' },
      { office:'', name:'Sunshine Eddy', area:'' },
      { office:'', name:'Lauren Weholt', area:'' },
      { office:'', name:'Glenn Burris', area:'' },
      { office:'', name:'Debbie Burris', area:'' },
      { office:'', name:'Gretchen Abney', area:'' },
      { office:'', name:'Scott Reese', area:'' },
      { office:'', name:'Rudy Perez', area:'' },
      { office:'', name:'Ivette Perez', area:'' },
      { office:'', name:'Alfonso Macias', area:'' },
      { office:'', name:'Richard Johnson', area:'' },
      { office:'', name:'Toni Johnson', area:'' },
      { office:'', name:'Denis Zorin', area:'' },
      { office:'', name:'Ekaterina Zorina', area:'' }
    ]}
  ]
};
