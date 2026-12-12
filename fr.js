// Français, langue d'enseignement — 5e année (g5) et Secondaire 1 (s1)
// Contenu entièrement en français (lang: 'fr'), grammaire nouvelle (PFEQ / Progression des apprentissages).
(window.MQ_BANK = window.MQ_BANK || []).push(

/* ===================== 5e ANNÉE ===================== */
{
  id: 'fr5-1', subj: 'fr', grade: 'g5', term: 1, lang: 'fr',
  name: "Les classes de mots et la phrase de base",
  lesson: `<p>Chaque mot d'une phrase a une <b>classe</b>, un peu comme chaque joueur d'une équipe a une position. Connaître les classes de mots t'aide à faire les bons accords et à bien construire tes phrases. Ensuite, on regarde comment les mots se regroupent pour former la <b>phrase de base</b>.</p>
<h4>Les classes de mots</h4>
<p>Il y a des classes <b>variables</b> (le mot peut changer de forme) et des classes <b>invariables</b> (le mot ne change jamais).</p>
<table><tr><th>Variables</th><th>Invariables</th></tr>
<tr><td><b>Nom</b> : chat, Léa, liberté</td><td><b>Adverbe</b> : vite, très, hier</td></tr>
<tr><td><b>Déterminant</b> : le, une, mes, cette, trois</td><td><b>Préposition</b> : à, de, avec, pour, sur</td></tr>
<tr><td><b>Adjectif</b> : petit, rouge, joyeux</td><td><b>Conjonction</b> : et, mais, ou, car, quand</td></tr>
<tr><td><b>Pronom</b> : je, elle, nous, ils, le, lui</td><td></td></tr>
<tr><td><b>Verbe</b> : manger, finir, être</td><td></td></tr></table>
<h4>Les groupes de mots</h4>
<p>Les mots se regroupent autour d'un mot important, le <b>noyau</b>. Le <b>groupe du nom (GN)</b> a pour noyau un nom : <i>les belles <u>maisons</u> rouges</i>. Le <b>groupe du verbe (GV)</b> a pour noyau un verbe conjugué : <i><u>mange</u> une pomme</i>.</p>
<h4>La phrase de base</h4>
<div class="box"><b>Phrase de base = Sujet + Prédicat + (Complément de phrase)</b><br>• Le <b>sujet</b> (souvent un GN ou un pronom) dit de qui ou de quoi on parle. Il est <b>obligatoire</b>. On peut l'encadrer par <i>C'est… qui</i>.<br>• Le <b>prédicat</b> (un GV) dit ce qu'on dit du sujet. Il est <b>obligatoire</b>.<br>• Le <b>complément de phrase</b> (CP) précise le temps, le lieu, le but… Il est <b>facultatif</b> : on peut l'<b>effacer</b> et le <b>déplacer</b>.</div>
<p><b>Exemple :</b> <i>Ce matin, Léa promène son chien.</i><br>Sujet : <i>Léa</i> (C'est Léa qui promène son chien). Prédicat : <i>promène son chien</i>. CP : <i>Ce matin</i> (on peut l'effacer ou le déplacer : <i>Léa promène son chien ce matin.</i>).</p>
<h4>Les manipulations syntaxiques</h4>
<p>Ce sont des « tests » pour analyser une phrase : l'<b>effacement</b> (enlever un mot), le <b>déplacement</b> (le changer de place), le <b>remplacement</b> (mettre un autre mot à sa place, comme un pronom) et l'<b>ajout</b> (ajouter un mot, comme <i>très</i> devant un adjectif ou <i>ne… pas</i> autour d'un verbe).</p>
<h4>Attention aux pièges</h4>
<ul><li>Le mot <i>le</i> peut être un déterminant (<i>le chat</i>) ou un pronom (<i>je <u>le</u> vois</i>). Regarde ce qui le suit!</li>
<li>Le sujet n'est pas toujours au début : <i>Hier, <u>mon oncle</u> est arrivé.</i></li>
<li>Pour trouver le verbe conjugué, encadre-le avec <i>ne… pas</i> : <i>Léa <u>ne</u> promène <u>pas</u> son chien.</i></li></ul>
<ul class="vocab"><li><b>noyau</b> — mot principal d'un groupe</li><li><b>GN</b> — groupe du nom</li><li><b>GV</b> — groupe du verbe</li><li><b>prédicat</b> — ce qu'on dit du sujet</li><li><b>complément de phrase</b> — groupe facultatif, effaçable et déplaçable</li></ul>`,
  qs: [
    {k:'mc', q:"Dans « Le petit chat dort », quelle est la classe du mot <b>petit</b>?", o:["Nom","Adjectif","Verbe","Déterminant"], a:1, h:"Ce mot décrit le chat.", x:"<i>Petit</i> est un adjectif : il précise le nom <i>chat</i> et s'accorde avec lui."},
    {k:'mc', q:"Quelle est la classe du mot <b>rapidement</b>?", o:["Adverbe","Adjectif","Nom","Préposition"], a:0, h:"Ce mot ne change jamais de forme et précise un verbe.", x:"<i>Rapidement</i> est un adverbe : il est invariable et précise souvent un verbe (<i>courir rapidement</i>)."},
    {k:'mc', q:"Quelle est la classe du mot <b>avec</b>?", o:["Conjonction","Pronom","Préposition","Adverbe"], a:2, h:"Il introduit un groupe : avec mes amis.", x:"<i>Avec</i> est une préposition : elle est invariable et introduit un groupe de mots (<i>avec mes amis</i>)."},
    {k:'tf', q:"Le déterminant est un mot invariable.", a:false, h:"Pense à le, la, les.", x:"Faux. Le déterminant est variable : il prend le genre et le nombre du nom (<i>le chat, la chatte, les chats</i>)."},
    {k:'mc', q:"Dans « Elle mange une pomme », le mot <b>Elle</b> est…", o:["un déterminant","un nom","un adjectif","un pronom"], a:3, h:"Il remplace une personne.", x:"<i>Elle</i> est un pronom : il remplace un nom (par exemple <i>Julie</i>)."},
    {k:'text', q:"Écris le <b>nom noyau</b> du GN « les belles maisons rouges ».", a:["maisons"], h:"C'est le mot principal, celui qui donne son genre et son nombre aux autres.", x:"Le noyau est <i>maisons</i> : <i>les</i>, <i>belles</i> et <i>rouges</i> se rattachent à lui."},
    {k:'mc', q:"Laquelle de ces classes de mots est un <b>receveur</b> d'accord dans le GN?", o:["L'adverbe","L'adjectif","La préposition","La conjonction"], a:1, h:"Il change selon le nom.", x:"L'adjectif reçoit le genre et le nombre du nom. Les adverbes, prépositions et conjonctions sont invariables."},
    {k:'mc', q:"La phrase de base contient obligatoirement…", o:["un sujet et un prédicat","un sujet et un complément de phrase","un prédicat et un complément de phrase","seulement un sujet"], a:0, h:"Le complément de phrase est facultatif.", x:"Le sujet et le prédicat sont obligatoires. Le complément de phrase est facultatif."},
    {k:'mc', q:"Dans « Ce matin, Léa promène son chien », quel est le <b>complément de phrase</b>?", o:["Léa","promène son chien","Ce matin","son chien"], a:2, h:"Essaie de l'effacer ou de le déplacer.", x:"<i>Ce matin</i> peut être effacé et déplacé (<i>Léa promène son chien ce matin</i>) : c'est le complément de phrase."},
    {k:'tf', q:"Le complément de phrase peut être effacé et déplacé.", a:true, h:"Pense à « Hier, j'ai joué. »", x:"Vrai. C'est ce qui le distingue : <i>Hier, j'ai joué</i> → <i>J'ai joué hier</i> → <i>J'ai joué</i>."},
    {k:'mc', q:"Quelle manipulation consiste à <b>enlever</b> un mot pour voir si la phrase reste correcte?", o:["Le déplacement","L'effacement","Le remplacement","L'ajout"], a:1, h:"Effacer, c'est enlever.", x:"L'effacement consiste à enlever un mot ou un groupe pour vérifier s'il est obligatoire."},
    {k:'mc', q:"Pour vérifier le <b>sujet</b>, on peut l'encadrer par…", o:["ne… pas","C'est… qui","et cela se passe…","très"], a:1, h:"C'est Léa qui…", x:"On encadre le sujet par <i>C'est… qui</i> : <i>C'est Léa qui promène son chien.</i>"},
    {k:'text', q:"Écris la classe du mot <b>et</b> dans « Paul et Zoé jouent ».", a:["conjonction","une conjonction","coordonnant","un coordonnant","conjonction de coordination"], h:"Ce mot invariable relie deux mots.", x:"<i>Et</i> est une conjonction (un coordonnant) : il relie <i>Paul</i> et <i>Zoé</i>."},
    {k:'mc', q:"Le noyau du groupe du verbe (GV) est…", o:["un nom","un verbe conjugué","un adjectif","un adverbe"], a:1, h:"Le nom du groupe te le dit!", x:"Le GV est construit autour d'un verbe conjugué, qui en est le noyau."},
    {k:'mc', q:"Dans « Mon frère lit un roman passionnant », quel est le <b>sujet</b>?", o:["Mon frère","lit","un roman passionnant","frère lit"], a:0, h:"C'est… qui lit?", x:"<i>C'est mon frère qui lit un roman passionnant</i> : le sujet est le GN <i>Mon frère</i>."},
    {k:'tf', q:"On peut encadrer un verbe conjugué par « ne… pas ».", a:true, h:"Essaie avec « Je mange ».", x:"Vrai : <i>Je <u>ne</u> mange <u>pas</u>.</i> Ce test aide à trouver le verbe conjugué."},
    {k:'mc', q:"Lequel de ces mots <b>n'est pas</b> un déterminant?", o:["les","cette","mon","vite"], a:3, h:"Un déterminant se place devant un nom.", x:"<i>Vite</i> est un adverbe. <i>Les</i>, <i>cette</i> et <i>mon</i> sont des déterminants."},
    {k:'mc', q:"Dans « Nous mangeons une pizza après l'école », quel est le <b>prédicat</b>?", o:["Nous","mangeons une pizza","après l'école","mangeons une pizza après l'école"], a:1, h:"Le CP ne fait pas partie du prédicat.", x:"Le prédicat est le GV <i>mangeons une pizza</i>. <i>Après l'école</i> est un complément de phrase, car on peut l'effacer et le déplacer."},
    {k:'text', q:"Dans « Hier, les enfants ont chanté », écris le complément de phrase.", a:["Hier","hier"], h:"Quel mot peut être effacé et déplacé?", x:"<i>Hier</i> est le CP : <i>Les enfants ont chanté hier.</i> / <i>Les enfants ont chanté.</i>"},
    {k:'mc', q:"Laquelle de ces phrases suit l'ordre de la <b>phrase de base</b> (sujet + prédicat + CP)?", o:["Demain, nous irons à la plage.","Nous irons à la plage demain.","À la plage, demain, nous irons."], a:1, h:"Dans la phrase de base, le CP est à la fin.", x:"Dans la phrase de base, l'ordre est sujet (<i>Nous</i>) + prédicat (<i>irons à la plage</i>) + CP (<i>demain</i>)."}
  ]
},
{
  id: 'fr5-2', subj: 'fr', grade: 'g5', term: 1, lang: 'fr',
  name: "Les accords dans le GN et l'accord du verbe",
  lesson: `<p>En français, certains mots se « parlent » entre eux : un mot <b>donne</b> son genre et son nombre, et d'autres mots les <b>reçoivent</b>. C'est ce qu'on appelle les <b>accords</b>. Bien accorder, c'est rendre ton texte facile à lire!</p>
<h4>Les accords dans le groupe du nom</h4>
<p>Dans le GN, le <b>nom</b> est le <b>donneur</b> d'accord. Le <b>déterminant</b> et l'<b>adjectif</b> sont des <b>receveurs</b> : ils prennent le même genre (masculin ou féminin) et le même nombre (singulier ou pluriel) que le nom.</p>
<p><i>une petite souris grise</i> → <i>des petites souris grises</i> (féminin pluriel)</p>
<h4>Former le féminin et le pluriel</h4>
<div class="box"><b>Féminin :</b> on ajoute souvent un <b>e</b> (<i>grand → grande</i>). Cas spéciaux : <i>heureux → heureuse, beau → belle, vieux → vieille, acteur → actrice, chanteur → chanteuse</i>.<br><b>Pluriel :</b> on ajoute souvent un <b>s</b> (<i>table → tables</i>). Cas spéciaux : <i>-al → -aux</i> (<i>cheval → chevaux</i>), <i>-eau → -eaux</i> (<i>bateau → bateaux</i>), sept noms en <i>-ou</i> prennent un <b>x</b> : <i>bijoux, cailloux, choux, genoux, hiboux, joujoux, poux</i>. Les mots finissant par <i>s, x, z</i> ne changent pas (<i>une souris, des souris</i>).</div>
<h4>L'accord du verbe avec le sujet</h4>
<p>Le <b>sujet</b> est le donneur, le <b>verbe</b> est le receveur. Le verbe prend la <b>personne</b> et le <b>nombre</b> du sujet.</p>
<p><b>Méthode :</b> 1) Trouve le verbe conjugué (encadre-le par <i>ne… pas</i>). 2) Trouve le sujet (encadre-le par <i>C'est… qui</i>). 3) Remplace le sujet par un pronom (<i>il, elle, ils, elles, nous…</i>) pour connaître la personne. 4) Accorde.</p>
<p><b>Exemple :</b> <i>Les élèves de ma classe aiment le hockey.</i> C'est <u>les élèves de ma classe</u> qui aiment → <i>ils</i> → <i>aiment</i>.</p>
<p><i>Mon frère et moi</i> → <i>nous</i> → <i>Mon frère et moi partons.</i></p>
<h4>Attention aux pièges</h4>
<ul><li>Le mot le plus proche du verbe n'est pas toujours le sujet : <i>Le chien des voisins <u>aboie</u>.</i> (C'est le chien qui aboie, pas les voisins.)</li>
<li>Les adjectifs de couleur s'accordent aussi : <i>des robes bleues</i>.</li>
<li>Devant un nom masculin qui commence par une voyelle, <i>vieux</i> devient <i>vieil</i> et <i>beau</i> devient <i>bel</i> : <i>un vieil arbre, un bel oiseau</i>.</li></ul>
<ul class="vocab"><li><b>donneur</b> — mot qui donne son genre, son nombre ou sa personne (le nom, le sujet)</li><li><b>receveur</b> — mot qui reçoit l'accord (déterminant, adjectif, verbe)</li><li><b>genre</b> — masculin ou féminin</li><li><b>nombre</b> — singulier ou pluriel</li><li><b>personne</b> — 1re, 2e ou 3e personne</li></ul>`,
  qs: [
    {k:'text', q:"Écris ce GN au pluriel : « une fleur jaune ».", a:["des fleurs jaunes"], h:"Le déterminant, le nom et l'adjectif changent tous.", x:"Au pluriel : <i>des fleurs jaunes</i>. Le nom <i>fleurs</i> donne le pluriel à <i>des</i> et à <i>jaunes</i>."},
    {k:'text', q:"Écris ce GN au féminin : « un chat gris ».", a:["une chatte grise"], h:"Le nom chat double sa consonne au féminin.", x:"Au féminin : <i>une chatte grise</i>. Le déterminant et l'adjectif reçoivent le féminin du nom."},
    {k:'mc', q:"Dans « les grandes tables », quel mot est le <b>donneur</b> d'accord?", o:["les","grandes","tables"], a:2, h:"Le donneur est le noyau du GN.", x:"Le nom <i>tables</i> est le donneur : il donne le féminin pluriel à <i>les</i> et à <i>grandes</i>."},
    {k:'tf', q:"L'adjectif reçoit le genre et le nombre du nom.", a:true, h:"Pense à « des maisons blanches ».", x:"Vrai. L'adjectif est un receveur : <i>des maisons blanches</i> (féminin pluriel comme <i>maisons</i>)."},
    {k:'mc', q:"Complète : « des chevaux ___ » (noir)", o:["noir","noire","noirs","noires"], a:2, h:"Chevaux est masculin pluriel.", x:"<i>Chevaux</i> est masculin pluriel, donc l'adjectif s'écrit <i>noirs</i>."},
    {k:'mc', q:"Quel est le pluriel de <b>cheval</b>?", o:["chevals","chevaux","chevaus","chevales"], a:1, h:"Les noms en -al font souvent leur pluriel en -aux.", x:"<i>Cheval</i> devient <i>chevaux</i> : la plupart des noms en <i>-al</i> font <i>-aux</i> au pluriel."},
    {k:'text', q:"Écris le pluriel de <b>bijou</b>.", a:["bijoux"], h:"C'est un des sept noms en -ou qui prennent une lettre spéciale.", x:"<i>Bijoux</i> : bijou fait partie des sept noms en <i>-ou</i> qui prennent un <b>x</b> au pluriel."},
    {k:'text', q:"Écris le pluriel de <b>journal</b>.", a:["journaux"], h:"Même règle que cheval.", x:"<i>Journal</i> devient <i>journaux</i>, comme <i>cheval → chevaux</i>."},
    {k:'mc', q:"Complète : « Les élèves de ma classe ___ le hockey. » (aimer, présent)", o:["aime","aiment","aimes","aimons"], a:1, h:"C'est… qui aiment?", x:"Le sujet est <i>Les élèves de ma classe</i>, remplaçable par <i>ils</i> : le verbe s'écrit <i>aiment</i>."},
    {k:'mc', q:"Complète : « Mon frère et moi ___ demain. » (partir, présent)", o:["partons","partent","part","partez"], a:0, h:"Mon frère et moi, c'est nous.", x:"<i>Mon frère et moi</i> se remplace par <i>nous</i> : <i>nous partons</i>."},
    {k:'tf', q:"Dans « Le chien des voisins aboie », le verbe s'accorde avec « voisins ».", a:false, h:"Qui aboie vraiment?", x:"Faux. C'est <i>le chien</i> qui aboie : le sujet est <i>Le chien des voisins</i>, au singulier (<i>il</i>)."},
    {k:'text', q:"Conjugue au présent : « Tu (finir) ton devoir. »", a:["finis"], h:"Avec tu, la terminaison se termine souvent par -s.", x:"<i>Tu finis</i> : au présent, les verbes en <i>-ir</i> comme finir font <i>-is</i> avec <i>tu</i>."},
    {k:'mc', q:"Quel est le féminin de <b>beau</b>?", o:["beaue","belle","bele","beaux"], a:1, h:"C'est une forme spéciale.", x:"Le féminin de <i>beau</i> est <i>belle</i> : <i>un beau jardin, une belle fleur</i>."},
    {k:'mc', q:"Complète : « une ___ histoire » (vieux)", o:["vieux","vieil","vieille","vieilles"], a:2, h:"Histoire est un nom féminin singulier.", x:"<i>Histoire</i> est féminin singulier : <i>une vieille histoire</i>."},
    {k:'mc', q:"Quel GN est bien accordé?", o:["des robes bleus","des robe bleues","des robes bleues","dés robes bleues"], a:2, h:"Robe est féminin.", x:"<i>Des robes bleues</i> : le nom féminin pluriel <i>robes</i> donne son accord à <i>des</i> et à <i>bleues</i>."},
    {k:'text', q:"Conjugue au présent : « Les oiseaux (chanter) dans l'arbre. »", a:["chantent"], h:"Les oiseaux, c'est ils.", x:"<i>Les oiseaux</i> = <i>ils</i>, donc <i>chantent</i> (terminaison <i>-ent</i>)."},
    {k:'mc', q:"Que reçoit le verbe de son sujet?", o:["Le genre et le nombre","La personne et le nombre","Seulement le genre","Rien du tout"], a:1, h:"Je, tu, il… ce sont des personnes.", x:"Le verbe reçoit la personne (1re, 2e, 3e) et le nombre (singulier, pluriel) du sujet."},
    {k:'tf', q:"« Elles » est un pronom de la 3e personne du pluriel.", a:true, h:"Il, elle, ils, elles…", x:"Vrai. <i>Ils</i> et <i>elles</i> sont des pronoms de la 3e personne du pluriel."},
    {k:'mc', q:"Complète : « Les feuilles de cet arbre ___ en automne. » (tomber, présent)", o:["tombe","tombent","tombes"], a:1, h:"Qui tombe? Les feuilles ou l'arbre?", x:"Ce sont <i>les feuilles</i> qui tombent : le sujet est pluriel (<i>elles</i>), donc <i>tombent</i>."},
    {k:'text', q:"Écris ce GN au féminin : « un acteur heureux ».", a:["une actrice heureuse"], h:"Acteur fait -trice; heureux fait -euse.", x:"Au féminin : <i>une actrice heureuse</i> (<i>-teur → -trice</i>, <i>-eux → -euse</i>)."}
  ]
},
{
  id: 'fr5-3', subj: 'fr', grade: 'g5', term: 2, lang: 'fr',
  name: "La conjugaison : présent, imparfait, futur simple et passé composé",
  lesson: `<p>Le verbe change de forme selon la <b>personne</b> (je, tu, il…) et selon le <b>temps</b> (passé, présent, futur). C'est la <b>conjugaison</b>. Un verbe conjugué a un <b>radical</b> (le début) et une <b>terminaison</b> (la fin) : <i>chant-ons</i>.</p>
<h4>Les groupes de verbes</h4>
<p>1er groupe : verbes en <b>-er</b> (<i>aimer</i>), sauf <i>aller</i>. 2e groupe : verbes en <b>-ir</b> qui font <b>-issons</b> avec nous (<i>finir → nous finissons</i>). 3e groupe : tous les autres (<i>aller, faire, prendre, voir, venir…</i>).</p>
<h4>Les quatre temps à maîtriser</h4>
<div class="box"><b>Présent</b> : ce qui se passe maintenant. <i>je chante, nous finissons</i><br><b>Imparfait</b> : une action qui dure ou se répète dans le passé. Terminaisons pour tous les verbes : <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.<br><b>Futur simple</b> : ce qui se passera. Terminaisons : <b>-rai, -ras, -ra, -rons, -rez, -ront</b>.<br><b>Passé composé</b> : une action terminée. Auxiliaire <b>avoir</b> ou <b>être</b> au présent + <b>participe passé</b>. <i>j'ai mangé, elle est venue</i></div>
<table><tr><th></th><th>avoir</th><th>être</th><th>aller</th><th>faire</th></tr>
<tr><td>je/j'</td><td>ai</td><td>suis</td><td>vais</td><td>fais</td></tr>
<tr><td>tu</td><td>as</td><td>es</td><td>vas</td><td>fais</td></tr>
<tr><td>il/elle</td><td>a</td><td>est</td><td>va</td><td>fait</td></tr>
<tr><td>nous</td><td>avons</td><td>sommes</td><td>allons</td><td>faisons</td></tr>
<tr><td>vous</td><td>avez</td><td>êtes</td><td>allez</td><td>faites</td></tr>
<tr><td>ils/elles</td><td>ont</td><td>sont</td><td>vont</td><td>font</td></tr></table>
<h4>Exemple dans la vie de tous les jours</h4>
<p><i>Quand j'<u>étais</u> petit, je <u>jouais</u> au parc (imparfait). Hier, j'<u>ai joué</u> au hockey (passé composé). Aujourd'hui, je <u>joue</u> (présent). Demain, je <u>jouerai</u> encore (futur simple).</i></p>
<p>Au futur, certains verbes ont un radical spécial : <i>être → je serai, avoir → j'aurai, aller → j'irai, faire → je ferai, voir → je verrai, venir → je viendrai, pouvoir → je pourrai</i>.</p>
<h4>Attention aux pièges</h4>
<ul><li>Avec <b>être</b> comme auxiliaire, le participe passé s'accorde avec le sujet : <i>elle est venu<b>e</b></i>. Les verbes de mouvement comme <i>aller, venir, partir, arriver, tomber</i> utilisent <b>être</b>.</li>
<li>Ne confonds pas <i>je chanterai</i> (futur) et <i>je chantais</i> (imparfait).</li>
<li>Au présent, <i>vous faites</i> et <i>vous dites</i> ne se terminent pas en <i>-ez</i>!</li></ul>
<ul class="vocab"><li><b>radical</b> — début du verbe</li><li><b>terminaison</b> — fin du verbe qui change selon la personne et le temps</li><li><b>auxiliaire</b> — avoir ou être, qui aide à former un temps composé</li><li><b>participe passé</b> — forme comme <i>mangé, fini, pris</i></li></ul>`,
  qs: [
    {k:'text', q:"Conjugue <b>avoir</b> au présent avec <b>nous</b>.", a:["avons","nous avons"], h:"Nous ___ un chien.", x:"<i>Nous avons</i> : présent du verbe avoir."},
    {k:'text', q:"Conjugue <b>être</b> au présent avec <b>vous</b>.", a:["êtes","vous êtes"], h:"Attention à l'accent circonflexe!", x:"<i>Vous êtes</i> : c'est une forme irrégulière, avec un accent circonflexe sur le ê."},
    {k:'text', q:"Conjugue <b>aller</b> au présent avec <b>ils</b>.", a:["vont","ils vont"], h:"Ils ___ à l'école.", x:"<i>Ils vont</i> : aller est un verbe du 3e groupe très irrégulier."},
    {k:'text', q:"Conjugue <b>faire</b> au présent avec <b>vous</b>.", a:["faites","vous faites"], h:"Ce n'est pas « faisez »!", x:"<i>Vous faites</i> : comme <i>vous êtes</i> et <i>vous dites</i>, il ne se termine pas en -ez."},
    {k:'mc', q:"Quelle forme est à l'<b>imparfait</b> avec « je »?", o:["je chantais","je chantait","je chanté","je chanterai"], a:0, h:"Imparfait : -ais, -ais, -ait…", x:"<i>Je chantais</i> : à l'imparfait, la terminaison avec <i>je</i> est <i>-ais</i>."},
    {k:'text', q:"Conjugue <b>finir</b> à l'imparfait avec <b>nous</b>.", a:["finissions","nous finissions"], h:"Radical finiss- + terminaison de nous.", x:"<i>Nous finissions</i> : radical <i>finiss-</i> + terminaison <i>-ions</i>."},
    {k:'mc', q:"Conjugue <b>être</b> au futur simple avec « il ».", o:["il sera","il serra","il serait","il est"], a:0, h:"Futur : il ___ content demain.", x:"<i>Il sera</i> : le futur de être a le radical <i>ser-</i>, avec un seul r."},
    {k:'text', q:"Conjugue <b>avoir</b> au futur simple avec <b>tu</b>.", a:["auras","tu auras"], h:"Radical aur-.", x:"<i>Tu auras</i> : radical <i>aur-</i> + terminaison <i>-as</i>."},
    {k:'text', q:"Conjugue <b>aller</b> au futur simple avec <b>nous</b>.", a:["irons","nous irons"], h:"Le radical d'aller au futur commence par i.", x:"<i>Nous irons</i> : au futur, aller a le radical <i>ir-</i>."},
    {k:'mc', q:"Conjugue <b>venir</b> au passé composé avec « elle ».", o:["elle a venu","elle est venue","elle est venu","elle a venue"], a:1, h:"Venir se conjugue avec l'auxiliaire être.", x:"<i>Elle est venue</i> : venir prend l'auxiliaire être, et le participe passé s'accorde avec le sujet féminin."},
    {k:'text', q:"Conjugue <b>manger</b> au passé composé avec <b>j'</b>.", a:["ai mangé","j'ai mangé","j’ai mangé"], h:"Auxiliaire avoir + participe passé.", x:"<i>J'ai mangé</i> : auxiliaire avoir au présent + participe passé <i>mangé</i>."},
    {k:'mc', q:"Quel auxiliaire utilise le verbe <b>aller</b> au passé composé?", o:["avoir","être"], a:1, h:"Je ___ allé au parc.", x:"<i>Je suis allé</i> : aller est un verbe de mouvement qui prend l'auxiliaire être."},
    {k:'tf', q:"Les terminaisons de l'imparfait sont les mêmes pour tous les verbes.", a:true, h:"-ais, -ais, -ait…", x:"Vrai : <i>-ais, -ais, -ait, -ions, -iez, -aient</i> pour tous les verbes."},
    {k:'mc', q:"À quel temps est la phrase « Demain, nous partirons »?", o:["Présent","Imparfait","Futur simple","Passé composé"], a:2, h:"Demain…", x:"<i>Partirons</i> est au futur simple : terminaison <i>-rons</i> et l'action se passera demain."},
    {k:'mc', q:"Dans « Quand j'étais petit, je jouais dehors », à quel temps sont les verbes?", o:["Présent","Imparfait","Futur simple"], a:1, h:"Une habitude dans le passé.", x:"<i>Étais</i> et <i>jouais</i> sont à l'imparfait : ils décrivent une habitude qui durait dans le passé."},
    {k:'text', q:"Conjugue <b>pouvoir</b> au présent avec <b>je</b>.", a:["peux","je peux"], h:"Il se termine par x.", x:"<i>Je peux</i> : avec je et tu, pouvoir se termine par -x (<i>je peux, tu peux</i>)."},
    {k:'mc', q:"Conjugue <b>finir</b> au présent avec « ils ».", o:["ils finent","ils finissent","ils finisent","ils finissont"], a:1, h:"Les verbes du 2e groupe ont -iss- au pluriel.", x:"<i>Ils finissent</i> : au pluriel, les verbes du 2e groupe prennent <i>-iss-</i>."},
    {k:'text', q:"Conjugue <b>dire</b> au présent avec <b>vous</b>.", a:["dites","vous dites"], h:"Comme vous faites…", x:"<i>Vous dites</i> : forme irrégulière, sans -ez."},
    {k:'mc', q:"Le verbe <b>finir</b> est du…", o:["1er groupe","2e groupe","3e groupe"], a:1, h:"Nous finissons.", x:"<i>Finir</i> est du 2e groupe : il se termine en -ir et fait <i>nous finissons</i>."},
    {k:'text', q:"Conjugue <b>voir</b> au futur simple avec <b>je</b>.", a:["verrai","je verrai"], h:"Le radical a deux r.", x:"<i>Je verrai</i> : au futur, voir a le radical <i>verr-</i>."}
  ]
},
{
  id: 'fr5-4', subj: 'fr', grade: 'g5', term: 2, lang: 'fr',
  name: "Les homophones",
  lesson: `<p>Les <b>homophones</b> sont des mots qui se prononcent de la même façon, mais qui s'écrivent différemment et n'ont pas le même sens. À l'oral, impossible de les distinguer! À l'écrit, il faut un truc : le <b>remplacement</b>.</p>
<h4>Le truc du remplacement</h4>
<p>Pour chaque paire, on essaie de remplacer le mot par un autre. Si la phrase a du sens, on a trouvé la bonne orthographe.</p>
<div class="box"><b>a / à</b> : <i>a</i> = verbe avoir → remplace par <b>avait</b>. Sinon, c'est la préposition <i>à</i>.<br><b>son / sont</b> : <i>sont</i> = verbe être → remplace par <b>étaient</b>. <i>Son</i> = déterminant → remplace par <b>mon</b>.<br><b>ou / où</b> : <i>ou</i> = choix → remplace par <b>ou bien</b>. <i>Où</i> = lieu ou moment.<br><b>on / ont</b> : <i>ont</i> = verbe avoir → remplace par <b>avaient</b>. <i>On</i> = pronom → remplace par <b>il</b>.<br><b>et / est</b> : <i>est</i> = verbe être → remplace par <b>était</b>. <i>Et</i> = conjonction → remplace par <b>et puis</b>.<br><b>ces / ses</b> : <i>ses</i> = à lui, à elle (<b>les siens</b>). <i>Ces</i> = ceux-là (on montre) → <b>ces… -là</b>.<br><b>mes / mais</b> : <i>mes</i> = déterminant (<b>tes</b>). <i>Mais</i> = opposition (<b>cependant</b>).</div>
<h4>Exemples</h4>
<p><i>Mon chien <u>a</u> faim.</i> → Mon chien <u>avait</u> faim. ✓ (verbe avoir)<br>
<i>Je vais <u>à</u> l'école.</i> → Je vais <u>avait</u> l'école. ✗ (préposition)<br>
<i>Les enfants <u>sont</u> contents.</i> → Les enfants <u>étaient</u> contents. ✓<br>
<i>Paul promène <u>son</u> chien.</i> → Paul promène <u>mon</u> chien. ✓<br>
<i>Mes cousins <u>ont</u> gagné.</i> → Mes cousins <u>avaient</u> gagné. ✓</p>
<h4>Une petite histoire pour pratiquer</h4>
<p><i>Samedi, <u>on</u> est allés au marché. Maman <u>a</u> acheté des pommes <u>et</u> des poires. Mes sœurs <u>ont</u> choisi des fraises, <u>mais</u> elles <u>sont</u> trop sucrées pour moi. <u>Où</u> les mettre? Dans le panier <u>ou</u> dans le sac?</i></p>
<h4>Attention aux pièges</h4>
<ul><li>Le <b>où</b> de lieu porte toujours un accent grave : <i>Où vas-tu?</i></li>
<li>Le <b>à</b> préposition porte un accent; le <b>a</b> du verbe avoir n'en a jamais.</li>
<li>Ne te fie pas à ton oreille : fais toujours le test du remplacement!</li>
<li>Après <i>on</i>, le verbe est au singulier : <i>on <u>joue</u></i>, jamais <i>on ont</i>.</li></ul>
<ul class="vocab"><li><b>homophones</b> — mots qui se prononcent pareil mais s'écrivent différemment</li><li><b>préposition</b> — mot invariable comme à, de, pour</li><li><b>remplacement</b> — manipulation qui consiste à mettre un mot à la place d'un autre</li><li><b>auxiliaire</b> — avoir ou être</li></ul>`,
  qs: [
    {k:'mc', q:"Complète : « Mon chien ___ faim. »", o:["a","à"], a:0, h:"Remplace par « avait ».", x:"<i>Mon chien avait faim</i> fonctionne : c'est le verbe avoir, <i>a</i>, sans accent."},
    {k:'mc', q:"Complète : « Je vais ___ l'école. »", o:["a","à"], a:1, h:"Peut-on dire « je vais avait l'école »?", x:"On ne peut pas dire <i>je vais avait l'école</i> : c'est la préposition <i>à</i>, avec un accent."},
    {k:'mc', q:"Complète : « Les enfants ___ contents. »", o:["son","sont"], a:1, h:"Remplace par « étaient ».", x:"<i>Les enfants étaient contents</i> : c'est le verbe être, <i>sont</i>."},
    {k:'mc', q:"Complète : « Paul promène ___ chien. »", o:["son","sont"], a:0, h:"Remplace par « mon ».", x:"<i>Paul promène mon chien</i> fonctionne : c'est le déterminant <i>son</i>."},
    {k:'mc', q:"Complète : « Veux-tu du jus ___ du lait? »", o:["ou","où"], a:0, h:"C'est un choix.", x:"On peut dire <i>du jus ou bien du lait</i> : c'est <i>ou</i> de choix, sans accent."},
    {k:'mc', q:"Complète : « ___ habites-tu? »", o:["Ou","Où"], a:1, h:"On demande un lieu.", x:"On demande un lieu : c'est <i>où</i>, avec un accent grave."},
    {k:'mc', q:"Complète : « Julie range ___ crayons dans son étui. »", o:["ces","ses"], a:1, h:"Ce sont les crayons de Julie.", x:"Ce sont <i>les siens</i>, les crayons de Julie : on écrit <i>ses</i>."},
    {k:'mc', q:"Complète : « Regarde ___ nuages là-bas! »", o:["ces","ses"], a:0, h:"On montre quelque chose.", x:"On montre les nuages (<i>ces nuages-là</i>) : on écrit <i>ces</i>."},
    {k:'mc', q:"Complète : « Mes cousins ___ gagné la partie. »", o:["on","ont"], a:1, h:"Remplace par « avaient ».", x:"<i>Mes cousins avaient gagné</i> fonctionne : c'est le verbe avoir, <i>ont</i>."},
    {k:'mc', q:"Complète : « ___ va au cinéma ce soir. »", o:["On","Ont"], a:0, h:"Remplace par « il ».", x:"<i>Il va au cinéma</i> fonctionne : c'est le pronom <i>on</i>."},
    {k:'mc', q:"Complète : « Le ciel ___ bleu ___ calme. »", o:["est / et","et / est","est / est","et / et"], a:0, h:"Le premier mot peut être remplacé par « était ».", x:"<i>Le ciel était bleu</i> → <i>est</i> (verbe être). Puis <i>et</i> relie <i>bleu</i> et <i>calme</i>."},
    {k:'mc', q:"Complète : « J'aime le chocolat, ___ je préfère les fraises. »", o:["mes","mais"], a:1, h:"On exprime une opposition.", x:"On peut dire <i>cependant</i> : c'est la conjonction <i>mais</i>."},
    {k:'tf', q:"Pour vérifier qu'il faut écrire « a », on peut le remplacer par « avait ».", a:true, h:"a vient du verbe avoir.", x:"Vrai. <i>A</i> est le verbe avoir; on le remplace par <i>avait</i>."},
    {k:'tf', q:"« Où » s'écrit avec un accent quand il indique un choix.", a:false, h:"Pense à « du jus ou du lait ».", x:"Faux. Le <i>ou</i> de choix n'a pas d'accent. Le <i>où</i> avec accent indique un lieu ou un moment."},
    {k:'text', q:"Écris l'homophone qui convient : « Il ___ un vélo neuf. » (a / à)", a:["a"], h:"Il avait un vélo neuf.", x:"<i>Il avait un vélo neuf</i> : c'est le verbe avoir, <i>a</i>."},
    {k:'text', q:"Écris l'homophone qui convient : « Elles ___ parties tôt. » (son / sont)", a:["sont"], h:"Elles étaient parties tôt.", x:"<i>Elles étaient parties</i> : c'est le verbe être, <i>sont</i>."},
    {k:'text', q:"Écris l'homophone qui convient : « ___ amis viennent chez moi. » (mes / mais)", a:["mes","Mes"], h:"Remplace par « tes ».", x:"<i>Tes amis viennent</i> fonctionne : c'est le déterminant <i>mes</i>."},
    {k:'mc', q:"Quel est le meilleur truc pour vérifier qu'il faut écrire « ont »?", o:["Le remplacer par « avaient »","Le remplacer par « il »","Le remplacer par « étaient »"], a:0, h:"Ont vient du verbe avoir.", x:"<i>Ont</i> est le verbe avoir au présent : on le remplace par <i>avaient</i>."},
    {k:'mc', q:"Quelle phrase est bien écrite?", o:["On ont fini.","Ils on fini.","Ils ont fini.","Ils sont fini."], a:2, h:"Ils avaient fini.", x:"<i>Ils ont fini</i> : <i>ont</i> est l'auxiliaire avoir (ils avaient fini). Le verbe finir prend avoir, pas être."},
    {k:'text', q:"Écris l'homophone qui convient : « Je ne sais pas ___ j'ai mis mes clés. » (ou / où)", a:["où"], h:"On parle d'un lieu.", x:"On parle d'un lieu (l'endroit des clés) : <i>où</i>, avec un accent grave."}
  ]
},
{
  id: 'fr5-5', subj: 'fr', grade: 'g5', term: 3, lang: 'fr',
  name: "Les types et les formes de phrases, la ponctuation",
  lesson: `<p>Une phrase ne sert pas toujours à la même chose : on peut raconter, poser une question, s'exclamer ou donner un ordre. Selon son but, la phrase a un <b>type</b>. Elle a aussi une <b>forme</b> : positive ou négative. La <b>ponctuation</b> aide le lecteur à bien comprendre.</p>
<h4>Les quatre types de phrases</h4>
<div class="box"><b>Déclarative</b> : donne une information. Finit par un point. <i>Le train part à huit heures.</i><br><b>Interrogative</b> : pose une question. Finit par un point d'interrogation. <i>Viens-tu ce soir?</i> / <i>Est-ce que tu viens?</i><br><b>Exclamative</b> : exprime une émotion. Finit par un point d'exclamation. <i>Quel beau coucher de soleil!</i><br><b>Impérative</b> : donne un ordre ou un conseil. Pas de sujet exprimé. <i>Ferme la porte.</i></div>
<h4>Les formes positive et négative</h4>
<p>Une phrase est <b>négative</b> quand elle contient deux mots de négation : <b>ne… pas</b>, <b>ne… jamais</b>, <b>ne… plus</b>, <b>ne… rien</b>, <b>ne… personne</b>. À l'écrit, il ne faut jamais oublier le <b>ne</b> (ou <b>n'</b> devant une voyelle) : <i>Il <u>n'</u>aime <u>pas</u> le hockey.</i></p>
<h4>La ponctuation</h4>
<ul><li>La <b>virgule</b> sépare les éléments d'une énumération (<i>des pommes, des poires et des bananes</i>) et isole un complément de phrase placé au début (<i>Au parc, les enfants jouent.</i>).</li>
<li>Les <b>deux-points</b> annoncent une énumération, une explication ou des paroles.</li>
<li>Les <b>guillemets</b> « » encadrent les paroles exactes de quelqu'un.</li>
<li>Le <b>tiret</b> indique, dans un dialogue, qu'un nouveau personnage parle.</li></ul>
<h4>Exemple</h4>
<p><i>Le soir, Maxime demande à son père : « Est-ce qu'on peut aller au parc? » Son père répond : « Mets tes bottes! Il ne fait pas chaud. »</i><br>On trouve ici une phrase interrogative, une phrase impérative et une phrase déclarative négative.</p>
<h4>Attention aux pièges</h4>
<ul><li>À l'oral, on dit souvent « Je veux pas ». À l'écrit, on écrit <i>Je <u>ne</u> veux pas.</i></li>
<li>Dans une question avec inversion, on met un <b>trait d'union</b> : <i>Aimes-tu</i>. « Tu aimes-tu? » est une tournure orale à éviter à l'écrit.</li>
<li>À l'impératif, les verbes en <i>-er</i> n'ont pas de <i>s</i> à la 2e personne du singulier : <i>Mange ta soupe.</i></li>
<li>On ne met généralement pas de virgule devant le <i>et</i> d'une énumération.</li></ul>
<ul class="vocab"><li><b>type de phrase</b> — déclaratif, interrogatif, exclamatif ou impératif</li><li><b>forme</b> — positive ou négative</li><li><b>énumération</b> — liste d'éléments</li><li><b>inversion</b> — le pronom sujet est placé après le verbe</li></ul>`,
  qs: [
    {k:'mc', q:"Quel est le type de la phrase « Ferme la porte. »?", o:["Déclarative","Interrogative","Exclamative","Impérative"], a:3, h:"On donne un ordre.", x:"C'est une phrase impérative : elle donne un ordre et n'a pas de sujet exprimé."},
    {k:'mc', q:"Quel est le type de la phrase « Quel beau coucher de soleil! »?", o:["Déclarative","Interrogative","Exclamative","Impérative"], a:2, h:"On exprime une émotion.", x:"C'est une phrase exclamative : elle exprime l'émerveillement et finit par un point d'exclamation."},
    {k:'mc', q:"Quel est le type de la phrase « Est-ce que tu viens? »?", o:["Déclarative","Interrogative","Exclamative","Impérative"], a:1, h:"On pose une question.", x:"C'est une phrase interrogative : <i>est-ce que</i> et le point d'interrogation montrent qu'on pose une question."},
    {k:'mc', q:"Quel est le type de la phrase « Le train part à huit heures. »?", o:["Déclarative","Interrogative","Exclamative","Impérative"], a:0, h:"On donne une information.", x:"C'est une phrase déclarative : elle donne une information et finit par un point."},
    {k:'tf', q:"Une phrase impérative n'a pas de sujet exprimé.", a:true, h:"« Range ta chambre. » Qui est le sujet écrit?", x:"Vrai. Dans <i>Range ta chambre</i>, on ne voit pas de sujet : c'est une marque de la phrase impérative."},
    {k:'mc', q:"Quelle est la forme de la phrase « Je ne mange jamais de brocoli. »?", o:["Positive","Négative"], a:1, h:"Cherche ne… jamais.", x:"Elle est négative : elle contient les mots de négation <i>ne… jamais</i>."},
    {k:'text', q:"Transforme à la forme négative avec « ne… pas » : « Il aime le hockey. »", a:["Il n'aime pas le hockey.","Il n'aime pas le hockey","Il n’aime pas le hockey.","Il n’aime pas le hockey"], h:"Devant une voyelle, ne devient n'.", x:"<i>Il n'aime pas le hockey.</i> Devant la voyelle de <i>aime</i>, <i>ne</i> devient <i>n'</i>."},
    {k:'mc', q:"Qu'est-ce qui manque à l'écrit dans « Je veux pas sortir »?", o:["le mot « ne »","le mot « pas »","un point d'exclamation","un sujet"], a:0, h:"La négation a deux parties.", x:"À l'écrit, il faut <i>ne… pas</i> : <i>Je ne veux pas sortir.</i>"},
    {k:'mc', q:"Quelle phrase est bien ponctuée?", o:["Au parc les enfants, jouent.","Au parc, les enfants jouent.","Au, parc les enfants jouent."], a:1, h:"Le complément de phrase est au début.", x:"Quand le complément de phrase <i>Au parc</i> est au début, on le sépare du reste par une virgule."},
    {k:'tf', q:"Dans une énumération simple, on ne met habituellement pas de virgule devant « et ».", a:true, h:"des pommes, des poires et des bananes", x:"Vrai : <i>des pommes, des poires et des bananes</i>. Le <i>et</i> remplace la dernière virgule."},
    {k:'mc', q:"Quel signe annonce une énumération ou une explication?", o:["Le point d'exclamation","Le tiret","Les deux-points","Le point"], a:2, h:"Il y a deux petits points l'un sur l'autre.", x:"Les deux-points annoncent une énumération, une explication ou des paroles rapportées."},
    {k:'mc', q:"Dans un dialogue, quel signe indique qu'un nouveau personnage parle?", o:["Le tiret","Le point-virgule","Les parenthèses"], a:0, h:"C'est un petit trait horizontal.", x:"Le tiret, au début d'une ligne, indique un changement d'interlocuteur dans un dialogue."},
    {k:'text', q:"Quel signe de ponctuation dois-tu mettre à la fin de « Comment t'appelles-tu »?", a:["?","point d'interrogation","un point d'interrogation","le point d'interrogation"], h:"On pose une question.", x:"C'est une question : on termine par un point d'interrogation (?)."},
    {k:'tf', q:"Dans « Viens-tu? », il faut un trait d'union entre le verbe et le pronom.", a:true, h:"Inversion du sujet.", x:"Vrai. Quand le pronom sujet est placé après le verbe (inversion), on les relie par un trait d'union."},
    {k:'mc', q:"Comment transformer « Tu aimes la musique. » en phrase interrogative avec inversion?", o:["Aimes-tu la musique?","Aimes tu la musique?","Tu aimes-tu la musique?"], a:0, h:"Le pronom passe après le verbe, avec un trait d'union.", x:"<i>Aimes-tu la musique?</i> : le pronom <i>tu</i> passe après le verbe et on ajoute un trait d'union. « Tu aimes-tu » est une tournure orale."},
    {k:'mc', q:"Laquelle de ces phrases est à la forme négative?", o:["Nous sortons souvent le soir.","Nous ne sortons plus le soir.","Sortons ce soir!"], a:1, h:"Cherche deux mots de négation.", x:"<i>Nous ne sortons plus le soir</i> contient <i>ne… plus</i> : elle est négative."},
    {k:'tf', q:"Une phrase exclamative se termine par un point d'exclamation.", a:true, h:"Quelle surprise!", x:"Vrai. Le point d'exclamation marque l'émotion de la phrase exclamative."},
    {k:'mc', q:"Quel type de phrase sert à donner un ordre ou un conseil?", o:["Déclarative","Interrogative","Impérative","Exclamative"], a:2, h:"Pense à « Range ta chambre ».", x:"La phrase impérative sert à donner un ordre, un conseil ou une consigne."},
    {k:'text', q:"Écris cette phrase à l'impératif : « Tu manges ta soupe. »", a:["Mange ta soupe.","Mange ta soupe","Mange ta soupe!"], h:"Enlève le sujet. Attention au s!", x:"<i>Mange ta soupe.</i> À l'impératif, on enlève le sujet et les verbes en -er n'ont pas de s à la 2e personne du singulier."},
    {k:'mc', q:"À quoi servent les guillemets « »?", o:["À terminer une phrase","À rapporter les paroles exactes de quelqu'un","À séparer des nombres"], a:1, h:"Il a dit : « Bonjour! »", x:"Les guillemets encadrent les paroles exactes d'une personne : <i>Il a dit : « Bonjour! »</i>"}
  ]
},
{
  id: 'fr5-6', subj: 'fr', grade: 'g5', term: 3, lang: 'fr',
  name: "Le vocabulaire et la compréhension de lecture",
  lesson: `<p>Plus tu connais de mots, plus tu comprends ce que tu lis et plus tes textes sont précis. Pour enrichir ton vocabulaire, tu peux observer comment les mots sont construits et comment ils se ressemblent. Ensuite, tu utiliseras des stratégies pour bien comprendre un texte.</p>
<h4>Synonymes et antonymes</h4>
<p>Un <b>synonyme</b> a un sens semblable : <i>content → joyeux</i>, <i>maison → demeure</i>. Un <b>antonyme</b> a un sens contraire : <i>rapide → lent</i>, <i>grand → petit</i>. Les synonymes évitent les répétitions dans un texte.</p>
<h4>Les familles de mots</h4>
<p>Une <b>famille de mots</b> regroupe des mots formés à partir du même <b>mot de base</b> et qui ont un lien de sens : <i>terre, terrain, terrestre, enterrer, atterrir</i>. Attention : <i>terrible</i> ressemble à <i>terre</i>, mais n'a aucun lien de sens avec elle!</p>
<h4>Préfixes et suffixes</h4>
<div class="box"><b>Préfixe</b> (au début du mot) : <b>re-</b> (de nouveau : <i>refaire</i>), <b>dé-</b> (contraire : <i>défaire</i>), <b>in- / im-</b> (contraire : <i>invisible, impossible</i>), <b>mé-</b> (contraire : <i>mécontent</i>), <b>pré-</b> (avant : <i>préhistoire</i>).<br><b>Suffixe</b> (à la fin du mot) : <b>-eur / -euse</b> (personne qui fait : <i>danseur</i>), <b>-ette</b> (petit : <i>fillette</i>), <b>-ment</b> (manière, pour former un adverbe : <i>doucement</i>), <b>-able</b> (qui peut être : <i>lavable</i>), <b>-ier</b> (métier : <i>jardinier</i>).</div>
<h4>Bien comprendre un texte</h4>
<p>Avant de lire, regarde le titre et fais des prédictions. Pendant la lecture, arrête-toi pour te demander : <i>Qui? Quoi? Où? Quand? Pourquoi?</i> Si un mot est difficile, utilise le contexte, la famille du mot ou le dictionnaire. Repère aussi ce que les <b>pronoms</b> remplacent : dans <i>Le castor coupe un arbre. <u>Il</u> le transporte.</i>, <i>il</i> remplace <i>le castor</i>.</p>
<p><b>Exemple :</b> <i>Le castor est un rongeur qui vit au bord des lacs.</i> → Qui? le castor. Quoi? un rongeur. Où? au bord des lacs. Le mot <i>rongeur</i> fait partie de la famille de <i>ronger</i> : un animal qui ronge.</p>
<h4>Attention aux pièges</h4>
<ul><li>Devant <b>b, m, p</b>, le préfixe <i>in-</i> devient <i>im-</i> : <i>impossible, imbuvable</i>.</li>
<li>Un mot qui « ressemble » n'est pas toujours de la même famille : il faut un lien de sens.</li>
<li>Dans le dictionnaire, on classe les mots selon l'ordre alphabétique, lettre par lettre : <i>chaise</i> vient avant <i>chameau</i>.</li></ul>
<ul class="vocab"><li><b>synonyme</b> — mot de sens semblable</li><li><b>antonyme</b> — mot de sens contraire</li><li><b>famille de mots</b> — mots qui ont le même mot de base et un lien de sens</li><li><b>préfixe</b> — élément ajouté au début d'un mot</li><li><b>suffixe</b> — élément ajouté à la fin d'un mot</li></ul>`,
  qs: [
    {k:'mc', q:"Quel est un <b>synonyme</b> de « content »?", o:["triste","joyeux","fâché","fatigué"], a:1, h:"Un mot de sens semblable.", x:"<i>Joyeux</i> veut presque dire la même chose que <i>content</i> : c'est un synonyme."},
    {k:'mc', q:"Quel est l'<b>antonyme</b> de « rapide »?", o:["vite","pressé","lent","agile"], a:2, h:"Un mot de sens contraire.", x:"<i>Lent</i> est le contraire de <i>rapide</i> : c'est un antonyme."},
    {k:'text', q:"Écris l'antonyme de « grand ».", a:["petit"], h:"Le contraire!", x:"Le contraire de <i>grand</i> est <i>petit</i>."},
    {k:'mc', q:"Quel mot ne fait <b>pas</b> partie de la famille de « terre »?", o:["terrain","enterrer","terrestre","terrible"], a:3, h:"Cherche le lien de sens.", x:"<i>Terrible</i> ressemble à <i>terre</i>, mais n'a aucun lien de sens avec elle. Les autres mots parlent tous de la terre."},
    {k:'mc', q:"Dans « refaire », que signifie le préfixe <b>re-</b>?", o:["faire de nouveau","ne pas faire","faire avant"], a:0, h:"Relire, recommencer…", x:"Le préfixe <i>re-</i> veut dire « de nouveau » : <i>refaire</i>, c'est faire encore une fois."},
    {k:'text', q:"Ajoute un préfixe pour former le contraire de « possible ».", a:["impossible"], h:"Devant p, in- devient im-.", x:"<i>Impossible</i> : le préfixe <i>in-</i> devient <i>im-</i> devant la lettre p."},
    {k:'text', q:"Forme le contraire de « content » avec le préfixe <b>mé-</b>.", a:["mécontent"], h:"mé + content", x:"<i>Mécontent</i> : le préfixe <i>mé-</i> donne un sens contraire."},
    {k:'mc', q:"Dans « fillette », le suffixe <b>-ette</b> indique…", o:["une action","un métier","quelque chose de petit"], a:2, h:"Maison → maisonnette.", x:"Le suffixe <i>-ette</i> indique la petitesse : une fillette est une petite fille."},
    {k:'mc', q:"Quel est le mot de base de « jardinier »?", o:["jardin","nier","jardiner"], a:0, h:"Enlève le suffixe -ier.", x:"<i>Jardinier</i> = <i>jardin</i> + <i>-ier</i> (suffixe de métier)."},
    {k:'tf', q:"« Heureux » et « malheureux » sont des antonymes.", a:true, h:"Ont-ils des sens contraires?", x:"Vrai. <i>Malheureux</i> veut dire le contraire de <i>heureux</i>."},
    {k:'mc', q:"Quel nom de personne est formé à partir du verbe « danser » avec le suffixe <b>-eur</b>?", o:["dansement","danseur","dansable"], a:1, h:"Une personne qui danse.", x:"<i>Danseur</i> : le suffixe <i>-eur</i> désigne une personne qui fait l'action."},
    {k:'text', q:"Forme un adverbe en <b>-ment</b> à partir de l'adjectif « doux ».", a:["doucement"], h:"On part du féminin : douce.", x:"On part du féminin <i>douce</i> et on ajoute <i>-ment</i> : <i>doucement</i>."},
    {k:'mc', q:"Dans le dictionnaire, quel mot vient en <b>premier</b>?", o:["chameau","chapeau","chaise","chandail"], a:2, h:"Compare la 4e lettre : chai, cham, chan, chap.", x:"<i>Chaise</i> vient en premier : à la 4e lettre, le i vient avant m, n et p."},
    {k:'mc', q:"Lis le texte.<br><i>« Le castor est un rongeur qui vit au bord des lacs et des rivières du Québec. Avec ses dents puissantes, il coupe des arbres pour construire sa hutte et des barrages. Le barrage fait monter le niveau de l'eau, ce qui protège l'entrée de la hutte contre les prédateurs. En hiver, le castor ne dort pas tout le temps : il mange les branches qu'il a gardées sous l'eau pendant l'automne. »</i><br>Où vit le castor?", o:["Dans le désert","Au bord des lacs et des rivières","En haute montagne"], a:1, h:"Relis la première phrase.", x:"La première phrase dit que le castor vit au bord des lacs et des rivières du Québec."},
    {k:'mc', q:"D'après le texte sur le castor, pourquoi construit-il des barrages?", o:["Pour pêcher des poissons","Pour faire monter l'eau et protéger l'entrée de sa hutte","Pour dormir dessus"], a:1, h:"Relis la troisième phrase.", x:"Le texte explique que le barrage fait monter l'eau, ce qui protège l'entrée de la hutte contre les prédateurs."},
    {k:'tf', q:"Selon le texte sur le castor, le castor dort pendant tout l'hiver.", a:false, h:"Relis la dernière phrase.", x:"Faux. Le texte dit que le castor <b>ne dort pas</b> tout le temps : il mange les branches gardées sous l'eau."},
    {k:'mc', q:"Dans « Avec ses dents puissantes, <b>il</b> coupe des arbres », que remplace le pronom « il »?", o:["le castor","le lac","l'arbre"], a:0, h:"Qui coupe des arbres?", x:"<i>Il</i> remplace <i>le castor</i> : c'est lui qui coupe des arbres avec ses dents."},
    {k:'mc', q:"D'après le texte, que mange le castor en hiver?", o:["Des poissons","Des insectes","Des branches gardées sous l'eau"], a:2, h:"Que fait-il pendant l'automne?", x:"Le castor mange les branches qu'il a gardées sous l'eau pendant l'automne."},
    {k:'mc', q:"Le mot « rongeur » fait partie de la même famille que…", o:["rond","ronger","rouge"], a:1, h:"Un rongeur ronge…", x:"Un <i>rongeur</i> est un animal qui <i>ronge</i> : les deux mots ont le même mot de base et un lien de sens."},
    {k:'text', q:"Quel mot du texte sur le castor désigne sa maison?", a:["hutte","sa hutte","la hutte","une hutte"], h:"Il la construit avec des branches.", x:"Dans le texte, la maison du castor s'appelle la <i>hutte</i>."}
  ]
},

/* ===================== SECONDAIRE 1 ===================== */
{
  id: 'fr1-1', subj: 'fr', grade: 's1', term: 1, lang: 'fr',
  name: "Les fonctions syntaxiques dans la phrase",
  lesson: `<p>Au primaire, tu as appris à reconnaître les classes de mots et les groupes. Au secondaire, on se demande aussi quel <b>rôle</b> joue chaque groupe dans la phrase : c'est sa <b>fonction syntaxique</b>. Un même groupe (par exemple un GN) peut avoir des fonctions différentes selon sa place et son lien avec les autres mots.</p>
<h4>Les fonctions dans la phrase</h4>
<div class="box"><b>Sujet</b> : obligatoire, non déplaçable; encadrable par <i>C'est… qui</i>; remplaçable par <i>il, elle, ils, elles, cela</i>.<br><b>Prédicat</b> : obligatoire; toujours un <b>GV</b>.<br><b>Complément de phrase (CP)</b> : facultatif, <b>effaçable</b> et <b>déplaçable</b>; on peut le détacher avec <i>et cela se passe…</i> ou <i>et ce, …</i></div>
<h4>Les fonctions dans le groupe du verbe</h4>
<ul><li><b>Complément direct du verbe (CD)</b> : construit <b>sans préposition</b>; remplaçable par <i>le, la, l', les, en</i> ou <i>cela</i>. <i>Ma sœur adore <u>les films d'horreur</u></i> → <i>Ma sœur <u>les</u> adore.</i></li>
<li><b>Complément indirect du verbe (CI)</b> : construit en général <b>avec une préposition</b> (à, de…); remplaçable par <i>lui, leur, y, en</i> ou <i>à cela, de cela</i>. <i>Léo téléphone <u>à sa grand-mère</u></i> → <i>Léo <u>lui</u> téléphone.</i></li>
<li><b>Attribut du sujet</b> : suit un <b>verbe attributif</b> (<i>être, paraître, sembler, devenir, demeurer, rester, avoir l'air</i>); il caractérise le sujet; remplaçable par <i>le</i>. <i>Le coureur semble <u>fatigué</u></i> → <i>Le coureur <u>le</u> semble.</i></li></ul>
<h4>La fonction dans le groupe du nom</h4>
<p>Le <b>complément du nom</b> précise le nom noyau d'un GN. Il peut être un adjectif (<i>une table <u>ronde</u></i>), un GPrép (<i>une table <u>en bois</u></i>), un GN (<i>le roi <u>Arthur</u></i>) ou une subordonnée relative (<i>la table <u>que j'ai achetée</u></i>). Il est généralement effaçable, mais pas déplaçable hors du GN.</p>
<h4>Exemple analysé</h4>
<p><i>Pendant la nuit, les joueurs de l'équipe ont donné leurs chandails à leurs partisans.</i><br>
CP : <i>Pendant la nuit</i> • Sujet : <i>les joueurs de l'équipe</i> (CN : <i>de l'équipe</i>) • Prédicat : <i>ont donné leurs chandails à leurs partisans</i> • CD : <i>leurs chandails</i> (→ <i>les</i>) • CI : <i>à leurs partisans</i> (→ <i>leur</i>).</p>
<h4>Attention aux pièges</h4>
<ul><li>Le pronom de remplacement suit le nombre : <i>à sa mère</i> → <i>lui</i>, <i>à ses parents</i> → <i>leur</i>.</li>
<li>Un CD peut être placé avant le verbe sous forme de pronom : <i>Je <u>la</u> regarde.</i></li>
<li>Ne confonds pas CP et CI : le CI fait partie du GV et ne se déplace pas en début de phrase.</li></ul>
<ul class="vocab"><li><b>fonction syntaxique</b> — rôle d'un groupe dans la phrase ou dans un groupe</li><li><b>CD</b> — complément direct du verbe</li><li><b>CI</b> — complément indirect du verbe</li><li><b>verbe attributif</b> — verbe qui introduit un attribut du sujet</li><li><b>pronominalisation</b> — remplacement par un pronom</li></ul>`,
  qs: [
    {k:'mc', q:"Quelle est la fonction de « Mes parents » dans « Mes parents cuisinent un gâteau »?", o:["Sujet","Prédicat","Complément de phrase","Complément direct"], a:0, h:"C'est… qui cuisinent?", x:"<i>C'est mes parents qui cuisinent un gâteau</i> : <i>Mes parents</i> est le sujet (remplaçable par <i>ils</i>)."},
    {k:'mc', q:"Dans la même phrase, quelle est la fonction de « un gâteau »?", o:["Complément indirect","Complément direct","Attribut du sujet","Complément de phrase"], a:1, h:"Remplace-le par un pronom : Mes parents en cuisinent un.", x:"<i>Un gâteau</i> est construit sans préposition et se remplace par <i>en</i> : c'est un complément direct du verbe."},
    {k:'mc', q:"Dans « Léo téléphone à sa grand-mère », quelle est la fonction de « à sa grand-mère »?", o:["Complément direct","Complément du nom","Complément indirect","Attribut du sujet"], a:2, h:"Il y a une préposition; Léo lui téléphone.", x:"Construit avec la préposition <i>à</i> et remplaçable par <i>lui</i>, c'est un complément indirect du verbe."},
    {k:'mc', q:"Dans « Le coureur semble fatigué », quelle est la fonction de « fatigué »?", o:["Complément direct","Complément du nom","Attribut du sujet","Complément de phrase"], a:2, h:"Sembler est un verbe attributif.", x:"<i>Fatigué</i> suit le verbe attributif <i>sembler</i> et caractérise le sujet : c'est un attribut du sujet."},
    {k:'mc', q:"Dans « une table en bois », quelle est la fonction de « en bois »?", o:["Complément du nom","Complément indirect","Complément de phrase","Sujet"], a:0, h:"Il précise le nom table.", x:"<i>En bois</i> est un GPrép qui précise le nom <i>table</i> : c'est un complément du nom."},
    {k:'mc', q:"Dans « Pendant la nuit, la neige est tombée », quelle est la fonction de « Pendant la nuit »?", o:["Complément indirect","Complément de phrase","Complément direct","Attribut du sujet"], a:1, h:"Peut-on l'effacer et le déplacer?", x:"<i>Pendant la nuit</i> est effaçable et déplaçable (<i>La neige est tombée pendant la nuit</i>) : c'est un complément de phrase."},
    {k:'tf', q:"Le complément direct peut être remplacé par « le, la, les » ou « en ».", a:true, h:"Je mange la pomme → Je la mange.", x:"Vrai. Le CD se pronominalise par <i>le, la, l', les, en</i> ou <i>cela</i>."},
    {k:'tf', q:"Le complément indirect peut souvent être remplacé par « lui, leur, y » ou « en ».", a:true, h:"Je pense à mon voyage → J'y pense.", x:"Vrai. Le CI se remplace par <i>lui, leur, y, en</i> (ou <i>à cela, de cela</i>)."},
    {k:'mc', q:"Lequel de ces verbes est un <b>verbe attributif</b>?", o:["manger","donner","courir","devenir"], a:3, h:"Il peut être suivi d'un adjectif qui décrit le sujet.", x:"<i>Devenir</i> est attributif : <i>Il devient grand</i>. Les autres verbes ne relient pas le sujet à un attribut."},
    {k:'mc', q:"Quelles propriétés permettent de reconnaître le complément de phrase?", o:["Il est effaçable et déplaçable","Il se remplace toujours par « le »","Il suit toujours un verbe attributif","Il commence toujours par « à »"], a:0, h:"Pense à « Hier, je suis allé au cinéma ».", x:"Le CP est facultatif (effaçable) et mobile (déplaçable). C'est ce qui le distingue des compléments du verbe."},
    {k:'text', q:"Écris le complément direct dans : « Ma sœur adore les films d'horreur. »", a:["les films d'horreur","les films d’horreur"], h:"Ma sœur LES adore.", x:"<i>Les films d'horreur</i> est remplaçable par <i>les</i> (<i>Ma sœur les adore</i>) : c'est le CD."},
    {k:'text', q:"Écris le noyau du sujet dans : « Les joueurs de l'équipe gagnent. »", a:["joueurs"], h:"C'est le nom qui donne son nombre au verbe.", x:"Le noyau du GN sujet est <i>joueurs</i>; <i>de l'équipe</i> est son complément du nom."},
    {k:'mc', q:"Dans « Les joueurs de l'équipe gagnent », quelle est la fonction de « de l'équipe »?", o:["Complément indirect","Complément de phrase","Complément du nom"], a:2, h:"Il se rattache au nom joueurs.", x:"<i>De l'équipe</i> précise le nom <i>joueurs</i> à l'intérieur du GN : c'est un complément du nom."},
    {k:'mc', q:"Le prédicat est toujours…", o:["un GN","un GV","un GPrép","un GAdj"], a:1, h:"Son noyau est un verbe conjugué.", x:"La fonction de prédicat est toujours remplie par un groupe du verbe (GV)."},
    {k:'mc', q:"Dans « Ils parlent de leurs vacances », quelle est la fonction de « de leurs vacances »?", o:["Complément direct","Complément du nom","Complément de phrase","Complément indirect"], a:3, h:"Ils en parlent. Peut-on le déplacer au début?", x:"<i>De leurs vacances</i> est introduit par <i>de</i>, se remplace par <i>en</i> et ne se déplace pas : c'est un CI."},
    {k:'mc', q:"Quel pronom peut remplacer un attribut du sujet, comme dans « Cette pizza est délicieuse »?", o:["lui","le","y","leur"], a:1, h:"Cette pizza ___ est.", x:"L'attribut du sujet se remplace par <i>le</i> : <i>Cette pizza l'est.</i>"},
    {k:'tf', q:"Le complément de phrase est obligatoire dans la phrase.", a:false, h:"Peut-on l'effacer?", x:"Faux. Le CP est facultatif : on peut l'effacer sans rendre la phrase incorrecte."},
    {k:'mc', q:"Dans « Le chien de Marie aboie chaque matin », quel groupe est un <b>GPrép</b>?", o:["de Marie","Le chien","aboie","chaque matin"], a:0, h:"Un GPrép commence par une préposition.", x:"<i>De Marie</i> commence par la préposition <i>de</i> : c'est un GPrép (complément du nom <i>chien</i>). <i>Chaque matin</i> est un GN."},
    {k:'text', q:"Remplace le CD par un pronom : « Les enfants offrent des fleurs à leur mère. » → « Les enfants ___ offrent à leur mère. »", a:["en"], h:"Des fleurs : quantité indéterminée.", x:"Un CD introduit par <i>des</i> se remplace par <i>en</i> : <i>Les enfants en offrent à leur mère.</i>"},
    {k:'mc', q:"Quel pronom remplace le CI « à leur mère » dans la phrase précédente?", o:["leur","lui","la","en"], a:1, h:"Combien de mères?", x:"<i>À leur mère</i> désigne une seule personne : on emploie <i>lui</i> (<i>Les enfants lui offrent des fleurs</i>). Le déterminant <i>leur</i> ne change rien."}
  ]
},
{
  id: 'fr1-2', subj: 'fr', grade: 's1', term: 1, lang: 'fr',
  name: "La conjugaison : conditionnel, subjonctif et temps composés",
  lesson: `<p>Au secondaire, tu enrichis tes textes avec de nouveaux temps et modes. Le <b>mode</b> indique comment on présente l'action : comme réelle (indicatif), comme possible ou soumise à une condition (conditionnel), comme souhaitée ou nécessaire (subjonctif), ou comme un ordre (impératif).</p>
<h4>Le conditionnel présent</h4>
<p>Il exprime une action soumise à une condition, un souhait ou une demande polie. On le forme avec le <b>radical du futur</b> + les <b>terminaisons de l'imparfait</b> : <b>-rais, -rais, -rait, -rions, -riez, -raient</b>.</p>
<p><i>Si j'avais le temps, je <u>viendrais</u>. Je <u>voudrais</u> un verre d'eau, s'il vous plaît.</i></p>
<h4>Le subjonctif présent</h4>
<p>On l'emploie après des expressions de nécessité, de volonté, de souhait ou d'émotion : <i>il faut que, je veux que, je souhaite que, bien que, pour que</i>. Terminaisons : <b>-e, -es, -e, -ions, -iez, -ent</b>.</p>
<p><i>Il faut que tu <u>finisses</u>. Je veux que nous <u>soyons</u> à l'heure.</i> Irréguliers à connaître : <i>que j'aie, que je sois, que j'aille, que je fasse, que je puisse, que je sache, que je veuille</i>.</p>
<h4>Les temps composés</h4>
<div class="box">Un temps composé = <b>auxiliaire (avoir ou être) conjugué</b> + <b>participe passé</b>. À chaque temps simple correspond un temps composé :<br>• présent → <b>passé composé</b> : <i>j'ai fini</i><br>• imparfait → <b>plus-que-parfait</b> : <i>j'avais fini</i><br>• futur simple → <b>futur antérieur</b> : <i>j'aurai fini</i><br>• conditionnel présent → <b>conditionnel passé</b> : <i>j'aurais fini</i></div>
<h4>Exemple dans un récit</h4>
<p><i>Quand nous <u>sommes arrivés</u>, le film <u>avait commencé</u>. Si nous <u>étions partis</u> plus tôt, nous l'<u>aurions vu</u> en entier. La prochaine fois, je veux que nous <u>partions</u> avant six heures. Quand tu <u>auras fini</u> ton souper, nous y <u>irons</u>.</i></p>
<h4>Attention aux pièges</h4>
<ul><li><b>Futur ou conditionnel?</b> <i>je mangerai</i> (futur, certain) / <i>je mangerais</i> (conditionnel). Truc : remplace par <i>il</i> → <i>il mangera</i> ou <i>il mangerait</i>.</li>
<li>Après <b>si</b> exprimant une condition, on n'emploie jamais le conditionnel : <i>Si j'<u>avais</u></i>, et non « si j'aurais ».</li>
<li>N'oublie pas le <b>i</b> au subjonctif avec nous et vous : <i>que nous <u>riions</u>, que vous <u>voyiez</u></i>.</li>
<li><i>Que j'aie</i> (subjonctif) ne s'écrit pas comme <i>j'ai</i> (indicatif).</li></ul>
<ul class="vocab"><li><b>mode</b> — manière de présenter l'action (indicatif, conditionnel, subjonctif, impératif…)</li><li><b>temps composé</b> — auxiliaire + participe passé</li><li><b>plus-que-parfait</b> — action passée antérieure à une autre action passée</li><li><b>futur antérieur</b> — action future terminée avant une autre action future</li></ul>`,
  qs: [
    {k:'text', q:"Conjugue <b>aimer</b> au conditionnel présent avec <b>j'</b>.", a:["aimerais","j'aimerais","j’aimerais"], h:"Radical du futur + terminaison de l'imparfait.", x:"<i>J'aimerais</i> : radical <i>aimer-</i> + <i>-ais</i>."},
    {k:'text', q:"Conjugue <b>pouvoir</b> au conditionnel présent avec <b>nous</b>.", a:["pourrions","nous pourrions"], h:"Le radical du futur est pourr-.", x:"<i>Nous pourrions</i> : radical <i>pourr-</i> + <i>-ions</i>."},
    {k:'mc', q:"Complète : « Si j'avais le temps, je ___ » (venir).", o:["viendrai","viendrais","venais","vienne"], a:1, h:"Une condition au passé (si + imparfait)…", x:"Après <i>si</i> + imparfait, le verbe principal est au conditionnel présent : <i>je viendrais</i>."},
    {k:'tf', q:"Après le « si » qui exprime une condition, on n'emploie pas le conditionnel.", a:true, h:"Si j'aurais… ou si j'avais?", x:"Vrai. On écrit <i>Si j'avais</i>, jamais « si j'aurais »."},
    {k:'text', q:"Conjugue au subjonctif présent : « Il faut que tu (finir) ».", a:["finisses"], h:"Radical finiss- + -es.", x:"<i>Que tu finisses</i> : radical <i>finiss-</i> + terminaison <i>-es</i>."},
    {k:'text', q:"Conjugue <b>être</b> au subjonctif présent : « que nous ___ ».", a:["soyons"], h:"Il n'y a pas de i après le y.", x:"<i>Que nous soyons</i> : forme irrégulière du verbe être."},
    {k:'mc', q:"Quelle est la forme de <b>avoir</b> au subjonctif présent : « que j'___ »?", o:["aie","ai","aies","ait"], a:0, h:"Ce n'est pas la même que l'indicatif.", x:"<i>Que j'aie</i> : au subjonctif, avoir fait <i>aie, aies, ait, ayons, ayez, aient</i>."},
    {k:'mc', q:"Complète au subjonctif : « Je veux qu'il ___ ses devoirs. » (faire)", o:["fait","ferait","fasse","fera"], a:2, h:"Je veux que… demande le subjonctif.", x:"<i>Je veux que</i> exprime la volonté : subjonctif <i>qu'il fasse</i>."},
    {k:'text', q:"Conjugue <b>aller</b> au subjonctif présent : « que vous ___ ».", a:["alliez"], h:"Avec vous, le radical redevient all-.", x:"<i>Que vous alliez</i> : radical <i>all-</i> + <i>-iez</i>."},
    {k:'mc', q:"Quelle expression est suivie du <b>subjonctif</b>?", o:["Je pense que","Je sais que","Il faut que","Parce que"], a:2, h:"Laquelle exprime une nécessité?", x:"<i>Il faut que</i> exprime la nécessité et commande le subjonctif. Les autres sont suivies de l'indicatif."},
    {k:'mc', q:"Quel est le plus-que-parfait de « nous finissons »?", o:["nous avons fini","nous avions fini","nous aurons fini","nous aurions fini"], a:1, h:"Auxiliaire à l'imparfait.", x:"Plus-que-parfait = auxiliaire à l'imparfait + participe passé : <i>nous avions fini</i>."},
    {k:'text', q:"Conjugue <b>partir</b> au futur antérieur avec <b>tu</b>.", a:["seras parti","seras partie","tu seras parti","tu seras partie"], h:"Partir prend l'auxiliaire être, au futur.", x:"<i>Tu seras parti(e)</i> : auxiliaire être au futur simple + participe passé."},
    {k:'mc', q:"Quel est le conditionnel passé de « elle dit »?", o:["elle avait dit","elle aura dit","elle aurait dit","elle a dit"], a:2, h:"Auxiliaire au conditionnel présent.", x:"Conditionnel passé = auxiliaire au conditionnel présent + participe passé : <i>elle aurait dit</i>."},
    {k:'tf', q:"Un temps composé est formé d'un auxiliaire et d'un participe passé.", a:true, h:"j'ai mangé, j'avais mangé…", x:"Vrai. Exemple : <i>j'avais mangé</i> = <i>avais</i> (auxiliaire) + <i>mangé</i> (participe passé)."},
    {k:'mc', q:"Au plus-que-parfait, l'auxiliaire est conjugué…", o:["au présent","à l'imparfait","au futur simple","au conditionnel"], a:1, h:"J'avais…", x:"Au plus-que-parfait, l'auxiliaire est à l'imparfait : <i>j'avais, j'étais</i>."},
    {k:'mc', q:"Complète : « Demain, je ___ chez toi, c'est promis. » (manger)", o:["mangerai","mangerais"], a:0, h:"Remplace par « il » : il mangera ou il mangerait?", x:"C'est une action future certaine : futur simple <i>je mangerai</i> (<i>il mangera</i>)."},
    {k:'text', q:"Conjugue <b>vouloir</b> au conditionnel présent avec <b>ils</b>.", a:["voudraient","ils voudraient"], h:"Radical voudr-.", x:"<i>Ils voudraient</i> : radical <i>voudr-</i> + <i>-aient</i>."},
    {k:'mc', q:"Dans « Je voudrais un verre d'eau », le conditionnel exprime…", o:["un ordre","la politesse","un fait passé certain"], a:1, h:"Compare avec « Je veux un verre d'eau ».", x:"Le conditionnel adoucit la demande : il exprime la politesse."},
    {k:'text', q:"Conjugue <b>pouvoir</b> au subjonctif présent : « que je ___ ».", a:["puisse"], h:"Radical puiss-.", x:"<i>Que je puisse</i> : pouvoir a le radical irrégulier <i>puiss-</i> au subjonctif."},
    {k:'mc', q:"À quel temps est « Elles étaient arrivées »?", o:["Passé composé","Plus-que-parfait","Futur antérieur","Conditionnel passé"], a:1, h:"Auxiliaire être à l'imparfait.", x:"<i>Étaient</i> est l'auxiliaire être à l'imparfait + participe passé : c'est le plus-que-parfait."}
  ]
},
{
  id: 'fr1-3', subj: 'fr', grade: 's1', term: 2, lang: 'fr',
  name: "L'accord du participe passé",
  lesson: `<p>Le <b>participe passé</b> (<i>mangé, fini, pris, venu</i>) sert à former les temps composés et peut aussi être employé comme un adjectif. Selon la façon dont il est employé, il s'accorde… ou non! Voici les trois cas de base à maîtriser en Secondaire 1.</p>
<h4>Cas 1 : le participe passé employé seul</h4>
<p>Sans auxiliaire, le participe passé se comporte comme un <b>adjectif</b> : il reçoit le genre et le nombre du nom (ou pronom) auquel il se rapporte. <i>Les fleurs <u>cueillies</u> ce matin sont fanées. Les devoirs <u>terminés</u>, nous sommes sortis.</i></p>
<h4>Cas 2 : avec l'auxiliaire être</h4>
<p>Le participe passé employé avec <b>être</b> reçoit le genre et le nombre du <b>sujet</b>. <i>Les filles sont <u>parties</u>. Julie, tu es <u>arrivée</u> en retard!</i></p>
<h4>Cas 3 : avec l'auxiliaire avoir</h4>
<p>Le participe passé employé avec <b>avoir</b> ne s'accorde <b>jamais avec le sujet</b>. Il s'accorde avec le <b>complément direct (CD)</b> seulement si ce CD est placé <b>avant</b> le verbe. Si le CD est après, ou s'il n'y a pas de CD, le participe reste invariable.</p>
<div class="box"><b>Avec être</b> → accord avec le sujet.<br><b>Avec avoir</b> → accord avec le CD placé avant; sinon, invariable.<br><b>Seul</b> → accord comme un adjectif.<br><b>CD souvent placés avant :</b> les pronoms <i>le, la, l', les</i>, le pronom relatif <i>que</i>, un GN avec <i>quel(s), quelle(s)</i>.</div>
<h4>Exemples analysés</h4>
<p><i>Nous avons <u>mangé</u> des pommes.</i> → CD <i>des pommes</i> après : invariable.<br>
<i>Les pommes que nous avons <u>mangées</u>…</i> → CD <i>que</i> (= les pommes) avant : féminin pluriel.<br>
<i>Ces lettres, je les ai <u>écrites</u> hier.</i> → CD <i>les</i> (= ces lettres) avant.<br>
<i>Quelle robe as-tu <u>choisie</u>?</i> → CD <i>quelle robe</i> avant.<br>
<i>Elles ont <u>ri</u>.</i> → pas de CD : invariable.</p>
<h4>Attention aux pièges</h4>
<ul><li>Pour trouver la lettre finale muette d'un participe, mets-le au féminin : <i>pris → prise, mis → mise, fait → faite, écrit → écrite</i>.</li>
<li>Avec avoir, ne cherche jamais à accorder avec le sujet : <i>Elles ont <u>mangé</u></i>.</li>
<li>Pour savoir si c'est <i>é</i> ou <i>er</i>, remplace par un verbe comme <i>vendre</i> : <i>vendu</i> → participe <i>é</i>; <i>vendre</i> → infinitif <i>er</i>.</li></ul>
<ul class="vocab"><li><b>participe passé</b> — forme verbale comme <i>chanté, fini, venu</i></li><li><b>auxiliaire</b> — avoir ou être</li><li><b>CD placé avant</b> — complément direct situé avant le verbe (souvent un pronom)</li><li><b>invariable</b> — qui ne change pas de forme</li></ul>`,
  qs: [
    {k:'mc', q:"Complète : « Les filles sont ___ » (partir).", o:["parti","partie","partis","parties"], a:3, h:"Avec être, on accorde avec le sujet.", x:"Avec l'auxiliaire être, le participe s'accorde avec le sujet <i>Les filles</i> (féminin pluriel) : <i>parties</i>."},
    {k:'mc', q:"Complète : « Nous avons ___ des pommes. » (manger)", o:["mangé","mangés","mangées"], a:0, h:"Où est le CD?", x:"Avec avoir, le CD <i>des pommes</i> est placé après le verbe : le participe reste invariable, <i>mangé</i>."},
    {k:'mc', q:"Complète : « Les pommes que nous avons ___ étaient sucrées. » (manger)", o:["mangé","mangés","mangées"], a:2, h:"Que remplace « les pommes » et il est placé avant.", x:"Le CD <i>que</i> (mis pour <i>les pommes</i>, féminin pluriel) est placé avant <i>avons</i> : <i>mangées</i>."},
    {k:'tf', q:"Le participe passé employé avec être s'accorde avec le sujet.", a:true, h:"Elle est venue.", x:"Vrai : <i>Elle est venue, ils sont venus.</i>"},
    {k:'tf', q:"Le participe passé employé avec avoir s'accorde toujours avec le sujet.", a:false, h:"Elles ont mangé…", x:"Faux. Avec avoir, on n'accorde jamais avec le sujet; on accorde seulement avec un CD placé avant."},
    {k:'text', q:"Écris le participe passé bien accordé : « Elle est ___ » (tomber).", a:["tombée"], h:"Auxiliaire être, sujet féminin singulier.", x:"Avec être, accord avec le sujet <i>Elle</i> : <i>tombée</i>."},
    {k:'text', q:"Écris le participe passé bien accordé : « Ces lettres, je les ai ___ hier. » (écrire)", a:["écrites"], h:"Les = ces lettres, placé avant.", x:"Le CD <i>les</i> (= ces lettres, féminin pluriel) est avant l'auxiliaire avoir : <i>écrites</i>."},
    {k:'mc', q:"Complète : « La chanson qu'il a ___ était magnifique. » (chanter)", o:["chanté","chantée","chantés"], a:1, h:"Qu' remplace la chanson.", x:"Le CD <i>qu'</i> (= la chanson, féminin singulier) est placé avant : <i>chantée</i>."},
    {k:'mc', q:"Complète : « Mes cousins sont ___ hier. » (venir)", o:["venu","venues","venus"], a:2, h:"Auxiliaire être, sujet masculin pluriel.", x:"Avec être, accord avec <i>Mes cousins</i> (masculin pluriel) : <i>venus</i>."},
    {k:'mc', q:"Complète : « Les devoirs ___, nous sommes sortis jouer. » (terminer)", o:["terminé","terminés","terminées"], a:1, h:"Le participe est employé seul.", x:"Employé seul, le participe s'accorde comme un adjectif avec <i>devoirs</i> (masculin pluriel) : <i>terminés</i>."},
    {k:'text', q:"Écris le participe passé : « Elles ont ___ aux éclats. » (rire)", a:["ri"], h:"Y a-t-il un CD?", x:"Avec avoir et sans CD, le participe reste invariable : <i>ri</i>."},
    {k:'mc', q:"Dans « Les livres que j'ai lus », quel est le CD placé avant le verbe?", o:["j'","que (qui reprend « les livres »)","ai"], a:1, h:"J'ai lu quoi?", x:"<i>Que</i> est un pronom relatif qui reprend <i>les livres</i>; il est CD de <i>ai lus</i>, placé avant : d'où l'accord masculin pluriel."},
    {k:'text', q:"Écris le participe passé masculin singulier du verbe <b>prendre</b>.", a:["pris"], h:"Pense au féminin : une photo prise.", x:"<i>Pris</i> : le féminin <i>prise</i> révèle le s final."},
    {k:'text', q:"Écris le participe passé masculin singulier du verbe <b>faire</b>.", a:["fait"], h:"Pense au féminin : une chose faite.", x:"<i>Fait</i> : le féminin <i>faite</i> révèle le t final."},
    {k:'mc', q:"Complète : « Les fleurs ___ ce matin sont déjà fanées. » (cueillir)", o:["cueilli","cueillis","cueillie","cueillies"], a:3, h:"Participe employé seul, comme un adjectif.", x:"Employé seul, le participe s'accorde avec <i>fleurs</i> (féminin pluriel) : <i>cueillies</i>."},
    {k:'mc', q:"Complète : « Julie, tu es ___ en retard! » (arriver)", o:["arrivé","arrivée","arrivés"], a:1, h:"Tu, c'est Julie.", x:"Avec être, accord avec le sujet <i>tu</i>, qui désigne Julie (féminin singulier) : <i>arrivée</i>."},
    {k:'tf', q:"Dans « Ils ont regardé la télévision », « regardé » est invariable parce que le CD est placé après le verbe.", a:true, h:"Où est « la télévision »?", x:"Vrai. Le CD <i>la télévision</i> suit le verbe : le participe employé avec avoir reste invariable."},
    {k:'mc', q:"Complète : « Quelle robe as-tu ___? » (choisir)", o:["choisi","choisie","choisis"], a:1, h:"Le CD « quelle robe » est au début.", x:"Le CD <i>Quelle robe</i> (féminin singulier) est placé avant le verbe : <i>choisie</i>."},
    {k:'text', q:"Écris le participe passé bien accordé : « Les gâteaux? Mes amis les ont ___. » (manger)", a:["mangés"], h:"Les = les gâteaux.", x:"Le CD <i>les</i> (= les gâteaux, masculin pluriel) est placé avant : <i>mangés</i>."},
    {k:'mc', q:"Pour savoir par quelle lettre muette se termine le participe passé de « mettre », on peut le mettre…", o:["au futur","au pluriel","au féminin"], a:2, h:"Une table mi…", x:"Au féminin, on entend la consonne : <i>mise</i>. Donc le masculin s'écrit <i>mis</i>."}
  ]
},
{
  id: 'fr1-4', subj: 'fr', grade: 's1', term: 2, lang: 'fr',
  name: "Les homophones avancés",
  lesson: `<p>Tu maîtrises déjà <i>a/à</i>, <i>son/sont</i> ou <i>on/ont</i>. Au secondaire, d'autres homophones demandent plus de réflexion. La stratégie reste la même : identifier la <b>classe du mot</b> et faire un <b>remplacement</b>.</p>
<h4>Les homophones les plus fréquents</h4>
<div class="box"><b>ce / se</b> : <i>se</i> = pronom devant un verbe pronominal (<i>il se lave</i> → <i>je me lave</i>). <i>Ce</i> = déterminant ou pronom (<i>ce livre</i>, <i>ce que</i>).<br><b>c'est / s'est / ses / ces / sait</b> : <i>c'est</i> → <i>cela est</i>; <i>s'est</i> → verbe pronominal (<i>elle s'est blessée</i>); <i>ses</i> → les siens; <i>ces</i> → ces… -là; <i>sait</i> → savait.<br><b>leur / leurs</b> : <i>leur</i> pronom devant un verbe → <i>lui</i>, invariable. <i>Leur(s)</i> déterminant devant un nom → s'accorde : <i>leurs cahiers</i>.<br><b>quel(le) / qu'elle</b> : <i>qu'elle</i> → <i>qu'il</i>. Sinon, <i>quel</i> s'accorde avec le nom : <i>quelle heure</i>.<br><b>quand / quant / qu'en</b> : <i>quand</i> = moment (lorsque); <i>quant à</i> = en ce qui concerne; <i>qu'en</i> = que + en.<br><b>peu / peut / peux</b> : <i>peu</i> = pas beaucoup; <i>peut, peux</i> = verbe pouvoir (pouvait).<br><b>ni / n'y</b> : <i>ni</i> = négation qui relie (ni… ni); <i>n'y</i> = ne + y.<br><b>la / là / l'a</b> : <i>l'a</i> → <i>l'avait</i>; <i>là</i> = lieu (là-bas); <i>la</i> = déterminant ou pronom.</div>
<h4>Infinitif en -er ou participe en -é?</h4>
<p>Remplace le verbe par un verbe en <i>-re</i> comme <b>vendre</b> ou <b>mordre</b>. <i>Il veut <u>parler</u></i> → <i>Il veut vendre</i> : infinitif <b>-er</b>. <i>J'ai <u>terminé</u></i> → <i>J'ai vendu</i> : participe <b>-é</b>.</p>
<h4>Exemple dans un texte</h4>
<p><i><u>C'est</u> la fin du tournoi. Les joueuses rangent <u>leurs</u> bâtons; l'entraîneuse <u>leur</u> dit bravo. Maya <u>s'est</u> blessée, mais elle <u>sait</u> qu'elle <u>peut</u> rejouer bientôt. <u>Quant à</u> moi, je n'ai <u>ni</u> faim <u>ni</u> soif : je veux juste <u>rentrer</u>!</i></p>
<h4>Attention aux pièges</h4>
<ul><li>Le pronom <i>leur</i> ne prend <b>jamais</b> de s : <i>je leur parle</i>.</li>
<li>Devant un verbe pronominal, c'est <i>se</i> : <i>Il <u>se</u> souvient</i>. <i>S'en</i> = se + en : <i>Elle <u>s'en</u> souvient</i>.</li>
<li><i>Je peux, tu peux, il peut</i> : le x est réservé à je et tu.</li>
<li>Après une préposition (<i>pour, sans, de, à</i>), le verbe est à l'infinitif : <i>pour <u>manger</u></i>.</li></ul>
<ul class="vocab"><li><b>homophones</b> — mots qui se prononcent de la même façon mais s'écrivent différemment</li><li><b>verbe pronominal</b> — verbe accompagné d'un pronom de même personne que le sujet (<i>se laver</i>)</li><li><b>infinitif</b> — forme non conjuguée du verbe (<i>parler, finir</i>)</li><li><b>déterminant possessif</b> — mon, ton, son, leur, leurs…</li></ul>`,
  qs: [
    {k:'mc', q:"Complète : « Il ___ lave les mains. »", o:["ce","se"], a:1, h:"Remplace « il » par « je » : je me lave.", x:"Avec <i>je</i>, on dirait <i>je me lave</i> : c'est le pronom <i>se</i> d'un verbe pronominal."},
    {k:'mc', q:"Complète : « ___ livre est à moi. »", o:["Ce","Se"], a:0, h:"Il est devant un nom.", x:"Devant le nom <i>livre</i>, c'est le déterminant <i>ce</i>."},
    {k:'mc', q:"Complète : « ___ beau aujourd'hui! »", o:["S'est","Ses","C'est","Ces"], a:2, h:"Remplace par « cela est ».", x:"<i>Cela est beau</i> fonctionne : on écrit <i>c'est</i>."},
    {k:'mc', q:"Complète : « Elle ___ blessée au genou. »", o:["c'est","s'est","sait","ses"], a:1, h:"Verbe pronominal se blesser.", x:"<i>Se blesser</i> est pronominal : au passé composé, <i>elle s'est blessée</i> (je me suis blessée)."},
    {k:'mc', q:"Complète : « Je ___ que tu as raison. »", o:["sais","sait","c'est","ses"], a:0, h:"Verbe savoir avec je.", x:"C'est le verbe savoir au présent avec <i>je</i> : <i>je sais</i> (avec un s)."},
    {k:'mc', q:"Complète : « Je ___ ai donné un cadeau. » (à mes amis)", o:["leurs","leur"], a:1, h:"Devant un verbe, remplace par « lui ».", x:"Devant le verbe, <i>leur</i> est un pronom (je lui ai donné) : il est invariable, sans s."},
    {k:'mc', q:"Complète : « Les élèves rangent ___ cahiers. »", o:["leur","leurs"], a:1, h:"Il est devant un nom pluriel.", x:"Devant le nom pluriel <i>cahiers</i>, <i>leurs</i> est un déterminant qui s'accorde : <i>leurs cahiers</i>."},
    {k:'mc', q:"Complète : « ___ heure est-il? »", o:["Quel","Quelle","Qu'elle"], a:1, h:"Heure est un nom féminin.", x:"<i>Quelle</i> est un déterminant qui s'accorde avec <i>heure</i>, nom féminin singulier."},
    {k:'mc', q:"Complète : « Je crois ___ viendra demain. »", o:["quelle","quel","qu'elle"], a:2, h:"Remplace par « qu'il ».", x:"<i>Je crois qu'il viendra</i> fonctionne : on écrit <i>qu'elle</i> (que + elle)."},
    {k:'mc', q:"Complète : « ___ tu arriveras, appelle-moi. »", o:["Quand","Quant","Qu'en"], a:0, h:"Remplace par « lorsque ».", x:"<i>Lorsque tu arriveras</i> fonctionne : <i>quand</i> indique le moment."},
    {k:'mc', q:"Complète : « ___ à moi, je reste ici. »", o:["Quand","Qu'en","Quant"], a:2, h:"En ce qui me concerne…", x:"<i>Quant à</i> signifie « en ce qui concerne » : <i>Quant à moi</i>."},
    {k:'mc', q:"Complète : « Il ___ courir très vite. »", o:["peu","peut","peux"], a:1, h:"Remplace par « pouvait ».", x:"<i>Il pouvait courir</i> : c'est le verbe pouvoir avec <i>il</i>, donc <i>peut</i>."},
    {k:'mc', q:"Complète : « J'ai ___ de temps. »", o:["peu","peut","peux"], a:0, h:"Pas beaucoup.", x:"<i>Peu</i> signifie « pas beaucoup » : c'est un adverbe."},
    {k:'mc', q:"Complète : « Elle ___ souvient très bien. »", o:["sans","c'en","s'en","sent"], a:2, h:"Se souvenir de quelque chose : je m'en souviens.", x:"Avec <i>je</i> : <i>je m'en souviens</i>. On écrit donc <i>s'en</i> (se + en)."},
    {k:'mc', q:"Complète : « Je n'aime ___ les épinards ___ le brocoli. »", o:["ni / ni","n'y / n'y"], a:0, h:"Négation qui relie deux éléments.", x:"<i>Ni… ni</i> relie deux éléments dans une phrase négative."},
    {k:'mc', q:"Complète : « Il ___ a plus de lait. »", o:["ni","n'y"], a:1, h:"Il y a → il n'y a pas.", x:"On part de <i>il y a</i> et on ajoute la négation : <i>il n'y a plus</i> (ne + y)."},
    {k:'mc', q:"Complète : « Nous allons mang___ au restaurant. »", o:["manger","mangé","mangez"], a:0, h:"Remplace par « vendre ».", x:"<i>Nous allons vendre</i> fonctionne : il faut l'infinitif <i>manger</i>."},
    {k:'text', q:"Écris la bonne forme : « J'ai (terminer) mon travail. »", a:["terminé"], h:"J'ai vendu…", x:"<i>J'ai vendu</i> → participe passé : <i>terminé</i>."},
    {k:'text', q:"Écris la bonne forme : « Il veut (parler) au directeur. »", a:["parler"], h:"Il veut vendre…", x:"<i>Il veut vendre</i> → infinitif : <i>parler</i>."},
    {k:'tf', q:"Le pronom « leur » placé devant un verbe peut être remplacé par « lui » et ne prend jamais de s.", a:true, h:"Je leur parle → je lui parle.", x:"Vrai. Le pronom personnel <i>leur</i> est invariable."},
    {k:'mc', q:"Complète : « Cette chanson, il ___ chantée hier. »", o:["la","là","l'a"], a:2, h:"Remplace par « l'avait ».", x:"<i>Il l'avait chantée</i> fonctionne : on écrit <i>l'a</i> (pronom l' + verbe avoir)."}
  ]
},
{
  id: 'fr1-5', subj: 'fr', grade: 's1', term: 3, lang: 'fr',
  name: "La subordonnée relative et la cohérence textuelle",
  lesson: `<p>Pour écrire des textes riches et clairs, il faut savoir <b>enchaîner les idées</b>. La subordonnée relative permet de donner des précisions sans répéter le nom. Les marqueurs de relation et la reprise de l'information rendent le texte <b>cohérent</b>, c'est-à-dire logique et facile à suivre.</p>
<h4>La subordonnée relative</h4>
<p>La subordonnée relative commence par un <b>pronom relatif</b> (<i>qui, que, dont, où</i>) qui reprend un nom placé avant, l'<b>antécédent</b>. Elle a la fonction de <b>complément du nom</b>.</p>
<div class="box"><b>qui</b> : le pronom est sujet. <i>Le garçon <u>qui chante</u> est mon frère.</i><br><b>que</b> : le pronom est CD. <i>Le livre <u>que tu lis</u> est captivant.</i><br><b>dont</b> : remplace un complément introduit par <i>de</i>. <i>L'ami <u>dont je te parle</u> arrive.</i> (je te parle de l'ami)<br><b>où</b> : indique un lieu ou un temps. <i>La ville <u>où je suis né</u> est petite.</i></div>
<p>Ainsi, <i>J'ai un chien. Ce chien est très gentil.</i> devient <i>J'ai un chien <u>qui est très gentil</u>.</i></p>
<h4>Les marqueurs de relation</h4>
<table><tr><th>Sens</th><th>Exemples</th></tr>
<tr><td>Cause</td><td>parce que, car, puisque, comme</td></tr>
<tr><td>Conséquence</td><td>donc, alors, c'est pourquoi, ainsi</td></tr>
<tr><td>Opposition</td><td>mais, cependant, pourtant, toutefois</td></tr>
<tr><td>Addition</td><td>et, de plus, aussi, en outre</td></tr>
<tr><td>Temps / ordre</td><td>d'abord, ensuite, puis, enfin</td></tr>
<tr><td>Explication</td><td>en effet, c'est-à-dire</td></tr></table>
<h4>Les règles de la cohérence textuelle</h4>
<p>Un texte cohérent respecte quatre règles : la <b>pertinence</b> (les idées sont liées au sujet), la <b>reprise de l'information</b> (on reprend les éléments avec des pronoms, des synonymes, des termes génériques : <i>le loup → il → l'animal affamé</i>), la <b>progression</b> (chaque phrase apporte du nouveau) et la <b>non-contradiction</b> (aucune idée n'en contredit une autre).</p>
<h4>Attention aux pièges</h4>
<ul><li>Ne confonds pas le pronom relatif <i>que</i> (<i>le gâteau <u>que</u> tu as fait</i>, il a un antécédent) avec le subordonnant <i>que</i> (<i>Je pense <u>qu'</u>il viendra</i>, sans antécédent).</li>
<li>À l'oral, on entend « la fille que je te parle ». À l'écrit : <i>la fille <u>dont</u> je te parle</i>.</li>
<li>Un marqueur mal choisi change le sens : <i>Il pleuvait, <u>donc</u> nous sommes restés</i> (conséquence) et non <i>mais</i>.</li></ul>
<ul class="vocab"><li><b>antécédent</b> — nom repris par le pronom relatif</li><li><b>pronom relatif</b> — qui, que, dont, où…</li><li><b>marqueur de relation</b> — mot qui établit un lien logique</li><li><b>cohérence</b> — qualité d'un texte logique et bien enchaîné</li><li><b>reprise de l'information</b> — façon de reparler d'un élément déjà mentionné</li></ul>`,
  qs: [
    {k:'mc', q:"Quel est le pronom relatif dans « Le chat qui dort est à moi »?", o:["Le","qui","dort","à"], a:1, h:"Il reprend le nom chat.", x:"<i>Qui</i> est le pronom relatif : il reprend l'antécédent <i>chat</i> et il est sujet de <i>dort</i>."},
    {k:'mc', q:"Complète : « La ville ___ je suis né est petite. »", o:["qui","que","dont","où"], a:3, h:"On parle d'un lieu.", x:"Le pronom relatif <i>où</i> indique un lieu : <i>je suis né dans cette ville</i>."},
    {k:'mc', q:"Complète : « Le livre ___ tu lis est captivant. »", o:["qui","que","dont","où"], a:1, h:"Tu lis quoi? Le pronom sera CD.", x:"<i>Tu lis le livre</i> : le pronom remplace un CD, on emploie <i>que</i>."},
    {k:'mc', q:"Complète : « L'ami ___ je te parle arrive demain. »", o:["qui","que","dont","où"], a:2, h:"On parle DE quelqu'un.", x:"<i>Je te parle de l'ami</i> : un complément introduit par <i>de</i> est remplacé par <i>dont</i>."},
    {k:'mc', q:"Complète : « Le garçon ___ chante est mon frère. »", o:["qui","que","dont","où"], a:0, h:"Le pronom sera sujet de chante.", x:"<i>Le garçon chante</i> : le pronom est sujet, on emploie <i>qui</i>."},
    {k:'tf', q:"La subordonnée relative a la fonction de complément du nom.", a:true, h:"Elle précise un nom.", x:"Vrai. Elle précise son antécédent, un nom, dans le GN : c'est un complément du nom."},
    {k:'mc', q:"Quel est l'antécédent dans « J'ai vu le film dont tout le monde parle »?", o:["tout le monde","le film","parle"], a:1, h:"Tout le monde parle de quoi?", x:"<i>Dont</i> reprend <i>le film</i> : c'est l'antécédent (tout le monde parle du film)."},
    {k:'text', q:"Combine les deux phrases avec « qui » : « J'ai un chien. Ce chien est très gentil. »", a:["J'ai un chien qui est très gentil.","J'ai un chien qui est très gentil","J’ai un chien qui est très gentil.","J’ai un chien qui est très gentil"], h:"Le pronom qui remplace « ce chien ».", x:"<i>J'ai un chien qui est très gentil.</i> Le pronom <i>qui</i> reprend <i>chien</i> et évite la répétition."},
    {k:'mc', q:"Quel marqueur de relation exprime la <b>cause</b>?", o:["donc","parce que","mais","ensuite"], a:1, h:"Il répond à « pourquoi? ».", x:"<i>Parce que</i> introduit une cause : <i>Je reste, parce qu'il pleut.</i>"},
    {k:'mc', q:"Quel marqueur exprime la <b>conséquence</b>?", o:["car","pourtant","puis","donc"], a:3, h:"Ce qui arrive à cause de…", x:"<i>Donc</i> introduit une conséquence : <i>Il pleut, donc je reste.</i>"},
    {k:'mc', q:"Quel marqueur exprime l'<b>opposition</b>?", o:["de plus","cependant","ainsi","d'abord"], a:1, h:"Il montre un contraste.", x:"<i>Cependant</i> marque une opposition, comme <i>mais</i> ou <i>pourtant</i>."},
    {k:'mc', q:"Complète : « Il pleuvait à verse; ___, nous sommes restés à l'intérieur. »", o:["cependant","parce que","c'est pourquoi"], a:2, h:"Rester à l'intérieur est la conséquence de la pluie.", x:"<i>C'est pourquoi</i> introduit la conséquence de la pluie."},
    {k:'mc', q:"Complète : « Elle est épuisée ___ elle a couru longtemps. »", o:["donc","car","mais"], a:1, h:"Courir longtemps est la cause.", x:"<i>Car</i> introduit la cause de la fatigue : elle a couru longtemps."},
    {k:'tf', q:"Reprendre une information par un pronom ou un synonyme aide à éviter les répétitions.", a:true, h:"Le loup… il… l'animal…", x:"Vrai. La reprise de l'information varie les mots tout en gardant le lien avec ce dont on parle."},
    {k:'mc', q:"Dans « Le loup s'approcha. L'animal affamé grognait. », « L'animal affamé » est une reprise par…", o:["un pronom","un terme générique (ou synonyme)","une répétition exacte"], a:1, h:"Animal est plus général que loup.", x:"<i>L'animal</i> est un terme générique qui reprend <i>le loup</i>, sans répétition."},
    {k:'mc', q:"Dans un récit, l'héroïne a 10 ans au début et 40 ans le lendemain, sans explication. Quelle règle de cohérence n'est pas respectée?", o:["La pertinence","La non-contradiction","La ponctuation"], a:1, h:"Deux informations se contredisent.", x:"Ces deux informations se contredisent : la règle de non-contradiction n'est pas respectée."},
    {k:'mc', q:"Quels organisateurs textuels marquent bien l'ordre des étapes?", o:["car, puisque, comme","donc, alors, ainsi","d'abord, ensuite, enfin"], a:2, h:"Pense à une recette.", x:"<i>D'abord, ensuite, enfin</i> marquent la succession des étapes ou des événements."},
    {k:'text', q:"Écris le pronom relatif qui convient : « C'est la maison ___ j'habite. »", a:["où"], h:"On parle d'un lieu.", x:"J'habite dans cette maison : lieu → <i>où</i>."},
    {k:'mc', q:"Quelle phrase contient une <b>subordonnée relative</b>?", o:["Je pense qu'il viendra.","Le gâteau que tu as fait est délicieux.","Quand il pleut, je lis."], a:1, h:"Cherche un pronom qui reprend un nom (antécédent).", x:"Dans <i>Le gâteau que tu as fait</i>, <i>que</i> reprend <i>gâteau</i> : c'est une relative. Dans <i>Je pense qu'il viendra</i>, <i>que</i> n'a pas d'antécédent."},
    {k:'mc', q:"Le marqueur « en effet » sert surtout à…", o:["exprimer une opposition","expliquer ou justifier","marquer le temps"], a:1, h:"« Il était content. En effet, il avait gagné. »", x:"<i>En effet</i> introduit une explication ou une justification de ce qui précède."}
  ]
},
{
  id: 'fr1-6', subj: 'fr', grade: 's1', term: 3, lang: 'fr',
  name: "Les types de textes, les figures de style et la lecture",
  lesson: `<p>Chaque texte a une <b>intention</b> : raconter, décrire, justifier, expliquer… Reconnaître le type de texte t'aide à mieux le comprendre et à mieux écrire. Les auteurs utilisent aussi des <b>figures de style</b> pour rendre leurs textes plus vivants.</p>
<h4>Le texte narratif et le schéma narratif</h4>
<p>Le texte narratif raconte une histoire. Il suit souvent le <b>schéma narratif</b> en cinq étapes :</p>
<ol><li><b>Situation initiale</b> : présente les personnages, le lieu, le temps; tout est stable.</li>
<li><b>Élément déclencheur</b> : un événement vient bouleverser la situation (souvent introduit par <i>un jour, soudain</i>).</li>
<li><b>Déroulement</b> : les <b>péripéties</b>, ou actions du personnage pour régler le problème.</li>
<li><b>Dénouement</b> : le problème se règle (bien ou mal).</li>
<li><b>Situation finale</b> : un nouvel équilibre s'installe.</li></ol>
<h4>Le texte descriptif et le texte justificatif</h4>
<p>Le <b>texte descriptif</b> présente un <b>sujet</b> (un animal, un lieu, un objet) divisé en <b>aspects</b> (habitat, alimentation…) et en <b>sous-aspects</b>. Le <b>texte justificatif</b> présente une <b>opinion</b> ou une appréciation (<i>J'ai adoré ce roman</i>) et la soutient avec des <b>justifications</b> (raisons, exemples).</p>
<h4>Les figures de style</h4>
<div class="box"><b>Comparaison</b> : rapproche deux éléments avec un <b>outil de comparaison</b> (comme, tel, pareil à…). <i>Ses yeux brillent comme des étoiles.</i><br><b>Métaphore</b> : rapproche deux éléments <b>sans</b> outil de comparaison. <i>Ce garçon est une tornade.</i><br><b>Personnification</b> : donne des caractéristiques humaines à un objet, un animal ou une idée. <i>Le vent chantait dans les arbres.</i><br><b>Hyperbole</b> : exagération. <i>Je meurs de faim!</i><br><b>Énumération</b> : liste d'éléments qui crée un effet d'accumulation.</div>
<h4>Stratégies de lecture</h4>
<p>Pour comprendre un récit, repère le schéma narratif, les personnages et leurs <b>traits de caractère</b> (déduits de leurs actions), et ce que reprennent les pronoms. Certaines réponses sont écrites dans le texte; d'autres doivent être <b>inférées</b> à partir d'indices.</p>
<h4>Attention aux pièges</h4>
<ul><li>Une métaphore n'utilise <b>jamais</b> d'outil de comparaison; une comparaison en utilise toujours un.</li>
<li>L'élément déclencheur n'est pas le dénouement : l'un crée le problème, l'autre le règle.</li>
<li>Dans un texte justificatif, une opinion sans justification ne convainc personne.</li></ul>
<ul class="vocab"><li><b>schéma narratif</b> — structure en cinq étapes d'un récit</li><li><b>péripétie</b> — événement ou action du déroulement</li><li><b>aspect</b> — partie du sujet décrit</li><li><b>inférence</b> — déduction faite à partir d'indices</li><li><b>figure de style</b> — procédé d'écriture qui crée un effet</li></ul>`,
  qs: [
    {k:'mc', q:"Dans le schéma narratif, quelle étape suit la situation initiale?", o:["Le dénouement","La situation finale","L'élément déclencheur","Le déroulement"], a:2, h:"Quelque chose vient bouleverser l'équilibre.", x:"Après la situation initiale vient l'élément déclencheur, qui crée le problème."},
    {k:'mc', q:"À quelle étape du schéma narratif appartient la phrase « Soudain, un dragon apparut au-dessus du village »?", o:["Situation initiale","Élément déclencheur","Dénouement","Situation finale"], a:1, h:"« Soudain » annonce un bouleversement.", x:"L'apparition soudaine du dragon bouleverse la vie du village : c'est l'élément déclencheur."},
    {k:'mc', q:"Qu'est-ce que le dénouement?", o:["La présentation des personnages","Le moment où le problème se règle","L'événement qui crée le problème"], a:1, h:"Il vient juste avant la situation finale.", x:"Le dénouement est le moment où le problème se résout, bien ou mal."},
    {k:'mc', q:"À quoi sert un texte <b>descriptif</b>?", o:["À raconter une histoire inventée","À donner son opinion et la justifier","À présenter un sujet selon différents aspects"], a:2, h:"Habitat, alimentation, apparence…", x:"Le texte descriptif présente un sujet en le divisant en aspects et sous-aspects."},
    {k:'mc', q:"À quoi sert un texte <b>justificatif</b>?", o:["À donner son opinion et l'appuyer par des raisons","À décrire un animal","À donner les étapes d'une recette"], a:0, h:"Pense à une critique de film.", x:"Le texte justificatif présente une opinion ou une appréciation et la soutient avec des justifications."},
    {k:'mc', q:"Quelle figure de style trouve-t-on dans « Ses yeux brillent comme des étoiles »?", o:["Comparaison","Métaphore","Personnification","Hyperbole"], a:0, h:"Repère le mot « comme ».", x:"Il y a un outil de comparaison (<i>comme</i>) : c'est une comparaison."},
    {k:'mc', q:"Quelle figure de style trouve-t-on dans « Ce garçon est une tornade »?", o:["Comparaison","Métaphore","Personnification","Hyperbole"], a:1, h:"Il n'y a pas de « comme ».", x:"On rapproche le garçon et une tornade sans outil de comparaison : c'est une métaphore."},
    {k:'mc', q:"Quelle figure de style trouve-t-on dans « Le vent chantait dans les arbres »?", o:["Comparaison","Métaphore","Personnification","Hyperbole"], a:2, h:"Le vent peut-il vraiment chanter?", x:"Le vent reçoit une action humaine (chanter) : c'est une personnification."},
    {k:'mc', q:"Quelle figure de style trouve-t-on dans « Je meurs de faim! »?", o:["Comparaison","Métaphore","Personnification","Hyperbole"], a:3, h:"Est-ce vraiment le cas?", x:"C'est une exagération : une hyperbole."},
    {k:'tf', q:"Une métaphore utilise toujours le mot « comme ».", a:false, h:"Compare avec la comparaison.", x:"Faux. La métaphore n'a pas d'outil de comparaison; c'est la comparaison qui en utilise un."},
    {k:'mc', q:"Lequel de ces mots est un <b>outil de comparaison</b>?", o:["donc","mais","comme","et"], a:2, h:"Rapide ___ l'éclair.", x:"<i>Comme</i> est un outil de comparaison : <i>rapide comme l'éclair</i>."},
    {k:'text', q:"Quelle étape du schéma narratif présente les personnages, le lieu et le temps, avant le problème?", a:["situation initiale","la situation initiale"], h:"C'est la toute première étape.", x:"La situation initiale présente le cadre de l'histoire avant que l'équilibre soit rompu."},
    {k:'mc', q:"Dans quelle étape se trouvent les <b>péripéties</b>?", o:["Le déroulement","La situation finale","La situation initiale"], a:0, h:"Les actions pour régler le problème.", x:"Les péripéties forment le déroulement : ce sont les actions et événements vécus par le personnage."},
    {k:'mc', q:"Dans un texte descriptif sur le loup, « son alimentation » est…", o:["une péripétie","un aspect","une justification"], a:1, h:"Une partie du sujet.", x:"L'alimentation est un aspect du sujet <i>le loup</i>."},
    {k:'mc', q:"Lis le texte.<br><i>« Chaque été, Mila passait ses vacances au chalet de sa grand-mère, au bord d'un lac. Un soir, alors que le soleil se couchait, elle aperçut une chaloupe vide qui dérivait vers le large. Sans hésiter, elle courut chercher son oncle. Tous deux montèrent dans le canot et ramèrent de toutes leurs forces. Ils rattrapèrent enfin la chaloupe et la ramenèrent au quai. Le lendemain, le voisin, très reconnaissant, invita Mila à faire une promenade sur le lac. »</i><br>Quel est l'élément déclencheur?", o:["Mila passe l'été au chalet.","Mila aperçoit une chaloupe vide qui dérive.","Le voisin invite Mila sur le lac."], a:1, h:"Quel événement crée le problème?", x:"La chaloupe qui dérive est l'événement qui bouleverse la situation : c'est l'élément déclencheur."},
    {k:'mc', q:"Dans le texte sur Mila, quel est le dénouement?", o:["Mila et son oncle rattrapent la chaloupe et la ramènent au quai.","Mila court chercher son oncle.","Mila passe ses vacances au chalet."], a:0, h:"Quand le problème est-il réglé?", x:"Le problème (la chaloupe perdue) se règle quand ils la ramènent au quai : c'est le dénouement."},
    {k:'mc', q:"D'après le texte, où se passe l'histoire?", o:["En ville","À l'école","Au bord d'un lac, au chalet de la grand-mère"], a:2, h:"Relis la première phrase.", x:"La première phrase situe l'histoire au chalet de la grand-mère, au bord d'un lac."},
    {k:'mc', q:"Quel trait de caractère peut-on <b>inférer</b> au sujet de Mila?", o:["Elle est débrouillarde et courageuse.","Elle est paresseuse.","Elle est peureuse."], a:0, h:"« Sans hésiter, elle courut… »", x:"Elle agit vite et sans hésiter pour régler le problème : on en déduit qu'elle est débrouillarde et courageuse."},
    {k:'mc', q:"Dans le texte, que signifie « reconnaissant »?", o:["Qui reconnaît un visage","Qui éprouve de la gratitude","Qui est fâché"], a:1, h:"Le voisin veut remercier Mila.", x:"Ici, <i>reconnaissant</i> veut dire « qui éprouve de la gratitude » : le voisin remercie Mila en l'invitant."},
    {k:'mc', q:"Dans le texte, que reprend le groupe « Tous deux »?", o:["Mila et sa grand-mère","Mila et son oncle","Le voisin et l'oncle"], a:1, h:"Qui monte dans le canot?", x:"<i>Tous deux</i> reprend Mila et son oncle, mentionnés juste avant."},
    {k:'text', q:"D'après les indices du texte, à qui appartenait probablement la chaloupe?", a:["au voisin","le voisin","voisin","à son voisin","son voisin"], h:"Qui est reconnaissant le lendemain?", x:"Le voisin est reconnaissant et remercie Mila : on infère que la chaloupe lui appartenait."}
  ]
}
);
