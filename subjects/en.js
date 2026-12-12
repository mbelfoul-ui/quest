// English (ESL) — Grade 5 (g5) and Secondary 1 (s1). Entirely in English (lang: 'en').
(window.MQ_BANK = window.MQ_BANK || []).push(
{
  id: 'en5-1', subj: 'en', grade: 'g5', term: 1, lang: 'en',
  name: "Nouns: one or many? (School words)",
  lesson: `<p>A <b>noun</b> is a word for a person, an animal, a place or a thing: <i>teacher, dog, school, pencil</i>. When there is <b>one</b>, the noun is <b>singular</b>. When there are <b>two or more</b>, the noun is <b>plural</b>. In English, most plurals end in <b>-s</b>, and you must say the -s out loud!</p>
<h4>1. The regular rules</h4>
<div class="box"><b>How to make the plural</b><br>
• Most nouns: add <b>-s</b> → book → book<b>s</b>, ruler → ruler<b>s</b><br>
• Nouns ending in <b>-s, -sh, -ch, -x, -z</b>: add <b>-es</b> → bus → bus<b>es</b>, dish → dish<b>es</b>, lunch → lunch<b>es</b>, box → box<b>es</b><br>
• Consonant + <b>y</b>: change y to <b>-ies</b> → baby → bab<b>ies</b>, city → cit<b>ies</b><br>
• Vowel + <b>y</b>: just add <b>-s</b> → toy → toy<b>s</b>, day → day<b>s</b><br>
• Many nouns in <b>-f / -fe</b>: change to <b>-ves</b> → leaf → lea<b>ves</b>, knife → kni<b>ves</b>, wolf → wol<b>ves</b> (but: roof → roofs)<br>
• Some nouns in <b>-o</b>: add <b>-es</b> → tomato → tomato<b>es</b>, potato → potato<b>es</b>, hero → hero<b>es</b> (but: photo → photos, piano → pianos)</div>
<h4>2. Irregular plurals</h4>
<p>Some nouns do not follow the rules. You have to learn them by heart:</p>
<table><tr><th>One</th><th>Many</th></tr>
<tr><td>child</td><td>children</td></tr>
<tr><td>man / woman</td><td>men / women</td></tr>
<tr><td>person</td><td>people</td></tr>
<tr><td>tooth / foot</td><td>teeth / feet</td></tr>
<tr><td>mouse</td><td>mice</td></tr>
<tr><td>sheep / fish / deer</td><td>sheep / fish / deer (no change!)</td></tr></table>
<h4>3. A or an?</h4>
<p>Use <b>a</b> before a consonant <i>sound</i> and <b>an</b> before a vowel <i>sound</i>: <i>a ruler, a binder, an eraser, an apple</i>. Listen to the sound, not the letter: <i>an hour</i> (the h is silent), but <i>a uniform</i> (it starts with a "you" sound).</p>
<h4>Example in class</h4>
<p><i>In my backpack, I have <b>a</b> binder, two pencil <b>cases</b>, three <b>erasers</b> and <b>an</b> apple. There are twenty-four <b>children</b> and one teacher in my class. Some <b>people</b> are absent today.</i></p>
<h4>Watch out</h4>
<ul>
<li><b>People</b> is already plural: <i>The people <b>are</b> nice</i> (not "peoples is").</li>
<li>In English, <b>adjectives never take -s</b>: <i>two big dogs</i>, not "two bigs dogs".</li>
<li><b>French speakers watch out:</b> in French, the final -s is often silent. In English, you <b>pronounce</b> it: <i>book<b>s</b>, pencil<b>s</b></i>. Also, a Québec <i>cartable</i> is a <b>binder</b> in English, and a <i>gomme à effacer / efface</i> is an <b>eraser</b>.</li>
</ul>
<ul class="vocab">
<li><b>binder</b> — a cartable with rings</li>
<li><b>pencil case</b> — un coffre à crayons / un étui</li>
<li><b>eraser</b> — une efface</li>
<li><b>ruler</b> — une règle</li>
<li><b>glue stick</b> — un bâton de colle</li>
<li><b>backpack</b> — un sac à dos</li>
<li><b>sharpener</b> — un taille-crayon</li>
</ul>`,
  qs: [
    {k:'mc', q:"What is the plural of <b>box</b>?", o:["boxs","boxies","box","boxes"], a:3, h:"Look at the last letter: x.", x:"Nouns ending in -x take -es: box → boxes."},
    {k:'text', q:"Write the plural of <b>child</b>.", a:["children"], h:"It is irregular. Think of a 'children's book'.", x:"Child is irregular: one child, two children."},
    {k:'text', q:"Write the plural of <b>baby</b>.", a:["babies"], h:"Is the letter before the y a vowel or a consonant?", x:"Consonant + y → change y to -ies: baby → babies."},
    {k:'mc', q:"What is the plural of <b>toy</b>?", o:["toies","toys","toyes"], a:1, h:"Look at the letter just before the y.", x:"Vowel + y: just add -s. Toy → toys (like day → days)."},
    {k:'text', q:"Write the plural of <b>knife</b>.", a:["knives"], h:"Many nouns ending in -fe change to -ves.", x:"Knife → knives: the -fe changes to -ves."},
    {k:'mc', q:"I saw three little ___ in the garage!", o:["mouses","mice","mices","mouse"], a:1, h:"It is an irregular plural.", x:"Mouse is irregular: one mouse, two mice."},
    {k:'tf', q:"The plural of <b>sheep</b> is <b>sheep</b>.", a:true, h:"Some animal names don't change.", x:"Sheep, fish and deer stay the same in the plural: one sheep, ten sheep."},
    {k:'mc', q:"There are two ___ at the front of the classroom.", o:["women","womans","womens","woman"], a:0, h:"Woman is irregular, like man → men.", x:"Woman → women, just like man → men."},
    {k:'text', q:"Write the plural of <b>tooth</b>.", a:["teeth"], h:"Brush your ___ every night!", x:"Tooth is irregular: one tooth, many teeth (like foot → feet)."},
    {k:'mc', q:"I need ___ eraser.", o:["a","an"], a:1, h:"Does 'eraser' start with a vowel sound?", x:"Eraser starts with a vowel sound, so we use 'an': an eraser."},
    {k:'mc', q:"Recess lasts about half ___ hour.", o:["an","a"], a:0, h:"Say the word out loud. Do you hear the h?", x:"The h in 'hour' is silent, so the word starts with a vowel sound: an hour."},
    {k:'tf', q:"This sentence is correct: <i>The people is very nice.</i>", a:false, h:"Is 'people' singular or plural?", x:"'People' is plural, so we say 'The people <b>are</b> very nice.'"},
    {k:'mc', q:"Which plural is spelled <b>wrong</b>?", o:["photos","tomatos","pianos","potatoes"], a:1, h:"Two -o nouns you eat take -es.", x:"Tomato and potato take -es: tomatoes, potatoes. Photo and piano just take -s."},
    {k:'text', q:"Write the plural of <b>leaf</b>.", a:["leaves"], h:"In the fall, the ___ change colour.", x:"Leaf → leaves: the -f changes to -ves."},
    {k:'mc', q:"In a Québec school, your <i>cartable</i> with rings is called a ___ in English.", o:["binder","cartable","pencil case","schoolbag"], a:0, h:"You put sheets with holes in it.", x:"A Québec 'cartable' (with rings) is a binder in English."},
    {k:'tf', q:"In English, adjectives take an -s in the plural: <i>two bigs dogs</i>.", a:false, h:"Think: 'three red apples'.", x:"English adjectives never change: two big dogs, three red apples."},
    {k:'text', q:"Write the plural of <b>city</b>.", a:["cities"], h:"Consonant + y...", x:"City ends in consonant + y, so y → -ies: cities."},
    {k:'mc', q:"Which sentence is correct?", o:["My foots are cold.","My feets are cold.","My feet is cold.","My feet are cold."], a:3, h:"Foot has an irregular plural, and plural nouns take 'are'.", x:"Foot → feet (irregular), and a plural subject takes 'are': My feet are cold."},
    {k:'text', q:"Write the plural of <b>lunch</b>.", a:["lunches"], h:"It ends in -ch.", x:"Nouns ending in -ch take -es: lunch → lunches."},
    {k:'mc', q:"What do you use to make your pencil sharp again?", o:["a ruler","a glue stick","a sharpener","an eraser"], a:2, h:"Sharp = pointu.", x:"A sharpener (taille-crayon) makes your pencil sharp."}
  ]
},
{
  id: 'en5-2', subj: 'en', grade: 'g5', term: 1, lang: 'en',
  name: "Pronouns, to be and to have (My family)",
  lesson: `<p>Pronouns are little words that <b>replace nouns</b>, so we don't repeat the same name again and again. Two very important verbs go with them: <b>to be</b> (être) and <b>to have</b> (avoir). Let's meet them with a family!</p>
<h4>1. Pronouns</h4>
<table><tr><th>Subject (does the action)</th><th>Object (after the verb)</th><th>Possessive (before a noun)</th></tr>
<tr><td>I</td><td>me</td><td>my</td></tr>
<tr><td>you</td><td>you</td><td>your</td></tr>
<tr><td>he / she / it</td><td>him / her / it</td><td>his / her / its</td></tr>
<tr><td>we</td><td>us</td><td>our</td></tr>
<tr><td>they</td><td>them</td><td>their</td></tr></table>
<p><i><b>She</b> loves <b>him</b>. <b>They</b> visit <b>us</b>. This is <b>our</b> dog.</i> Use <b>it</b> for an animal or a thing, and <b>they</b> for many people <i>or</i> many things.</p>
<h4>2. The verbs to be and to have</h4>
<div class="box"><b>to be</b> — I <b>am</b> (I'm) • you <b>are</b> (you're) • he/she/it <b>is</b> (he's, she's, it's) • we <b>are</b> (we're) • they <b>are</b> (they're)<br>
Negative: I am <b>not</b> • he <b>isn't</b> • they <b>aren't</b><br>
Question: <b>Are</b> you tired? <b>Is</b> she your aunt?<br><br>
<b>to have</b> — I/you/we/they <b>have</b> • he/she/it <b>has</b><br>
Negative: I <b>don't have</b> • she <b>doesn't have</b><br>
Question: <b>Do</b> you have a pet? <b>Does</b> he have a sister?</div>
<h4>Example: my family</h4>
<p><i>Hi! I'm Zoé. I <b>am</b> eleven years old. I <b>have</b> a brother. <b>His</b> name is Max. He <b>is</b> eight. My mother <b>has</b> two sisters, so I <b>have</b> two aunts. <b>Their</b> children are my cousins. We <b>are</b> a big family!</i></p>
<h4>Watch out — French speakers!</h4>
<ul>
<li><b>Age uses "be":</b> <i>J'ai 11 ans</i> = <b>I am 11</b> (years old), never "I have 11 years".</li>
<li><b>Feelings use "be":</b> <i>J'ai faim / froid / peur</i> = <b>I am hungry / cold / scared</b>.</li>
<li><b>His or her?</b> In French, <i>son/sa</i> agree with the object. In English, look at the <b>owner</b>: a boy's mother = <b>his</b> mother; a girl's father = <b>her</b> father.</li>
<li><b>Its</b> (no apostrophe) = possessive: <i>The dog wags its tail.</i> <b>It's</b> = it is.</li>
<li>With <b>he/she/it</b>, "have" becomes <b>has</b>: <i>She has a cat</i> (not "she have").</li>
</ul>
<ul class="vocab">
<li><b>parents</b> — mother and father (not all relatives!)</li>
<li><b>relatives</b> — all the people in your family</li>
<li><b>aunt / uncle</b> — tante / oncle</li>
<li><b>cousin</b> — the child of your aunt or uncle</li>
<li><b>grandparents</b> — grands-parents</li>
<li><b>stepmother / stepfather</b> — belle-mère / beau-père (married to your parent)</li>
<li><b>only child</b> — a child with no brothers or sisters</li>
</ul>`,
  qs: [
    {k:'mc', q:"___ is my sister. Her name is Léa.", o:["He","She","It","They"], a:1, h:"Léa is a girl.", x:"We use 'she' for one girl or woman."},
    {k:'mc', q:"My brother and I ___ ten years old.", o:["am","is","are"], a:2, h:"'My brother and I' = we.", x:"'My brother and I' means 'we', and we use 'are' with we."},
    {k:'text', q:"Complete with the verb <b>to be</b>: I ___ hungry.", a:["am"], h:"I ___ = je suis.", x:"With 'I', the verb to be is 'am': I am hungry."},
    {k:'mc', q:"How do you say <i>J'ai 11 ans</i> in English?", o:["I have 11 years.","I have 11 years old.","I am 11 year.","I am 11 years old."], a:3, h:"In English, age uses the verb 'to be'.", x:"In English we say 'I am 11' or 'I am 11 years old', with the verb to be."},
    {k:'text', q:"Complete with <b>to have</b>: She ___ two cousins.", a:["has"], h:"he / she / it...", x:"With he, she or it, 'have' becomes 'has'."},
    {k:'mc', q:"Marc loves ___ mother.", o:["her","its","his","their"], a:2, h:"Who is the owner? Marc is a boy.", x:"The owner (Marc) is a boy, so we say 'his mother'. In English, the owner decides, not the object."},
    {k:'mc', q:"Julie is at the park with ___ dad.", o:["his","her","its","our"], a:1, h:"Who is the owner? Julie is a girl.", x:"The owner (Julie) is a girl, so we say 'her dad'."},
    {k:'tf', q:"We can use <b>they</b> for things, not only for people.", a:true, h:"Think: 'Where are my shoes? ___ are under the bed.'", x:"'They' replaces any plural noun: people, animals or things."},
    {k:'mc', q:"I like Sam. I play with ___ every day.", o:["him","he","his"], a:0, h:"After the verb or 'with', use an object pronoun.", x:"After a verb or a preposition, use the object pronoun: him."},
    {k:'text', q:"Write the contraction (short form) of <b>they are</b>.", a:["they're","they’re"], h:"Replace the 'a' with an apostrophe.", x:"They are → they're."},
    {k:'mc', q:"___ you have a pet?", o:["Are","Does","Has","Do"], a:3, h:"To ask a question with 'have' and 'you'...", x:"Questions with 'have' use do/does. With 'you', it's 'Do': Do you have a pet?"},
    {k:'mc', q:"My dad ___ have a car. He takes the bus.", o:["don't","isn't","doesn't","haven't"], a:2, h:"He / she / it in the negative...", x:"With he, she or it, the negative of 'have' is 'doesn't have'."},
    {k:'text', q:"The sister of my mother is my ___.", a:["aunt"], h:"Ma tante.", x:"Your mother's (or father's) sister is your aunt."},
    {k:'mc', q:"The son of my uncle is my ___.", o:["nephew","cousin","brother","grandson"], a:1, h:"You may play with him at family parties.", x:"The child of your aunt or uncle is your cousin."},
    {k:'mc', q:"We ___ not at school today. It is Saturday!", o:["am","are","is"], a:1, h:"we...", x:"With 'we', to be is 'are': We are not at school."},
    {k:'tf', q:"<i>I have cold</i> is the correct way to say <i>J'ai froid</i>.", a:false, h:"Feelings and sensations use 'to be' in English.", x:"We say 'I am cold'. Same for hungry, thirsty and scared."},
    {k:'text', q:"Write the contraction (short form) of <b>is not</b>.", a:["isn't","isn’t"], h:"Take out the 'o' and add an apostrophe.", x:"Is not → isn't."},
    {k:'mc', q:"Our cat is hungry. Please give ___ some food.", o:["its","it's","it"], a:2, h:"After the verb 'give', we need an object pronoun for an animal.", x:"The object pronoun for an animal or thing is 'it'."},
    {k:'mc', q:"This is our house. ___ roof is red.", o:["Its","It's","His"], a:0, h:"Possessive for a thing, without an apostrophe.", x:"'Its' (no apostrophe) shows possession: its roof. 'It's' means 'it is'."},
    {k:'mc', q:"Are you ready? — Yes, ___", o:["I'm.","I am.","I are.","I is."], a:1, h:"Short answers don't use the contraction at the end.", x:"In a short 'yes' answer, we don't contract: 'Yes, I am.' (not 'Yes, I'm.')."}
  ]
},
{
  id: 'en5-3', subj: 'en', grade: 'g5', term: 2, lang: 'en',
  name: "Simple present or present continuous? (Hobbies)",
  lesson: `<p>In French, <i>je joue</i> can mean "I play" <b>or</b> "I am playing". In English, there are <b>two different presents</b>, and you must choose the right one!</p>
<h4>1. The simple present: habits and facts</h4>
<p>Use it for things you do <b>often</b>, <b>every day</b> or <b>always</b>, and for facts: <i>I <b>play</b> hockey every Saturday. Cats <b>like</b> milk.</i></p>
<p>With <b>he / she / it</b>, add <b>-s</b>: <i>she plays</i>. Add <b>-es</b> after -s, -sh, -ch, -x, -o: <i>watches, goes, does</i>. Consonant + y → <b>-ies</b>: <i>study → studies</i>. And <i>have → has</i>.</p>
<p>Negative: <b>don't / doesn't</b> + verb: <i>He <b>doesn't</b> like soccer.</i> Question: <b>Do / Does</b> + subject + verb: <i>Does she swim?</i> (no -s on the verb after does!)</p>
<h4>2. The present continuous: right now</h4>
<p>Use it for actions happening <b>at this moment</b>: <i>Look! Emma <b>is skating</b>. I <b>am reading</b> right now.</i></p>
<p>Form: <b>am / is / are + verb-ing</b>. Spelling: <i>make → making</i> (drop the e), <i>swim → swimming, run → running</i> (double the last letter after a short vowel), <i>play → playing</i>.</p>
<div class="box"><b>How to choose</b><br>
<b>Simple present</b> — always, usually, often, sometimes, never, every day, on Mondays → <i>I <b>draw</b> every day.</i><br>
<b>Present continuous</b> — now, right now, at the moment, Look!, Listen! → <i>I <b>am drawing</b> right now.</i><br>
Verbs like <b>like, love, hate, want, know, understand</b> are almost never in -ing: <i>I <b>know</b> the answer.</i></div>
<h4>Example</h4>
<p><i>My brother Noah <b>loves</b> video games. He usually <b>plays</b> after school. But today, he <b>is not playing</b>: he <b>is doing</b> his homework. My sister <b>takes</b> dance lessons on Tuesdays. Listen! She <b>is practising</b> in her room right now.</i></p>
<h4>Watch out</h4>
<ul>
<li>Don't forget the <b>-s</b> with he/she/it: <i>She play<b>s</b></i>.</li>
<li>Don't forget <b>am/is/are</b> in the continuous: <i>I <b>am</b> eating</i>, not "I eating".</li>
<li><b>French speakers watch out:</b> "I am agree" and "I am knowing" are wrong. Say <i>I agree</i> and <i>I know</i>.</li>
<li>After <b>does / doesn't</b>, the verb has no -s: <i>Does he <b>play</b>?</i></li>
</ul>
<ul class="vocab">
<li><b>skating</b> — le patin</li>
<li><b>skiing / snowboarding</b> — le ski / la planche à neige</li>
<li><b>drawing</b> — le dessin</li>
<li><b>swimming</b> — la natation</li>
<li><b>board games</b> — les jeux de société</li>
<li><b>to practise</b> — s'exercer, pratiquer</li>
<li><b>hobby</b> — un passe-temps</li>
</ul>`,
  qs: [
    {k:'mc', q:"Every Saturday, my sister ___ hockey.", o:["is playing","play","plays"], a:2, h:"'Every Saturday' = a habit.", x:"A habit uses the simple present, and with 'she' we add -s: plays."},
    {k:'mc', q:"Look! The dog ___ in the snow.", o:["is running","runs","run"], a:0, h:"'Look!' means it is happening now.", x:"'Look!' shows an action happening now, so we use the present continuous: is running."},
    {k:'text', q:"Write the correct form: She ___ (watch) TV every evening.", a:["watches"], h:"Verbs ending in -ch take -es with she.", x:"Habit → simple present. Watch ends in -ch, so: she watches."},
    {k:'text', q:"Write the -ing form of <b>swim</b>.", a:["swimming"], h:"Short vowel + one consonant: double it.", x:"Swim → swimming: we double the m."},
    {k:'text', q:"Write the -ing form of <b>make</b>.", a:["making"], h:"What happens to the final e?", x:"Make → making: drop the silent e before -ing."},
    {k:'mc', q:"I ___ like broccoli.", o:["doesn't","don't","am not"], a:1, h:"Negative with I in the simple present.", x:"With I, you, we, they, the negative is 'don't' + verb."},
    {k:'mc', q:"___ your brother play the guitar?", o:["Do","Is","Does"], a:2, h:"Your brother = he.", x:"Questions with he/she/it in the simple present use 'Does'."},
    {k:'tf', q:"<i>I am knowing the answer.</i> is a correct sentence.", a:false, h:"Some verbs are almost never in -ing.", x:"'Know' is not used in the continuous. Say 'I know the answer.'"},
    {k:'mc', q:"Which expression goes with the <b>present continuous</b>?", o:["right now","every day","usually","never"], a:0, h:"Which one means 'at this moment'?", x:"'Right now' is about this moment, so it goes with am/is/are + -ing."},
    {k:'mc', q:"Shh! Be quiet! The baby ___.", o:["sleeps","is sleeping","sleep"], a:1, h:"Why do we need to be quiet now?", x:"The baby is asleep at this moment, so we use the present continuous."},
    {k:'text', q:"Write the correct form: He ___ (study) English on Mondays.", a:["studies"], h:"Consonant + y with he...", x:"Study ends in consonant + y, so with he: studies."},
    {k:'mc', q:"We usually ___ to school by bus.", o:["goes","are going","go"], a:2, h:"'Usually' = habit. Subject = we.", x:"A habit with 'we' uses the simple present with no -s: we go."},
    {k:'mc', q:"What ___ you doing? — I'm drawing a dragon.", o:["are","do","is"], a:0, h:"'Doing' needs am/is/are before it.", x:"Present continuous question: What are you doing?"},
    {k:'tf', q:"With he/she/it, verbs ending in -ch take -es: <i>she catches</i>.", a:true, h:"Think of 'watches'.", x:"Verbs ending in -s, -sh, -ch, -x or -o take -es: catches, washes, goes."},
    {k:'mc', q:"My mom ___ right now. She is on the phone.", o:["doesn't cook","isn't cooking","don't cook"], a:1, h:"'Right now'...", x:"'Right now' needs the present continuous: she isn't cooking."},
    {k:'mc', q:"How do you say <i>Je fais du ski chaque hiver</i>?", o:["I am skiing every winter.","I skiing every winter.","I skis every winter.","I ski every winter."], a:3, h:"'Every winter' = a habit.", x:"A habit uses the simple present: I ski every winter."},
    {k:'text', q:"Write the correct form: Léo ___ (go) to the arena every Friday.", a:["goes"], h:"Go + he → add -es.", x:"Verbs ending in -o take -es with he/she/it: goes."},
    {k:'mc', q:"I ___ a book right now. It's very funny!", o:["am reading","read","reads"], a:0, h:"Is it happening now?", x:"'Right now' → present continuous: I am reading."},
    {k:'mc', q:"Which sentence is correct?", o:["Does she plays tennis?","Does she play tennis?","Do she play tennis?","Is she play tennis?"], a:1, h:"After 'does', the verb has no -s.", x:"Does + subject + base verb: Does she play tennis?"},
    {k:'tf', q:"<i>I agree with you.</i> is correct, and <i>I am agree</i> is wrong.", a:true, h:"'Agree' is already a verb.", x:"'Agree' is a verb, so we don't add 'am': I agree."}
  ]
}
,
{
  id: 'en5-4', subj: 'en', grade: 'g5', term: 2, lang: 'en',
  name: "The simple past (What was the weather like?)",
  lesson: `<p>We use the <b>simple past</b> to talk about actions that are <b>finished</b>: yesterday, last week, two days ago, in 2020. It's the tense of stories!</p>
<h4>1. Regular verbs: add -ed</h4>
<p>Most verbs take <b>-ed</b>: <i>play → played, watch → watched, rain → rained</i>. The same form works for <b>all</b> subjects: <i>I played, she played, they played</i>.</p>
<ul>
<li>Verb ending in <b>e</b>: add <b>-d</b> → <i>dance → danced, like → liked</i></li>
<li>Consonant + <b>y</b>: <b>-ied</b> → <i>study → studied, cry → cried</i> (but <i>play → played</i>)</li>
<li>Short vowel + one consonant: double it → <i>stop → stopped, plan → planned</i></li>
</ul>
<h4>2. Irregular verbs: learn them by heart</h4>
<table><tr><th>Verb</th><th>Past</th><th>Verb</th><th>Past</th></tr>
<tr><td>be</td><td>was / were</td><td>go</td><td>went</td></tr>
<tr><td>have</td><td>had</td><td>see</td><td>saw</td></tr>
<tr><td>eat</td><td>ate</td><td>make</td><td>made</td></tr>
<tr><td>come</td><td>came</td><td>get</td><td>got</td></tr>
<tr><td>take</td><td>took</td><td>buy</td><td>bought</td></tr>
<tr><td>write</td><td>wrote</td><td>swim</td><td>swam</td></tr></table>
<p><b>Be</b> has two forms: <i>I / he / she / it <b>was</b></i> — <i>you / we / they <b>were</b></i>.</p>
<div class="box"><b>Simple past in 3 forms</b><br>
✔ Positive: <i>We <b>went</b> skating.</i><br>
✘ Negative: <b>didn't</b> + base verb → <i>We <b>didn't go</b> skating.</i><br>
? Question: <b>Did</b> + subject + base verb → <i><b>Did</b> you <b>go</b> skating?</i><br>
Time words: yesterday, last night, last week, ago, in 2023</div>
<h4>Example: a snow day</h4>
<p><i>Last Tuesday, it <b>snowed</b> all night. In the morning, it <b>was</b> freezing and windy. School <b>was</b> closed! My sister and I <b>made</b> a snowman and we <b>had</b> hot chocolate. We <b>didn't watch</b> TV. It <b>was</b> the best day ever.</i></p>
<h4>Talking about the weather</h4>
<p>Ask: <i>What's the weather like?</i> (now) — <i>What was the weather like?</i> (past). Answer: <i>It's sunny. It was cloudy. It rained. It snowed.</i></p>
<h4>Watch out</h4>
<ul>
<li>After <b>didn't</b> and <b>did</b>, use the base verb: <i>I didn't <b>go</b></i>, not "I didn't went".</li>
<li><b>French speakers watch out:</b> <i>le temps</i> (weather) is <b>the weather</b>, not "the time". <i>Quel temps fait-il?</i> = <i>What's the weather like?</i></li>
<li>In English, the weather always needs <b>it</b>: <i><b>It</b> is cold.</i> (not "Is cold").</li>
</ul>
<ul class="vocab">
<li><b>sunny / cloudy / rainy</b> — ensoleillé / nuageux / pluvieux</li>
<li><b>windy / foggy</b> — venteux / brumeux</li>
<li><b>freezing</b> — glacial, très froid</li>
<li><b>freezing rain</b> — de la pluie verglaçante</li>
<li><b>snowstorm</b> — une tempête de neige</li>
<li><b>thunderstorm</b> — un orage</li>
<li><b>ago</b> — il y a (time): two days ago</li>
</ul>`,
  qs: [
    {k:'text', q:"Write the simple past of <b>play</b>.", a:["played"], h:"Vowel + y: just add -ed.", x:"Play is regular, and the y follows a vowel: played."},
    {k:'text', q:"Write the simple past of <b>go</b>.", a:["went"], h:"It's irregular and looks nothing like 'go'.", x:"Go is irregular: go → went."},
    {k:'mc', q:"Yesterday, it ___ all day.", o:["rained","rains","is raining","rain"], a:0, h:"'Yesterday' = finished time.", x:"Yesterday is in the past, so we use the simple past: rained."},
    {k:'mc', q:"We ___ at the cottage last weekend.", o:["were","was","are"], a:0, h:"The past of 'be' with 'we'.", x:"With you, we and they, the past of 'be' is 'were'."},
    {k:'mc', q:"I ___ very tired last night.", o:["were","was","am"], a:1, h:"The past of 'be' with 'I'.", x:"With I, he, she and it, the past of 'be' is 'was'."},
    {k:'text', q:"Write the simple past of <b>study</b>.", a:["studied"], h:"Consonant + y...", x:"Consonant + y → -ied: studied."},
    {k:'text', q:"Write the simple past of <b>stop</b>.", a:["stopped"], h:"Short vowel + one consonant: double it.", x:"Stop → stopped: we double the p."},
    {k:'mc', q:"Which sentence is correct?", o:["I didn't went to school.","I didn't go to school.","I don't went to school.","I not go to school."], a:1, h:"After 'didn't', which form of the verb?", x:"Negative simple past: didn't + base verb → I didn't go."},
    {k:'mc', q:"___ you see the hockey game last night?", o:["Did","Do","Was","Were"], a:0, h:"A question in the past with a normal verb.", x:"Simple past questions use Did + subject + base verb: Did you see...?"},
    {k:'text', q:"Write the simple past of <b>eat</b>.", a:["ate"], h:"Irregular. It sounds like 'eight'.", x:"Eat is irregular: eat → ate."},
    {k:'text', q:"Write the simple past of <b>buy</b>.", a:["bought"], h:"Irregular. It ends in -ought.", x:"Buy is irregular: buy → bought."},
    {k:'mc', q:"How do you say <i>Quel temps fait-il?</i>", o:["What time is it?","How is the time?","What weather it is?","What's the weather like?"], a:3, h:"Le temps (météo) = the weather.", x:"'Le temps' (météo) is 'the weather'. 'What time is it?' asks for the hour."},
    {k:'mc', q:"There was ice everywhere on the roads because of the ___.", o:["sunny day","heat wave","freezing rain","fog"], a:2, h:"Le verglas.", x:"Freezing rain turns into ice when it touches the ground."},
    {k:'tf', q:"The sentence <i>Is cold today.</i> is correct English.", a:false, h:"Something is missing at the start.", x:"Weather sentences need 'it': It is cold today."},
    {k:'mc', q:"She ___ a letter to her grandmother two days ago.", o:["write","wrote","writed","writes"], a:1, h:"'Two days ago' + irregular verb.", x:"Write is irregular: write → wrote."},
    {k:'tf', q:"In the simple past, regular verbs take -ed with <b>all</b> subjects (I, he, they...).", a:true, h:"I played, she played, they played...", x:"The simple past has the same form for every subject (except 'be')."},
    {k:'mc', q:"Did Tom make a snowman? — Yes, he ___.", o:["did","made","does","was"], a:0, h:"Short answer: repeat the helper verb.", x:"Short answers repeat the helper: Yes, he did. / No, he didn't."},
    {k:'text', q:"Write the simple past of <b>dance</b>.", a:["danced"], h:"It already ends in e.", x:"Verbs ending in e just take -d: danced."},
    {k:'mc', q:"It was very ___ yesterday. My hat flew away!", o:["foggy","sunny","rainy","windy"], a:3, h:"What can make a hat fly?", x:"Wind can blow your hat away, so it was windy."},
    {k:'mc', q:"Where ___ you last summer?", o:["was","did","were","are"], a:2, h:"Past of 'be' with 'you'.", x:"With 'you', the past of 'be' is 'were': Where were you?"}
  ]
},
{
  id: 'en5-5', subj: 'en', grade: 'g5', term: 3, lang: 'en',
  name: "Adjectives, comparatives and prepositions (Food)",
  lesson: `<p><b>Adjectives</b> describe nouns: <i>a <b>red</b> apple, a <b>hot</b> soup, a <b>delicious</b> pizza</i>. <b>Prepositions</b> are small words that tell us <b>where</b> or <b>when</b>. Let's use them in the kitchen!</p>
<h4>1. Where do adjectives go?</h4>
<p>In English, the adjective goes <b>before</b> the noun, and it <b>never takes an -s</b>: <i>a <b>green</b> pepper, two <b>green</b> peppers</i>. After <i>be</i>, it can be alone: <i>This cake is <b>sweet</b>.</i></p>
<h4>2. Comparing two things</h4>
<div class="box"><b>Comparatives (+ than)</b><br>
• Short adjectives: <b>-er</b> → tall → tall<b>er</b>, cold → cold<b>er</b><br>
• Ending in e: <b>-r</b> → nice → nice<b>r</b>, large → large<b>r</b><br>
• Short vowel + consonant: double → big → bi<b>gg</b>er, hot → ho<b>tt</b>er<br>
• Ending in y: <b>-ier</b> → happy → happ<b>ier</b>, tasty → tast<b>ier</b><br>
• Long adjectives: <b>more</b> → more delicious, more expensive<br>
• Irregular: good → <b>better</b>, bad → <b>worse</b><br>
<i>A watermelon is <b>bigger than</b> an apple.</i></div>
<p>For the <b>most</b> of a group (the superlative), use <b>the -est</b> or <b>the most</b>: <i>the biggest, the most delicious, the best</i>.</p>
<h4>3. Prepositions of place and time</h4>
<p><b>Place:</b> <i>in</i> (dans), <i>on</i> (sur), <i>under</i> (sous), <i>next to</i> (à côté de), <i>between</i> (entre), <i>behind</i> (derrière), <i>in front of</i> (devant).<br>
<i>The milk is <b>in</b> the fridge. The bread is <b>on</b> the table, <b>next to</b> the butter.</i></p>
<p><b>Time:</b> <b>at</b> + clock time (<i>at 6 o'clock, at noon</i>) • <b>on</b> + day or date (<i>on Monday, on May 3</i>) • <b>in</b> + month, season, year (<i>in July, in winter, in 2025</i>).</p>
<h4>Example</h4>
<p><i>On Sunday, we have a big brunch at 10 o'clock. The pancakes are <b>hotter than</b> the toast. Maple syrup is <b>sweeter than</b> honey. The <b>best</b> part? The fruit salad <b>between</b> the eggs and the bacon!</i></p>
<h4>Watch out — French speakers!</h4>
<ul>
<li><i>une pomme rouge</i> = <b>a red apple</b> (not "an apple red").</li>
<li>Never say "more big" or "more good": say <b>bigger</b>, <b>better</b>.</li>
<li>After a comparative, use <b>than</b> (not "that"): <i>taller <b>than</b> me</i>.</li>
<li><i>Sur la photo</i> = <b>in</b> the picture (not "on the picture").</li>
</ul>
<ul class="vocab">
<li><b>tasty / delicious</b> — savoureux / délicieux</li>
<li><b>sour / sweet / salty / spicy</b> — acide / sucré / salé / épicé</li>
<li><b>fridge</b> — le frigo</li>
<li><b>cupboard</b> — l'armoire (de cuisine)</li>
<li><b>pepper</b> — poivre or poivron</li>
<li><b>grocery store</b> — l'épicerie</li>
</ul>`,
  qs: [
    {k:'mc', q:"Which is correct?", o:["an apple red","a red apple","a apple red","an red apple"], a:1, h:"In English, the adjective comes first.", x:"Adjectives go before the noun: a red apple."},
    {k:'text', q:"Write the comparative of <b>tall</b>.", a:["taller"], h:"Short adjective → add...", x:"Short adjectives take -er: taller."},
    {k:'text', q:"Write the comparative of <b>big</b>.", a:["bigger"], h:"Short vowel + one consonant: double it.", x:"Big → bigger: double the g, then add -er."},
    {k:'text', q:"Write the comparative of <b>happy</b>.", a:["happier"], h:"What happens to the y?", x:"Adjectives ending in y → -ier: happier."},
    {k:'mc', q:"This pizza is ___ than the one at school.", o:["better","more good","gooder","best"], a:0, h:"'Good' is irregular.", x:"Good → better → the best. 'More good' and 'gooder' are wrong."},
    {k:'mc', q:"A watermelon is heavier ___ a grape.", o:["that","then","as","than"], a:3, h:"After a comparative...", x:"Comparatives are followed by 'than': heavier than."},
    {k:'mc', q:"Which comparative is correct?", o:["deliciouser","most delicious","more delicious","more deliciouser"], a:2, h:"It's a long adjective.", x:"Long adjectives use 'more': more delicious."},
    {k:'text', q:"Write the comparative of <b>bad</b>.", a:["worse"], h:"Irregular. The opposite of 'better'.", x:"Bad is irregular: bad → worse → the worst."},
    {k:'mc', q:"The milk is ___ the fridge.", o:["on","in","at","between"], a:1, h:"Dans.", x:"'In' means inside something: in the fridge."},
    {k:'mc', q:"The cat is sleeping ___ the table, on the floor.", o:["under","on","in","at"], a:0, h:"It's on the floor, not on top of the table.", x:"'Under' means below something: under the table."},
    {k:'mc', q:"My birthday party is ___ Saturday.", o:["in","on","at"], a:1, h:"Before a day of the week...", x:"We use 'on' with days and dates: on Saturday."},
    {k:'mc', q:"We eat supper ___ 6 o'clock.", o:["on","in","at"], a:2, h:"Before a clock time...", x:"We use 'at' with clock times: at 6 o'clock."},
    {k:'mc', q:"We go apple picking ___ September.", o:["in","on","at"], a:0, h:"Before a month...", x:"We use 'in' with months, seasons and years: in September."},
    {k:'tf', q:"<i>two bigs pizzas</i> is correct because there are two pizzas.", a:false, h:"Do adjectives change in the plural?", x:"English adjectives never take -s: two big pizzas."},
    {k:'mc', q:"The bread is ___ the butter and the jam. (in the middle)", o:["between","next to","behind","under"], a:0, h:"In the middle of two things.", x:"'Between' means in the middle of two things."},
    {k:'mc', q:"A lemon tastes ___.", o:["sweet","salty","spicy","sour"], a:3, h:"It makes your face go 'ouch!'.", x:"Lemons are sour (acide)."},
    {k:'text', q:"Write the comparative of <b>hot</b>.", a:["hotter"], h:"Short vowel + t...", x:"Hot → hotter: double the t."},
    {k:'mc', q:"Mount Everest is ___ mountain in the world.", o:["the higher","higher","the highest","the most high"], a:2, h:"It's the number one of all mountains.", x:"To compare with a whole group, we use the superlative: the highest."},
    {k:'tf', q:"<i>Maple syrup is sweeter than lemon juice.</i> is a correct sentence.", a:true, h:"Check the comparative and the word after it.", x:"Sweet → sweeter, followed by 'than'. The sentence is correct."},
    {k:'mc', q:"I'm standing ___ you, so you can't see the board! (devant)", o:["behind","in front of","next to","under"], a:1, h:"Devant = ?", x:"'In front of' means devant. 'Behind' means derrière."}
  ]
},
{
  id: 'en5-6', subj: 'en', grade: 'g5', term: 3, lang: 'en',
  name: "Question words and reading for meaning",
  lesson: `<p>Good readers ask questions! In this unit, you will learn the <b>question words</b> and some tricks to <b>understand a short text</b>.</p>
<h4>1. Question words (WH- words)</h4>
<table><tr><th>Word</th><th>Asks about</th><th>Example</th></tr>
<tr><td><b>Who</b></td><td>a person</td><td>Who is your teacher?</td></tr>
<tr><td><b>What</b></td><td>a thing, an action</td><td>What do you eat for lunch?</td></tr>
<tr><td><b>Where</b></td><td>a place</td><td>Where do you live?</td></tr>
<tr><td><b>When</b></td><td>a time</td><td>When is your birthday?</td></tr>
<tr><td><b>Why</b></td><td>a reason (answer: because...)</td><td>Why are you sad?</td></tr>
<tr><td><b>How</b></td><td>the way, how something is</td><td>How do you go to school?</td></tr>
<tr><td><b>Which</b></td><td>a choice</td><td>Which colour do you want?</td></tr>
<tr><td><b>Whose</b></td><td>the owner</td><td>Whose bag is this?</td></tr></table>
<div class="box"><b>Useful combinations</b><br>
<b>How many</b> + things you can count: <i>How many cousins do you have?</i><br>
<b>How much</b> + things you can't count, or a price: <i>How much milk? How much is it?</i><br>
<b>How old</b> (age) • <b>How often</b> (frequency) • <b>What time</b> (the hour)<br>
Word order: <b>WH- word + do/does/did/is/are + subject + verb?</b> → <i>Where <b>does</b> she <b>live</b>?</i></div>
<h4>2. Reading strategies</h4>
<ol>
<li><b>Before reading:</b> look at the title and pictures. Predict: what is this text about?</li>
<li><b>While reading:</b> use words you know and <b>cognates</b> (words that look like French: <i>family, animal, famous</i>). Don't stop at every new word!</li>
<li><b>Find the answer:</b> look for the key word of the question in the text. A "when" question needs a time; a "where" question needs a place.</li>
</ol>
<h4>Example text</h4>
<p><i>Every winter, Maya's family goes to the Winterlude festival in Ottawa. They skate on the Rideau Canal. Maya loves it because she can eat a hot BeaverTail. Last year, it was very cold, so they stayed only two hours.</i></p>
<p>• <b>Who</b> goes to the festival? <i>Maya's family.</i> • <b>Where</b> do they skate? <i>On the Rideau Canal.</i> • <b>Why</b> does Maya love it? <i>Because she can eat a BeaverTail.</i> • <b>How long</b> did they stay last year? <i>Two hours.</i></p>
<h4>Watch out</h4>
<ul>
<li>Don't mix up <b>Who</b> (qui) and <b>Where</b> (où), or <b>Which</b> (quel/lequel) and <b>witch</b> (sorcière)!</li>
<li><b>French speakers watch out:</b> false friends! <i>library</i> = bibliothèque (not librairie), <i>sensible</i> = raisonnable (not sensible), <i>deception</i> = tromperie (not déception = disappointment).</li>
<li>Don't forget <b>do/does</b>: <i>Where <b>do</b> you live?</i> (not "Where you live?").</li>
</ul>
<ul class="vocab">
<li><b>title</b> — le titre</li>
<li><b>to predict</b> — prédire</li>
<li><b>key word</b> — mot-clé</li>
<li><b>cognate</b> — mot apparenté</li>
<li><b>false friend</b> — faux ami</li>
<li><b>main idea</b> — l'idée principale</li>
</ul>`,
  qs: [
    {k:'mc', q:"___ is your best friend? — Léa is.", o:["Who","What","Where","When"], a:0, h:"The answer is a person.", x:"'Who' asks about a person."},
    {k:'mc', q:"___ do you live? — In Gatineau.", o:["When","Who","Why","Where"], a:3, h:"The answer is a place.", x:"'Where' asks about a place."},
    {k:'mc', q:"___ is your birthday? — In March.", o:["Where","What","When","Whose"], a:2, h:"The answer is a time.", x:"'When' asks about a time or a date."},
    {k:'mc', q:"___ are you happy? — Because it's Friday!", o:["How","Why","What","Which"], a:1, h:"The answer starts with 'because'.", x:"'Why' asks for a reason, and we answer with 'because'."},
    {k:'mc', q:"___ brothers do you have? — Two.", o:["How many","How much","How old","How often"], a:0, h:"You can count brothers.", x:"'How many' is for things or people we can count."},
    {k:'mc', q:"___ backpack is this? — It's Sam's.", o:["Who","Who's","Which","Whose"], a:3, h:"The answer tells the owner.", x:"'Whose' asks who owns something."},
    {k:'mc', q:"___ is this T-shirt? — It's $15.", o:["How many","How old","How much","What"], a:2, h:"A price...", x:"'How much' asks about a price or an amount we can't count."},
    {k:'text', q:"Complete: How ___ are you? — I'm eleven.", a:["old"], h:"The question is about age.", x:"'How old are you?' asks for someone's age."},
    {k:'mc', q:"Which question is correct?", o:["Where you live?","Where do you live?","Where does you live?","Where you do live?"], a:1, h:"WH- word + do/does + subject + verb.", x:"Correct order: Where + do + you + live?"},
    {k:'tf', q:"A <i>library</i> is a place where you buy books.", a:false, h:"It's a false friend!", x:"A library is a bibliothèque (you borrow books). A bookstore is a librairie."},
    {k:'mc', q:"Read: <i>Every winter, Maya's family goes to Winterlude in Ottawa. They skate on the Rideau Canal.</i><br>Where do they skate?", o:["On the Rideau Canal","In Gatineau","At school","On a lake"], a:0, h:"Look for a place in the text.", x:"The text says: 'They skate on the Rideau Canal.'"},
    {k:'mc', q:"Read: <i>Maya loves Winterlude because she can eat a hot BeaverTail. Last year, it was very cold, so they stayed only two hours.</i><br>Why did they stay only two hours?", o:["Because Maya was tired.","Because the canal was closed.","Because they ate too much.","Because it was very cold."], a:3, h:"Look for the word 'so'.", x:"'It was very cold, so they stayed only two hours': the cold is the reason."},
    {k:'mc', q:"Read: <i>Ben gets up at 7:00. He eats cereal and toast. Then he walks to school with his dog, Rocky. After school, he plays soccer in the park.</i><br>How does Ben go to school?", o:["By bus","By car","He walks","By bike"], a:2, h:"Find the verb that tells how he goes.", x:"The text says 'he walks to school'."},
    {k:'text', q:"Read: <i>Ben gets up at 7:00. He eats cereal and toast. Then he walks to school with his dog, Rocky.</i><br>What is the name of Ben's dog?", a:["Rocky"], h:"Look for a name with a capital letter.", x:"The text says 'his dog, Rocky'."},
    {k:'tf', q:"Read: <i>After school, Ben plays soccer in the park.</i><br>Ben plays soccer before school.", a:false, h:"Look at the first two words.", x:"The text says 'after school', not before."},
    {k:'mc', q:"Read: <i>Olivia has a little garden behind her house. In spring, she plants tomatoes and carrots. In summer, she picks them and makes a salad for her grandparents.</i><br>What is the main idea of this text?", o:["Olivia's grandparents","Olivia's garden","Olivia's house","Olivia's favourite salad"], a:1, h:"What is the whole text about?", x:"Every sentence talks about Olivia's garden: that is the main idea."},
    {k:'mc', q:"Read: <i>In spring, Olivia plants tomatoes and carrots. In summer, she picks them.</i><br>When does she plant the vegetables?", o:["In spring","In summer","In fall","In winter"], a:0, h:"'When' → look for a time word.", x:"The text says 'In spring, she plants tomatoes and carrots.'"},
    {k:'mc', q:"Which word is a <b>cognate</b> (it looks like a French word with the same meaning)?", o:["library","sensible","deception","family"], a:3, h:"The other three are false friends!", x:"'Family' = famille (a true cognate). Library, sensible and deception are false friends."},
    {k:'mc', q:"___ do you go to the dentist? — Twice a year.", o:["How long","How many","How often","When"], a:2, h:"The answer tells the frequency.", x:"'How often' asks about frequency: once, twice a year, every day."},
    {k:'mc', q:"___ colour do you prefer, blue or green?", o:["Who","Which","Where","Whose"], a:1, h:"You must choose between two options.", x:"'Which' asks for a choice between options."}
  ]
}
,
{
  id: 'en1-1', subj: 'en', grade: 's1', term: 1, lang: 'en',
  name: "Present perfect or simple past? (Life experiences)",
  lesson: `<p>English has two tenses to talk about the past, and francophones often mix them up. The <b>simple past</b> is about a <b>finished time</b>. The <b>present perfect</b> connects the past to <b>now</b>.</p>
<h4>1. Forming the present perfect</h4>
<p><b>have / has + past participle</b>. Regular participles end in -ed (<i>played, visited</i>). Irregular ones must be learned:</p>
<table><tr><th>Base</th><th>Past</th><th>Participle</th></tr>
<tr><td>be</td><td>was/were</td><td>been</td></tr>
<tr><td>go</td><td>went</td><td>gone</td></tr>
<tr><td>see</td><td>saw</td><td>seen</td></tr>
<tr><td>eat</td><td>ate</td><td>eaten</td></tr>
<tr><td>do</td><td>did</td><td>done</td></tr>
<tr><td>write</td><td>wrote</td><td>written</td></tr>
<tr><td>take</td><td>took</td><td>taken</td></tr>
<tr><td>break</td><td>broke</td><td>broken</td></tr></table>
<p>Negative: <i>I <b>haven't</b> finished.</i> Question: <i><b>Have</b> you <b>ever</b> <b>been</b> to Vancouver?</i></p>
<h4>2. When do we use each tense?</h4>
<div class="box"><b>Present perfect</b> — time not finished or not mentioned:<br>
• life experiences: <i>I have <b>never</b> eaten sushi. Have you <b>ever</b> flown?</i><br>
• recent results: <i>I have <b>just</b> finished. She has <b>already</b> left. Have you done it <b>yet</b>?</i><br>
• from the past until now: <i>We have lived here <b>for</b> five years / <b>since</b> 2021.</i><br><br>
<b>Simple past</b> — a precise, finished time:<br>
<i><b>yesterday</b>, <b>last</b> week, two days <b>ago</b>, <b>in</b> 2019, <b>when</b> I was little</i><br>
→ <i>I <b>went</b> to Vancouver <b>last summer</b>.</i></div>
<h4>3. For or since?</h4>
<p><b>For</b> + a length of time (<i>for three days, for a long time</i>). <b>Since</b> + a starting point (<i>since Monday, since 2020, since I was six</i>).</p>
<h4>Example: a conversation</h4>
<p><i>— <b>Have</b> you <b>ever been</b> to a music festival?<br>— Yes, I <b>have</b>. I <b>went</b> to the Festival d'été in Québec City last July.<br>— Cool! <b>Did</b> you <b>like</b> it?<br>— I <b>loved</b> it! I <b>have wanted</b> to go back <b>since</b> then.</i></p>
<p>Notice: the first question is about experience (no time), then the details use the simple past (last July).</p>
<h4>Watch out — French speakers!</h4>
<ul>
<li><i>J'ai vu ce film hier</i> = <b>I saw</b> that movie yesterday (not "I have seen... yesterday"). A finished time word = simple past.</li>
<li><i>J'habite ici depuis 3 ans</i> = <b>I have lived</b> here <b>for</b> 3 years (not "I live here since 3 years").</li>
<li><b>Been vs gone:</b> <i>She has <b>gone</b> to Paris</i> (she's still there). <i>She has <b>been</b> to Paris</i> (she went and came back).</li>
</ul>
<ul class="vocab">
<li><b>ever</b> — déjà (in questions)</li>
<li><b>never</b> — jamais</li>
<li><b>already</b> — déjà (affirmative)</li>
<li><b>yet</b> — encore / déjà (questions, negatives)</li>
<li><b>just</b> — venir de: I have just eaten = je viens de manger</li>
<li><b>past participle</b> — participe passé</li>
</ul>`,
  qs: [
    {k:'text', q:"Write the past participle of <b>see</b>.", a:["seen"], h:"see – saw – ___", x:"See is irregular: see – saw – seen."},
    {k:'text', q:"Write the past participle of <b>write</b>.", a:["written"], h:"write – wrote – ___", x:"Write – wrote – written (double t)."},
    {k:'mc', q:"I ___ that movie yesterday.", o:["saw","have seen","have saw","seen"], a:0, h:"'Yesterday' is a finished time.", x:"A precise finished time (yesterday) needs the simple past: I saw."},
    {k:'mc', q:"___ you ever ___ to New York?", o:["Did / go","Have / went","Did / been","Have / been"], a:3, h:"'Ever' = at any time in your life.", x:"Life experiences without a time use the present perfect: Have you ever been...?"},
    {k:'mc', q:"We have lived in Gatineau ___ 2019.", o:["for","during","since","ago"], a:2, h:"2019 is a starting point.", x:"'Since' + a starting point (2019). 'For' + a length of time."},
    {k:'mc', q:"She has played the piano ___ six years.", o:["since","for","ago","during"], a:1, h:"Six years is a length of time.", x:"'For' + a length of time: for six years."},
    {k:'mc', q:"How do you say <i>J'habite ici depuis trois ans</i>?", o:["I have lived here for three years.","I live here since three years.","I am living here for three years.","I lived here since three years."], a:0, h:"From the past until now → present perfect + for.", x:"An action that started in the past and continues now: present perfect + for → I have lived here for three years."},
    {k:'text', q:"Complete with the present perfect: She ___ (finish) her homework already.", a:["has finished","'s finished","’s finished"], h:"has + past participle", x:"With she: has + finished. 'Already' is typical of the present perfect."},
    {k:'tf', q:"<i>I have visited my grandmother last Sunday.</i> is correct.", a:false, h:"Look for a finished time expression.", x:"'Last Sunday' is a finished time, so use the simple past: I visited my grandmother last Sunday."},
    {k:'mc', q:"Have you finished your project ___?", o:["already","ever","since","yet"], a:3, h:"This word goes at the end of questions and negatives.", x:"'Yet' goes at the end of questions and negative sentences: Have you finished yet?"},
    {k:'mc', q:"I have ___ eaten! I'm not hungry.", o:["yet","ever","just","since"], a:2, h:"Je viens de manger.", x:"'Just' means very recently (je viens de...)."},
    {k:'mc', q:"Tom isn't here. He has ___ to the store. He'll be back soon.", o:["been","gone","went","go"], a:1, h:"Is Tom still at the store?", x:"'Has gone' means he is still there. 'Has been' means he went and came back."},
    {k:'text', q:"Write the past participle of <b>break</b>.", a:["broken"], h:"break – broke – ___", x:"Break – broke – broken."},
    {k:'mc', q:"When ___ your family move to Québec?", o:["did","has","have","does"], a:0, h:"'When' asks for a precise time.", x:"Questions with 'when' ask about a finished time, so we use the simple past: When did...?"},
    {k:'mc', q:"I ___ sushi. I'd like to try it one day!", o:["never ate","didn't never eat","haven't never eaten","have never eaten"], a:3, h:"Life experience, no time mentioned. Only one negative word!", x:"Life experience → present perfect; 'never' is already negative: I have never eaten."},
    {k:'tf', q:"<i>Ago</i> is used with the simple past: <i>I started school six years ago.</i>", a:true, h:"'Ago' points to a finished moment.", x:"'Ago' refers to a precise finished time, so it goes with the simple past."},
    {k:'mc', q:"Have you ever broken a bone? — Yes, I ___. I ___ my arm when I was eight.", o:["did / have broken","have / have broken","have / broke","did / broken"], a:2, h:"The short answer repeats the helper; the details have a precise time.", x:"Short answer: Yes, I have. Then the detail has a time (when I was eight), so: I broke my arm."},
    {k:'text', q:"Write the past participle of <b>go</b>.", a:["gone"], h:"go – went – ___", x:"Go – went – gone (or 'been' for a completed visit)."},
    {k:'mc', q:"My brother ___ his phone. He can't find it anywhere!", o:["lost","has lost","have lost","loses"], a:1, h:"The result is important now: he still can't find it.", x:"A past action with a result now (the phone is still lost) uses the present perfect: has lost."},
    {k:'mc', q:"Which sentence is correct?", o:["I have known her since kindergarten.","I know her since kindergarten.","I knew her since kindergarten.","I am knowing her since kindergarten."], a:0, h:"From the past until now + since.", x:"A situation that started in the past and continues now uses the present perfect: I have known her since kindergarten."}
  ]
},
{
  id: 'en1-2', subj: 'en', grade: 's1', term: 1, lang: 'en',
  name: "Talking about the future: will and going to",
  lesson: `<p>English has no single "future tense" like French. Instead, we use <b>will</b>, <b>be going to</b>, and sometimes the <b>present continuous</b>. Each one has its own job.</p>
<h4>1. Will</h4>
<p><b>will + base verb</b> (same for all subjects). Short form: <i>I'll, she'll, they'll</i>. Negative: <b>won't</b> (= will not).</p>
<ul>
<li><b>Quick decisions</b> made now: <i>It's cold. I'<b>ll</b> close the window.</i></li>
<li><b>Promises and offers:</b> <i>I <b>won't</b> tell anyone. I'<b>ll</b> help you!</i></li>
<li><b>Predictions / opinions</b>: <i>I think it <b>will</b> snow tomorrow. Robots <b>will</b> do our chores one day.</i></li>
</ul>
<h4>2. Be going to</h4>
<p><b>am / is / are + going to + base verb</b>.</p>
<ul>
<li><b>Plans</b> decided before now: <i>We'<b>re going to</b> visit my aunt this weekend.</i></li>
<li><b>Predictions with evidence</b> (you can see it coming): <i>Look at those black clouds! It'<b>s going to</b> rain.</i></li>
</ul>
<h4>3. Present continuous for arrangements</h4>
<p>For fixed plans with a time and place (like in an agenda): <i>I<b>'m playing</b> hockey at 7 tonight.</i></p>
<div class="box"><b>Quick choice</b><br>
Decision right now, promise, offer → <b>will</b><br>
Plan already made → <b>going to</b> (or present continuous for a set arrangement)<br>
Prediction: opinion → <b>will</b> • evidence you can see → <b>going to</b><br>
After <b>when, if, before, after, as soon as</b> → <b>present</b>, not will: <i>I'll call you <b>when</b> I <b>get</b> home.</i></div>
<h4>Example</h4>
<p><i>Next summer, my family <b>is going to</b> drive to the Gaspé Peninsula. We've already booked a campsite. I think it <b>will</b> be amazing! — Do you need a sleeping bag? I<b>'ll</b> lend you mine. — Thanks! I<b>'ll</b> give it back <b>when</b> we <b>come</b> home.</i></p>
<h4>Watch out — French speakers!</h4>
<ul>
<li><i>Quand j'arriverai</i> = <b>When I arrive</b> (not "when I will arrive"). After time words like <i>when</i> and <i>if</i>, English uses the present.</li>
<li>No <b>to</b> after will: <i>I will <b>go</b></i> (not "I will to go"). No -s: <i>she will <b>play</b></i>.</li>
<li>Don't forget <b>be</b>: <i>I <b>am</b> going to study</i> (not "I going to study").</li>
<li>In informal speech you'll hear <i>gonna</i> (= going to). Don't write it in your texts!</li>
</ul>
<ul class="vocab">
<li><b>won't</b> — will not</li>
<li><b>to plan</b> — planifier, prévoir</li>
<li><b>prediction</b> — une prédiction</li>
<li><b>to promise</b> — promettre</li>
<li><b>to book</b> — réserver</li>
<li><b>soon / later / next week</b> — bientôt / plus tard / la semaine prochaine</li>
</ul>`,
  qs: [
    {k:'mc', q:"The phone is ringing. — Don't move, I ___ answer it!", o:["am going to","'m answering","going to","will"], a:3, h:"A decision made right now.", x:"A quick decision made at the moment of speaking uses 'will': I'll answer it."},
    {k:'mc', q:"Look at those dark clouds! It ___ rain.", o:["will","rains","is going to","going to"], a:2, h:"You can see the evidence.", x:"A prediction based on evidence you can see uses 'be going to'."},
    {k:'mc', q:"We ___ visit our cousins in Toronto next week. We bought the bus tickets yesterday.", o:["will","are going to","go","going to"], a:1, h:"Was the plan made before now?", x:"A plan decided before now uses 'be going to'."},
    {k:'text', q:"Write the short form of <b>will not</b>.", a:["won't","won’t"], h:"It's a strange contraction that starts with 'wo'.", x:"Will not → won't."},
    {k:'mc', q:"Which sentence is correct?", o:["She will come tomorrow.","She will to come tomorrow.","She wills come tomorrow.","She will comes tomorrow."], a:0, h:"Will + base verb, no 'to', no -s.", x:"After 'will', use the base verb: She will come."},
    {k:'mc', q:"I'll text you when I ___ home.", o:["will get","am going to get","got","get"], a:3, h:"After 'when', English uses the present.", x:"After time words like 'when', use the simple present: when I get home."},
    {k:'tf', q:"<i>If it will rain, we will stay inside.</i> is correct.", a:false, h:"What tense follows 'if'?", x:"After 'if', use the present: If it rains, we will stay inside."},
    {k:'mc', q:"I promise I ___ tell your secret.", o:["am not going","don't","won't","not will"], a:2, h:"Promises use...", x:"Promises use will/won't: I won't tell your secret."},
    {k:'text', q:"Complete with <b>going to</b>: I ___ ___ ___ study for my test tonight. (write the 3 missing words)", a:["am going to","'m going to","’m going to"], h:"be + going to", x:"With I: am going to + verb."},
    {k:'mc', q:"In 50 years, I think people ___ on Mars.", o:["are living","will live","are going to living","live"], a:1, h:"A prediction based on your opinion.", x:"Predictions based on an opinion ('I think') usually use will."},
    {k:'mc', q:"Are you free Saturday? — No, I ___ my grandparents at 2 p.m. It's in my agenda.", o:["am visiting","visit","will visit","visited"], a:0, h:"A fixed arrangement with a time.", x:"A fixed arrangement (time, place, in the agenda) often uses the present continuous."},
    {k:'mc', q:"This box is heavy! — Wait, I ___ you.", o:["help","am going to help","helped","'ll help"], a:3, h:"An offer made now.", x:"Offers made at the moment of speaking use 'will': I'll help you."},
    {k:'tf', q:"<i>I going to play soccer tomorrow.</i> is correct.", a:false, h:"Something is missing before 'going'.", x:"'Going to' needs 'be': I am going to play soccer tomorrow."},
    {k:'mc', q:"How do you say <i>Quand j'arriverai, je t'appellerai</i>?", o:["When I will arrive, I will call you.","When I arrive, I call you.","When I arrive, I will call you.","When I will arrive, I call you."], a:2, h:"Present after 'when', will in the other part.", x:"After 'when', English uses the present (I arrive); the main part uses will (I will call you)."},
    {k:'mc', q:"___ you help me with my math homework later?", o:["Are","Will","Do","Going"], a:1, h:"A request about the future.", x:"Requests about the future can use 'Will you...?'"},
    {k:'text', q:"Write the contraction of <b>they will</b>.", a:["they'll","they’ll"], h:"they + 'll", x:"They will → they'll."},
    {k:'mc', q:"She's studying very hard. She ___ pass her exam.", o:["is going to","will to","going","goes to"], a:0, h:"There is evidence: she is studying hard.", x:"A prediction based on present evidence uses 'be going to'."},
    {k:'tf', q:"In written schoolwork, you should write <i>going to</i>, not <i>gonna</i>.", a:true, h:"'Gonna' is very informal.", x:"'Gonna' is spoken, informal English. In writing, use 'going to'."},
    {k:'mc', q:"I don't think our team ___ the game tonight. The other team is very strong.", o:["wins","is winning","won","will win"], a:3, h:"An opinion about the future: 'I don't think...'", x:"A prediction based on opinion uses will: I don't think our team will win."}
  ]
},
{
  id: 'en1-3', subj: 'en', grade: 's1', term: 2, lang: 'en',
  name: "Modals: can, should, must and friends",
  lesson: `<p><b>Modals</b> are special helping verbs. They add an idea to the main verb: ability, permission, advice, obligation or possibility.</p>
<h4>1. The golden rules of modals</h4>
<div class="box"><b>Modal + base verb</b> (no <i>to</i>, no <i>-s</i>, no <i>-ing</i>)<br>
✔ <i>She <b>can swim</b>.</i> ✘ <i>She cans swim / She can to swim.</i><br>
Negative: add <b>not</b> → <i>cannot (can't), should not (shouldn't), must not (mustn't)</i><br>
Question: put the modal first → <i><b>Can</b> you help me? <b>Should</b> I call her?</i></div>
<h4>2. What each modal means</h4>
<table><tr><th>Modal</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>can</b></td><td>ability, permission</td><td>I can skate. Can I go out?</td></tr>
<tr><td><b>could</b></td><td>past ability, polite request</td><td>I could read at 4. Could you help me, please?</td></tr>
<tr><td><b>may</b></td><td>polite permission, possibility</td><td>May I come in? It may snow.</td></tr>
<tr><td><b>might</b></td><td>weak possibility (peut-être)</td><td>I might go to the party.</td></tr>
<tr><td><b>should</b></td><td>advice (devrais)</td><td>You should sleep more.</td></tr>
<tr><td><b>must</b></td><td>strong obligation, rule</td><td>You must wear a helmet.</td></tr>
<tr><td><b>have to</b></td><td>obligation (often from outside)</td><td>I have to clean my room.</td></tr></table>
<p><b>Have to</b> is not a true modal: it changes with the subject (<i>she <b>has to</b></i>) and the tense (<i>I <b>had to</b> leave</i>). Use it for the past of must: <i>Yesterday, I <b>had to</b> walk.</i></p>
<h4>3. Mustn't ≠ don't have to</h4>
<p><b>You mustn't</b> = it is forbidden (<i>il est interdit</i>): <i>You mustn't use your phone during the test.</i><br><b>You don't have to</b> = it's not necessary (<i>tu n'es pas obligé</i>): <i>You don't have to wear a uniform on Friday.</i></p>
<h4>Example: school rules</h4>
<p><i>At our school, students <b>must</b> arrive before 8:15. You <b>can't</b> run in the hallways. You <b>don't have to</b> bring lunch, because there is a cafeteria. If you feel sick, you <b>should</b> go to the office. You <b>might</b> need to call your parents.</i></p>
<h4>Watch out — French speakers!</h4>
<ul>
<li>No <b>to</b> after a modal: <i>I must <b>go</b></i> (not "I must to go").</li>
<li><i>Je dois</i> can mean <b>must</b>, <b>have to</b> or <b>should</b>. Ask yourself: is it a rule, or only advice?</li>
<li><i>Tu n'es pas obligé</i> = <b>you don't have to</b>, NOT "you mustn't".</li>
<li><b>Can</b> has no future: use <b>will be able to</b> → <i>I will be able to drive at 16.</i></li>
</ul>
<ul class="vocab">
<li><b>ability</b> — capacité</li>
<li><b>permission</b> — permission</li>
<li><b>advice</b> — un conseil (uncountable!)</li>
<li><b>rule</b> — une règle</li>
<li><b>forbidden / allowed</b> — interdit / permis</li>
<li><b>to be able to</b> — être capable de</li>
</ul>`,
  qs: [
    {k:'mc', q:"Which sentence is correct?", o:["He cans play the guitar.","He can plays the guitar.","He can play the guitar.","He can to play the guitar."], a:2, h:"Modal + base verb: no -s, no 'to'.", x:"After a modal, use the base verb with no 'to' and no -s: He can play."},
    {k:'mc', q:"You look tired. You ___ go to bed earlier.", o:["must","should","can","might"], a:1, h:"This is advice.", x:"'Should' gives advice: You should go to bed earlier."},
    {k:'mc', q:"Students ___ wear a helmet in the skate park. It's the rule.", o:["must","might","could","should"], a:0, h:"A rule = a strong obligation.", x:"'Must' expresses a strong obligation or a rule."},
    {k:'mc', q:"You ___ bring a lunch tomorrow. We'll eat pizza together! (it's not necessary)", o:["mustn't","can't","shouldn't","don't have to"], a:3, h:"Tu n'es pas obligé...", x:"'Don't have to' means it's not necessary. 'Mustn't' would mean it's forbidden."},
    {k:'mc', q:"You ___ touch the stove. It's very hot!", o:["don't have to","might not","mustn't","needn't"], a:2, h:"It is forbidden / dangerous.", x:"'Mustn't' means it is forbidden or a very bad idea."},
    {k:'mc', q:"___ you open the window, please?", o:["Must","Could","Should","Might"], a:1, h:"A polite request.", x:"'Could you...?' is a polite way to ask for something."},
    {k:'mc', q:"Take an umbrella. It ___ rain this afternoon. (I'm not sure)", o:["might","must","should","has to"], a:0, h:"A possibility, not a certainty.", x:"'Might' shows a possibility (peut-être)."},
    {k:'text', q:"Write the negative short form of <b>can</b>.", a:["can't","can’t","cannot"], h:"can + not", x:"Can + not = cannot, short form can't."},
    {k:'mc', q:"Yesterday, I ___ walk to school because the bus didn't come.", o:["must","have to","musted","had to"], a:3, h:"'Must' has no past form.", x:"'Must' has no past, so we use 'had to': I had to walk."},
    {k:'tf', q:"<i>She has to study tonight.</i> is correct.", a:true, h:"'Have to' changes with the subject.", x:"'Have to' is not a true modal: with she, it becomes 'has to'."},
    {k:'tf', q:"<i>I must to finish my project.</i> is correct.", a:false, h:"Do modals take 'to'?", x:"No 'to' after a modal: I must finish my project."},
    {k:'mc', q:"When I was five, I ___ swim, but I couldn't ride a bike.", o:["can","may","could","should"], a:2, h:"Past ability.", x:"'Could' is the past of 'can' for abilities."},
    {k:'mc', q:"Next year, I ___ drive a car! (future ability)", o:["can","will be able to","will can","could"], a:1, h:"'Can' has no future form.", x:"'Can' has no future; we use 'will be able to'."},
    {k:'mc', q:"___ I come in? — Yes, of course.", o:["May","Must","Should","Have"], a:0, h:"Very polite permission.", x:"'May I...?' is a very polite way to ask permission."},
    {k:'text', q:"Complete with <b>have to</b> in the correct form: My sister ___ ___ walk the dog every morning.", a:["has to"], h:"My sister = she.", x:"With she, 'have to' becomes 'has to'."},
    {k:'mc', q:"How do you say <i>Tu n'es pas obligé de venir</i>?", o:["You mustn't come.","You can't come.","You shouldn't come.","You don't have to come."], a:3, h:"Not obligatory ≠ forbidden.", x:"'You don't have to come' means it's not necessary. 'You mustn't come' would mean it's forbidden."},
    {k:'mc', q:"I think you ___ apologize to your friend. (advice)", o:["must","may","should","can"], a:2, h:"It's your opinion, not a rule.", x:"'Should' gives advice or an opinion about the right thing to do."},
    {k:'mc', q:"Which question is correct?", o:["Do you can help me?","Can you help me?","Can you to help me?","You can help me?"], a:1, h:"In questions, the modal goes first.", x:"Questions with modals: modal + subject + base verb: Can you help me?"},
    {k:'mc', q:"I'm not sure what to do this weekend. I ___ go skiing, or I ___ stay home.", o:["might / might","must / must","should / have to","can't / mustn't"], a:0, h:"Two possibilities, nothing is sure.", x:"'Might' expresses possibilities when you're not sure."}
  ]
}
,
{
  id: 'en1-4', subj: 'en', grade: 's1', term: 2, lang: 'en',
  name: "Comparing and counting: superlatives, much, many, some, any",
  lesson: `<p>In this unit you will learn to <b>compare</b> things precisely and to talk about <b>quantities</b>: how much, how many, some or any?</p>
<h4>1. Comparatives and superlatives</h4>
<table><tr><th>Adjective</th><th>Comparative (+ than)</th><th>Superlative (the...)</th></tr>
<tr><td>fast (short)</td><td>faster</td><td>the fastest</td></tr>
<tr><td>large (ends in e)</td><td>larger</td><td>the largest</td></tr>
<tr><td>hot (CVC)</td><td>hotter</td><td>the hottest</td></tr>
<tr><td>easy (ends in y)</td><td>easier</td><td>the easiest</td></tr>
<tr><td>interesting (long)</td><td>more interesting</td><td>the most interesting</td></tr>
<tr><td>good / bad / far</td><td>better / worse / farther</td><td>the best / the worst / the farthest</td></tr></table>
<p>Equality: <b>as ... as</b> → <i>My bike is <b>as fast as</b> yours.</i> Negative: <i>not as ... as</i>. With a superlative, say <b>in</b> a place or group: <i>the tallest student <b>in</b> the class</i>.</p>
<h4>2. Countable or uncountable?</h4>
<p><b>Countable</b> nouns have a plural: <i>an apple, three apples</i>. <b>Uncountable</b> nouns have no plural and no <i>a/an</i>: <i>water, milk, rice, money, homework, advice, information, furniture, news</i>.</p>
<div class="box"><b>Quantity words</b><br>
<b>many</b> + plural countable: <i>many friends</i> — <b>How many</b> friends?<br>
<b>much</b> + uncountable: <i>much time</i> — <b>How much</b> time? (mostly in questions and negatives)<br>
<b>a lot of</b> + both: <i>a lot of books, a lot of water</i> (best in positive sentences)<br>
<b>a few</b> + countable / <b>a little</b> + uncountable: <i>a few cookies, a little sugar</i><br>
<b>some</b> → positive sentences and offers: <i>I have some ideas. Would you like some tea?</i><br>
<b>any</b> → negatives and questions: <i>I don't have any money. Do you have any questions?</i></div>
<h4>Example: planning a class party</h4>
<p><i>— <b>How many</b> students are coming? — Twenty-eight. — Do we have <b>any</b> juice? — Yes, we have <b>some</b>, but not <b>much</b>. Let's buy <b>a few</b> more bottles. This is going to be <b>the best</b> party of the year — <b>better than</b> last year's!</i></p>
<h4>Watch out — French speakers!</h4>
<ul>
<li>These words are <b>uncountable</b> in English but not in French: <i>des informations</i> = <b>information</b>, <i>des conseils</i> = <b>advice</b> (or <i>some pieces of advice</i>), <i>des devoirs</i> = <b>homework</b>, <i>des meubles</i> = <b>furniture</b>. Never add -s!</li>
<li>Never say "more big" or "the most big": <b>bigger, the biggest</b>.</li>
<li><i>le plus grand <b>du</b> monde</i> = the biggest <b>in</b> the world (not "of the world").</li>
<li><b>The news is</b> good (news is singular, even with -s).</li>
</ul>
<ul class="vocab">
<li><b>countable / uncountable</b> — dénombrable / indénombrable</li>
<li><b>a piece of</b> — un morceau de / un élément de: a piece of advice</li>
<li><b>amount</b> — quantité (uncountable things)</li>
<li><b>number</b> — nombre (countable things)</li>
<li><b>enough</b> — assez</li>
<li><b>too much / too many</b> — trop</li>
</ul>`,
  qs: [
    {k:'text', q:"Write the superlative of <b>fast</b> (with <i>the</i>).", a:["the fastest"], h:"the + adjective + ...", x:"Short adjectives: the + adjective + -est → the fastest."},
    {k:'text', q:"Write the superlative of <b>easy</b> (with <i>the</i>).", a:["the easiest"], h:"What happens to the y?", x:"Y → i, then -est: the easiest."},
    {k:'mc', q:"This is ___ book I have ever read!", o:["the interestingest","the more interesting","most interesting","the most interesting"], a:3, h:"Long adjective + superlative.", x:"Long adjectives use 'the most': the most interesting."},
    {k:'mc', q:"The St. Lawrence is one of the longest rivers ___ Canada.", o:["of","than","in","at"], a:2, h:"Le plus long du Canada...", x:"After a superlative, we use 'in' for a place: the longest in Canada."},
    {k:'mc', q:"My grades this term are ___ than last term. I'm so proud!", o:["gooder","better","more good","best"], a:1, h:"Irregular comparative.", x:"Good → better → the best."},
    {k:'mc', q:"Ana is 152 cm. Leo is 152 cm. Ana is ___ Leo.", o:["as tall as","taller than","the tallest","more tall than"], a:0, h:"They are the same height.", x:"For equality, we use as + adjective + as: as tall as."},
    {k:'mc', q:"How ___ brothers and sisters do you have?", o:["much","lot","few","many"], a:3, h:"Can you count brothers and sisters?", x:"'How many' goes with countable plural nouns."},
    {k:'mc', q:"How ___ money do you need for the trip?", o:["many","few","much","lots"], a:2, h:"Money is uncountable.", x:"'How much' goes with uncountable nouns like money."},
    {k:'mc', q:"Which sentence is correct?", o:["The teacher gave us many homeworks.","The teacher gave us a lot of homework.","The teacher gave us a homework.","The teacher gave us many homework."], a:1, h:"'Homework' is uncountable.", x:"Homework is uncountable: no -s, no 'a', and we use 'a lot of' or 'much', not 'many'."},
    {k:'mc', q:"Can you give me ___ advice about my presentation?", o:["some","an","many","a few"], a:0, h:"Advice is uncountable.", x:"Advice is uncountable, so we use 'some' (not 'an' or 'many')."},
    {k:'mc', q:"There isn't ___ milk left. Let's buy some.", o:["some","many","a few","any"], a:3, h:"A negative sentence.", x:"In negative sentences, we normally use 'any'."},
    {k:'mc', q:"Would you like ___ cookies? They're homemade.", o:["any","much","some","a little"], a:2, h:"It's an offer.", x:"In offers ('Would you like...?'), we use 'some', even though it's a question."},
    {k:'mc', q:"I only have ___ friends in my new school, but they're great.", o:["a little","a few","much","any"], a:1, h:"Friends are countable.", x:"'A few' goes with countable nouns; 'a little' goes with uncountable nouns."},
    {k:'mc', q:"Add ___ salt to the soup, not too much.", o:["a little","a few","many","any"], a:0, h:"Salt is uncountable.", x:"'A little' goes with uncountable nouns like salt."},
    {k:'tf', q:"<i>Informations</i> with an -s is correct in English.", a:false, h:"Is 'information' countable in English?", x:"'Information' is uncountable: no -s. Say 'some information' or 'a piece of information'."},
    {k:'tf', q:"<i>The news is really good today.</i> is correct.", a:true, h:"Is 'news' singular or plural in English?", x:"'News' looks plural, but it is uncountable and takes a singular verb: the news is."},
    {k:'text', q:"Write the comparative of <b>bad</b>.", a:["worse"], h:"good → better, bad → ...", x:"Bad → worse → the worst."},
    {k:'mc', q:"Which is the <b>uncountable</b> noun?", o:["chair","table","sofa","furniture"], a:3, h:"Which one has no plural in English?", x:"'Furniture' is uncountable. Chairs, tables and sofas are countable pieces of furniture."},
    {k:'mc', q:"Last summer was ___ summer of my life!", o:["the better","the goodest","the best","best"], a:2, h:"Superlative of 'good'.", x:"The superlative of good is 'the best'."},
    {k:'mc', q:"There are too ___ people in this small room!", o:["much","many","little","any"], a:1, h:"People are countable (plural).", x:"'Too many' goes with countable plural nouns like people."}
  ]
},
{
  id: 'en1-5', subj: 'en', grade: 's1', term: 3, lang: 'en',
  name: "Possessives, apostrophes and phrasal verbs",
  lesson: `<p>Two small things can make a big difference in English: the <b>apostrophe</b> (') and the little word after a verb in a <b>phrasal verb</b>. Let's master both!</p>
<h4>1. The possessive 's</h4>
<p>In French we say <i>le vélo <b>de</b> Sarah</i>. In English, we put the owner first and add <b>'s</b>: <i><b>Sarah's</b> bike</i>.</p>
<div class="box"><b>Apostrophe rules</b><br>
• One owner: <b>'s</b> → <i>my brother's room</i> (one brother)<br>
• Plural owners ending in -s: <b>'</b> only → <i>my brothers' room</i> (two or more brothers)<br>
• Irregular plurals: <b>'s</b> → <i>the children's toys, the women's team</i><br>
• Contractions: the apostrophe replaces letters → <i>it's = it is, you're = you are</i><br>
• Possessive pronouns and adjectives have <b>no apostrophe</b>: <i>its, yours, hers, ours, theirs</i></div>
<h4>2. Easy-to-confuse pairs</h4>
<table><tr><th>Possessive</th><th>Contraction / other</th></tr>
<tr><td><b>its</b> tail (son, sa)</td><td><b>it's</b> late (it is)</td></tr>
<tr><td><b>your</b> book (ton)</td><td><b>you're</b> funny (you are)</td></tr>
<tr><td><b>their</b> house (leur)</td><td><b>they're</b> here (they are) • <b>there</b> (là)</td></tr>
<tr><td><b>whose</b> pen? (à qui)</td><td><b>who's</b> there? (who is)</td></tr></table>
<p>Trick: say the long form. If "it is" works, write <b>it's</b>. If not, write <b>its</b>.</p>
<h4>3. Phrasal verbs</h4>
<p>A <b>phrasal verb</b> = verb + small word (up, on, off, out, for...). The small word often changes the meaning completely!</p>
<ul>
<li><b>wake up</b> — se réveiller • <b>get up</b> — se lever</li>
<li><b>turn on / turn off</b> — allumer / éteindre</li>
<li><b>put on / take off</b> — mettre / enlever (clothes)</li>
<li><b>look for</b> — chercher • <b>look after</b> — prendre soin de</li>
<li><b>find out</b> — découvrir (an information) • <b>give up</b> — abandonner</li>
<li><b>pick up</b> — ramasser, aller chercher • <b>hang out</b> — passer du temps (with friends)</li>
<li><b>run out of</b> — manquer de, ne plus avoir</li>
</ul>
<h4>Example</h4>
<p><i>This morning I <b>woke up</b> late. I <b>put on</b> my brother's hoodie and <b>looked for</b> my phone everywhere. It's a mess: we <b>ran out of</b> milk, and my parents' car wouldn't start! Finally, my aunt <b>picked</b> me <b>up</b>. I'll never <b>give up</b> my alarm clock again.</i></p>
<h4>Watch out — French speakers!</h4>
<ul>
<li>Never use 's to make a plural: <i>two cats</i>, not "two cat's".</li>
<li><i>Le livre de mon ami</i> = <b>my friend's book</b> (not "the book of my friend" — it sounds strange).</li>
<li><i>Chercher</i> = <b>look for</b>. "I look my keys" is wrong: <i>I'm looking <b>for</b> my keys.</i></li>
<li>With a pronoun, it goes in the middle: <i>Turn <b>it</b> off</i> (not "turn off it").</li>
</ul>
<ul class="vocab">
<li><b>apostrophe</b> — l'apostrophe</li>
<li><b>owner</b> — le propriétaire</li>
<li><b>contraction</b> — forme contractée</li>
<li><b>particle</b> — the small word in a phrasal verb</li>
<li><b>phrasal verb</b> — verbe à particule</li>
</ul>`,
  qs: [
    {k:'mc', q:"How do you say <i>le vélo de Sarah</i>?", o:["Sarah's bike","the bike of Sarah","Sarah bike","Sarahs' bike"], a:0, h:"Owner + 's + thing.", x:"In English, the owner comes first with 's: Sarah's bike."},
    {k:'mc', q:"My two sisters share a room. It's my ___ room.", o:["sister's","sisters","sisters's","sisters'"], a:3, h:"Plural owner ending in -s.", x:"For a plural owner ending in -s, add only an apostrophe: my sisters' room."},
    {k:'mc', q:"The ___ playground is behind the school.", o:["childrens'","childs'","children's","childrens"], a:2, h:"Children is an irregular plural (no -s).", x:"Irregular plurals without -s take 's: the children's playground."},
    {k:'mc', q:"The dog is wagging ___ tail.", o:["it's","its","its'","it is"], a:1, h:"Can you say 'it is tail'?", x:"'Its' (no apostrophe) is possessive. 'It's' means 'it is'."},
    {k:'mc', q:"___ going to love this movie!", o:["You're","Your","Yours","Youre"], a:0, h:"Can you say 'You are going to love...'?", x:"'You're' = you are. 'Your' is possessive (ton/ta)."},
    {k:'mc', q:"My neighbours are on vacation. ___ house is empty.", o:["There","They're","Theirs","Their"], a:3, h:"Leur maison.", x:"'Their' is the possessive adjective (leur). 'They're' = they are; 'there' = là."},
    {k:'mc', q:"___ jacket is this? It was on the floor.", o:["Who's","Who","Whose","Whos"], a:2, h:"À qui?", x:"'Whose' asks about the owner. 'Who's' = who is."},
    {k:'text', q:"Write the correct possessive: the toys of my cousin (one cousin) → my ___ toys", a:["cousin's","cousin’s"], h:"One owner: 's", x:"One owner: add 's → my cousin's toys."},
    {k:'tf', q:"<i>I have two cat's and a dog.</i> is correct.", a:false, h:"Is this a plural or a possessive?", x:"We never use an apostrophe to make a plural: two cats."},
    {k:'mc', q:"It's dark in here. Can you ___ the light?", o:["turn off","turn on","take off","put on"], a:1, h:"Allumer.", x:"'Turn on' = allumer. 'Turn off' = éteindre."},
    {k:'mc', q:"I'm ___ my keys. Have you seen them?", o:["looking for","looking after","looking","finding out"], a:0, h:"Chercher.", x:"'Look for' = chercher. 'Look after' = prendre soin de."},
    {k:'mc', q:"It's hot inside. You can ___ your coat.", o:["put on","pick up","give up","take off"], a:3, h:"Enlever un vêtement.", x:"'Take off' = enlever (clothes). 'Put on' = mettre."},
    {k:'mc', q:"This puzzle is hard, but don't ___! You can do it.", o:["get up","hang out","give up","pick up"], a:2, h:"Abandonner.", x:"'Give up' = abandonner, arrêter d'essayer."},
    {k:'mc', q:"We ___ of bread. Can you buy some on your way home?", o:["looked for","ran out","found out","took off"], a:1, h:"There's no more bread.", x:"'Run out of' = ne plus avoir de quelque chose."},
    {k:'text', q:"Complete the phrasal verb: I usually wake ___ at 6:30.", a:["up"], h:"Se réveiller = wake ___", x:"'Wake up' = se réveiller."},
    {k:'mc', q:"Who will ___ your dog when you go to Florida?", o:["look after","look for","look at","look up"], a:0, h:"Prendre soin de.", x:"'Look after' = take care of (prendre soin de)."},
    {k:'mc', q:"Your music is too loud. Please turn ___.", o:["off it","it of","of it","it off"], a:3, h:"Where does the pronoun go?", x:"With a pronoun, it goes between the verb and the particle: turn it off."},
    {k:'mc', q:"On Saturdays, I like to ___ with my friends at the mall.", o:["give up","run out","hang out","take off"], a:2, h:"Passer du temps ensemble.", x:"'Hang out' = spend time with friends."},
    {k:'text', q:"Write the contraction of <b>it is</b>.", a:["it's","it’s"], h:"Replace the i of 'is' with an apostrophe.", x:"It is → it's (with an apostrophe). Without one, 'its' is the possessive."},
    {k:'mc', q:"I want to ___ more about the history of Gatineau. (découvrir)", o:["pick up","find out","put on","get up"], a:1, h:"To discover information.", x:"'Find out' = découvrir, apprendre une information."}
  ]
},
{
  id: 'en1-6', subj: 'en', grade: 's1', term: 3, lang: 'en',
  name: "Connectors, paragraphs and discussing a text",
  lesson: `<p>In ESL class, you <b>read</b> texts, <b>respond</b> to them and <b>discuss</b> them with others. To do this well, you need connectors, a clear paragraph structure and useful expressions for talking in a group.</p>
<h4>1. Connectors (linking words)</h4>
<table><tr><th>Purpose</th><th>Connectors</th></tr>
<tr><td>adding</td><td>and, also, in addition, moreover</td></tr>
<tr><td>contrast</td><td>but, however, although, on the other hand</td></tr>
<tr><td>cause</td><td>because, since</td></tr>
<tr><td>result</td><td>so, therefore, as a result</td></tr>
<tr><td>example</td><td>for example, for instance, such as</td></tr>
<tr><td>order</td><td>first, then, next, after that, finally</td></tr>
<tr><td>conclusion</td><td>in conclusion, to sum up, overall</td></tr></table>
<p><i>I love winter <b>because</b> I can ski. <b>However</b>, I hate the cold. <b>Although</b> it's freezing, I go outside every day.</i></p>
<h4>2. A well-built paragraph</h4>
<div class="box"><b>Paragraph structure</b><br>
1. <b>Topic sentence</b> — the main idea.<br>
2. <b>Supporting sentences</b> — 2 or 3 reasons, details or examples, linked with connectors.<br>
3. <b>Concluding sentence</b> — repeats the main idea in new words.<br><br>
<b>Responding to a text</b>: say what the text is about, give your <b>opinion</b> with <b>reasons</b>, and make a <b>personal connection</b> (<i>This reminds me of...</i>).</div>
<h4>Example of a response</h4>
<p><i>(Topic) I think the story "The Lost Puppy" teaches an important lesson about responsibility. (Support) <b>First</b>, Jake forgets to close the gate, <b>so</b> his puppy runs away. <b>Then</b>, he searches all night <b>because</b> he feels guilty. <b>This reminds me of</b> the time I forgot to feed my fish. (Conclusion) <b>To sum up</b>, the story shows that pets depend on us.</i></p>
<h4>3. Functional language for discussion</h4>
<ul>
<li><b>Giving your opinion:</b> I think that... / In my opinion... / I believe...</li>
<li><b>Agreeing:</b> I agree with you. / That's true. / Good point!</li>
<li><b>Disagreeing politely:</b> I see your point, but... / I'm not sure I agree.</li>
<li><b>Asking for clarification:</b> Could you repeat that, please? / What do you mean by...?</li>
<li><b>Including others:</b> What do you think? / Do you agree?</li>
</ul>
<h4>Watch out — French speakers!</h4>
<ul>
<li><b>I agree</b>, never "I am agree" (<i>agree</i> is a verb).</li>
<li><b>actually</b> = <i>en fait</i> (not <i>actuellement</i> = currently).</li>
<li><b>eventually</b> = <i>finalement</i> (not <i>éventuellement</i> = possibly).</li>
<li><b>Although</b> and <b>but</b> don't go together: <i>Although it rained, we played</i> (not "although..., but...").</li>
</ul>
<ul class="vocab">
<li><b>topic sentence</b> — phrase principale</li>
<li><b>supporting details</b> — idées secondaires</li>
<li><b>personal connection</b> — lien personnel</li>
<li><b>to summarize</b> — résumer</li>
<li><b>currently</b> — actuellement</li>
<li><b>to disagree</b> — ne pas être d'accord</li>
</ul>`,
  qs: [
    {k:'mc', q:"I stayed home ___ I was sick.", o:["because","so","but","however"], a:0, h:"This connector gives a cause.", x:"'Because' introduces a cause or reason."},
    {k:'mc', q:"I was sick, ___ I stayed home.", o:["because","although","for example","so"], a:3, h:"This connector gives a result.", x:"'So' introduces a result."},
    {k:'mc', q:"I wanted to go to the party. ___, I had to babysit my sister.", o:["Because","For example","However","Also"], a:2, h:"There is a contrast.", x:"'However' shows a contrast between two ideas."},
    {k:'mc', q:"___ it was raining, we went for a walk.", o:["Because","Although","So","Then"], a:1, h:"Two ideas that seem opposite.", x:"'Although' introduces a contrast: the rain didn't stop us."},
    {k:'mc', q:"Which sentence is the best <b>topic sentence</b> for a paragraph about why dogs are great pets?", o:["Dogs make wonderful pets for many reasons.","My dog's name is Max.","For example, they like to play.","In conclusion, I love dogs."], a:0, h:"It announces the main idea.", x:"A topic sentence announces the main idea of the whole paragraph."},
    {k:'tf', q:"A good paragraph ends with a concluding sentence that repeats the main idea in new words.", a:true, h:"Think of the three parts of a paragraph.", x:"A paragraph has a topic sentence, supporting sentences and a concluding sentence."},
    {k:'mc', q:"How do you say <i>Je suis d'accord avec toi</i>?", o:["I am agree with you.","I'm agree with you.","I am agreeing you.","I agree with you."], a:3, h:"'Agree' is a verb.", x:"'Agree' is a verb, so: I agree with you."},
    {k:'mc', q:"What does <i>actually</i> mean in French?", o:["actuellement","activement","en fait","exactement"], a:2, h:"It's a false friend!", x:"'Actually' = en fait. 'Actuellement' = currently."},
    {k:'mc', q:"Which expression is a <b>polite</b> way to disagree?", o:["You're wrong.","I see your point, but I think differently.","That's stupid.","No way!"], a:1, h:"Show respect for the other person's idea.", x:"'I see your point, but...' recognizes the other person's idea before disagreeing."},
    {k:'mc', q:"You didn't understand what your teammate said. What do you say?", o:["Could you repeat that, please?","What do you think?","I agree.","In conclusion..."], a:0, h:"You need to ask for clarification.", x:"'Could you repeat that, please?' politely asks for clarification."},
    {k:'mc', q:"Which connector introduces an <b>example</b>?", o:["therefore","however","finally","for instance"], a:3, h:"Par exemple.", x:"'For instance' (= for example) introduces an example."},
    {k:'text', q:"Write the connector that means <i>par contre / cependant</i> and starts with <b>h</b>.", a:["however"], h:"It is followed by a comma at the start of a sentence.", x:"'However' expresses contrast, like 'cependant'."},
    {k:'mc', q:"Read: <i>Mia wanted to win the science fair. She worked on her volcano every evening for a month. On the big day, the volcano didn't erupt! Mia was disappointed, but the judges liked her research so much that she won second place.</i><br>What is the main idea?", o:["Volcanoes are dangerous.","Mia didn't like science.","Mia's hard work paid off even when things went wrong.","The judges were unfair."], a:2, h:"Think about the whole story, not one detail.", x:"The story shows that Mia's work was rewarded (second place) even though the volcano failed."},
    {k:'mc', q:"Read the text about Mia again: <i>...the volcano didn't erupt! Mia was disappointed, but the judges liked her research...</i><br>How did Mia feel when the volcano didn't erupt?", o:["excited","disappointed","angry at the judges","bored"], a:1, h:"Look for a feeling word in the text.", x:"The text says 'Mia was disappointed'."},
    {k:'tf', q:"Read: <i>Mia worked on her volcano every evening for a month.</i><br>This detail shows that Mia was hard-working.", a:true, h:"What does working every evening show about a person?", x:"Working every evening for a month is evidence that Mia is hard-working."},
    {k:'mc', q:"Which sentence is a <b>personal connection</b> to the story about Mia?", o:["This reminds me of my first hockey game, when I lost but learned a lot.","Mia won second place.","The volcano didn't erupt.","The judges liked her research."], a:0, h:"It links the text to your own life.", x:"A personal connection links the text to your own experience: 'This reminds me of...'."},
    {k:'mc', q:"Put the connectors in a logical order for instructions: ___ open the box. ___ read the instructions. ___ build the model.", o:["Finally / Then / First","Then / First / Finally","However / So / Because","First / Then / Finally"], a:3, h:"Beginning, middle, end.", x:"Sequence connectors: First → Then → Finally."},
    {k:'mc', q:"What does <i>eventually</i> mean?", o:["éventuellement (maybe)","évidemment","finalement (in the end)","exactement"], a:2, h:"Another false friend!", x:"'Eventually' = finalement, after some time. 'Éventuellement' = possibly."},
    {k:'tf', q:"<i>Although I was tired, but I finished my homework.</i> is correct.", a:false, h:"Can 'although' and 'but' be used together?", x:"Use only one: 'Although I was tired, I finished my homework.'"},
    {k:'mc', q:"You want to include a quiet classmate in the discussion. What do you say?", o:["Be quiet.","What do you think, Sam?","I disagree.","That's not true."], a:1, h:"Invite them to speak.", x:"Asking 'What do you think?' invites others to share their ideas."}
  ]
}
);
