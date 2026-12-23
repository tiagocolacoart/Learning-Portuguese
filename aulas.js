/* Cada frase: português | pronúncia para americanos | inglês. d = o aluno diz, o = o aluno ouve */
const L=[
{t:'As primeiras palavras',e:'Say hello, thank people, and ask them to keep speaking Portuguese',
d:`Olá, bom dia.|aw-LAH, bohⁿ DEE-uh|Hello, good morning.
Boa tarde.|BOH-uh TARD|Good afternoon.
Boa noite.|BOH-uh NOYT|Good evening / Good night.
Se faz favor.|s’ fahsh fuh-VOHR|Please.
Obrigado. / Obrigada.|oh-bree-GAH-doo / oh-bree-GAH-duh|Thank you. (man says / woman says)
Desculpe.|d’sh-KOOLP|Excuse me / Sorry.
Não percebo.|nowⁿ p’r-SAY-boo|I don’t understand.
Pode falar mais devagar?|PAWD fuh-LAR myzh d’-vuh-GAR|Can you speak more slowly?
Estou a aprender português.|shtoh uh uh-preⁿ-DAYR poor-too-GAYSH|I’m learning Portuguese.`,
o:`Bom dia, diga.|bohⁿ DEE-uh, DEE-guh|Good morning, go ahead. (What can I get you?)
De nada.|d’ NAH-duh|You’re welcome.
Até logo.|uh-TEH LAW-goo|See you later.`,
trap:'Os americanos leem todas as vogais. Em Portugal comemos metade: «desculpe» soa a «dshkulp». Peça primeiro o som e só depois mostre a palavra escrita.',
som:'O «ão» de não. Peça que diga «now» com o nariz tapado e depois destapado. Se o som não mudar, ainda não é nasal.',
cul:'Entrar num café ou numa loja sem dizer «bom dia» cai mal. Para um americano, o cumprimento é opcional. Aqui é a senha de entrada.',
r:`T:Bom dia!
A:Olá, bom dia.|Greet back.
T:Então, tudo bem? Vai querer alguma coisa?
A:Desculpe, não percebo.|You didn’t understand.
T:Do you speak English?
A:Estou a aprender português. Pode falar mais devagar?|Stay in Portuguese. Ask to slow down.
T:Claro! Vai… querer… alguma coisa?
A:Não, obrigado. Até logo!|Decline politely and leave.`,
m:'Say “bom dia” or “boa tarde” to five people this week: a neighbor, a cashier, a waiter, anyone.'},
{t:'Um café, se faz favor',e:'Order the coffee you actually want',
d:`Queria um café, se faz favor.|k’-REE-uh ooⁿ kuh-FEH, s’ fahsh fuh-VOHR|I’d like an espresso, please.
Um abatanado.|ooⁿ uh-buh-tuh-NAH-doo|A long black coffee (closest to an Americano).
Uma meia de leite.|OO-muh MAY-uh d’ LAYT|Coffee with milk, in a cup.
Um galão.|ooⁿ guh-LOWⁿ|Milky coffee in a tall glass.
Um copo de água.|ooⁿ KAW-poo D’AH-gwuh|A glass of water.
Sem açúcar.|sayⁿ uh-SOO-kur|Without sugar.
Para levar.|puh-ruh l’-VAR|To go.
É só isso.|eh SAW EE-soo|That’s all.`,
o:`O que vai ser?|oo k’ vy SAYR|What will it be?
Mais alguma coisa?|myz al-GOO-muh KOY-zuh|Anything else?
Cheio ou curto?|SHAY-oo oh KOOR-too|Full or short? (how much water in the espresso)
É para tomar aqui?|eh puh-ruh too-MAR uh-KEE|Is it for here?`,
trap:'«Eu quero» traduz «I want» e soa seco. Ensine «queria» como bloco único, sem explicar o imperfeito.',
som:'O «lh» e o «nh» ficam para depois. Hoje é só o ritmo: «k’RI-a», com força numa única sílaba. O «e» de «queria» quase não se ouve.',
cul:'«Um café» é um expresso pequeno. Quem espera uma caneca vai ficar desiludido, por isso o abatanado é a palavra salva-vidas. Em Lisboa também se ouve «bica».',
r:`T:Boa tarde! O que vai ser?
A:Boa tarde. Queria um abatanado, se faz favor.|Greet. Order a long black coffee.
T:É para tomar aqui?
A:Não, é para levar.|No, it’s to go.
T:Com açúcar?
A:Sem açúcar, obrigado.|No sugar.
T:Mais alguma coisa?
A:É só isso.|That’s all.`,
m:'Order one coffee entirely in Portuguese. If they switch to English, answer in Portuguese anyway.'},
{t:'Números e preços',e:'Understand the price the first time you hear it',
d:`Quanto é?|KWUHⁿ-too EH|How much is it?
Quanto custa isto?|KWUHⁿ-too KOOSH-tuh EESH-too|How much does this cost?
Um, dois, três, quatro, cinco|ooⁿ, doysh, traysh, KWAH-troo, SEEⁿ-koo|1, 2, 3, 4, 5
Seis, sete, oito, nove, dez|saysh, SET, OY-too, NAWV, DESH|6, 7, 8, 9, 10
Vinte, trinta, quarenta, cinquenta|VEEⁿT, TREEⁿ-tuh, kwuh-REⁿ-tuh, seeⁿ-KWEⁿ-tuh|20, 30, 40, 50
Pode repetir?|PAWD RR’-p’-TEER|Can you repeat that?
Pode escrever?|PAWD shkr’-VAYR|Can you write it down?
É muito caro.|eh MWEEⁿ-too KAH-roo|It’s very expensive.`,
o:`São três euros e cinquenta.|sowⁿ trayz AY-oo-rooz ee seeⁿ-KWEⁿ-tuh|It’s €3.50.
São doze e noventa.|sowⁿ DOHZ ee noo-VEⁿ-tuh|It’s €12.90.
Não tem mais pequeno?|nowⁿ tayⁿ mysh p’-KAY-noo|Do you have anything smaller? (a smaller bill)`,
trap:'Três e treze, seis e dezasseis, sessenta e setenta: treine estes pares. Quem baralha setenta e sessenta paga mal.',
som:'O «s» final vale «sh»: dois, três, seis. Antes de vogal passa a «z»: três euros soa a «trezeuros». Antes de consoante sonora soa a «j» de já: três meses.',
cul:'O preço escreve-se com vírgula: 3,50 €. E o preço da etiqueta já inclui IVA. Nos EUA o imposto soma-se na caixa, por isso explique.',
r:`T:Boa tarde, diga.
A:Boa tarde. Quanto custa isto?|Ask how much this costs.
T:São dezasseis e noventa.
A:Desculpe, pode repetir?|Ask to repeat.
T:Dezasseis euros e noventa.
A:Hmm, é muito caro. Obrigado.|It’s too expensive. Thank them.
T:De nada. Até logo!`,
m:'Listen for three prices without looking at the register screen. Then check whether you were right.'},
{t:'Na pastelaria, até pagar',e:'Point, order, sit down and pay the bill',
d:`Queria um pastel de nata.|k’-REE-uh ooⁿ push-TEL d’ NAH-tuh|I’d like a custard tart.
Uma tosta mista.|OO-muh TAWSH-tuh MEESH-tuh|A toasted ham and cheese sandwich.
Um sumo de laranja natural.|ooⁿ SOO-moo d’ luh-RUHⁿ-zhuh nuh-too-RAHL|A fresh orange juice.
O que é isto?|oo kee EH EESH-too|What is this?
Queria este, se faz favor.|k’-REE-uh AYSHT, s’ fahsh fuh-VOHR|I’d like this one, please.
A conta, se faz favor.|uh KOHⁿ-tuh, s’ fahsh fuh-VOHR|The check, please.
Posso pagar com cartão?|PAW-soo puh-GAR kohⁿ kur-TOWⁿ|Can I pay by card?
Onde é a casa de banho?|OHⁿD eh uh KAH-zuh d’ BUH-nyoo|Where is the restroom?`,
o:`Com canela?|kohⁿ kuh-NEH-luh|With cinnamon?
Vai pagar em dinheiro?|vy puh-GAR ayⁿ dee-NYAY-roo|Are you paying cash?
Só aceitamos dinheiro.|SAW uh-say-TUH-moozh dee-NYAY-roo|We only take cash.
Pode sentar-se.|PAWD seⁿ-TAR-s’|You can sit down.`,
trap:'«Banheiro» e «suco» vêm das apps de português do Brasil. Toda a gente percebe, mas aqui diz-se «casa de banho» e «sumo».',
som:'«nh» é o «ny» de canyon: banho, dinheiro. Os americanos já fazem este som, só precisam de saber onde.',
cul:'A conta não aparece sozinha, é preciso pedir. Não é mau serviço: apressar o cliente é que seria falta de educação. Gorjeta é opcional e pequena.',
r:`T:Bom dia! Diga, se faz favor.
A:Bom dia. O que é isto?|Greet. Point at something and ask what it is.
T:É um pão de Deus. É doce, com coco.
A:Queria este e um sumo de laranja natural.|Order this one and a fresh orange juice.
T:Muito bem. Pode sentar-se.
A:Desculpe… a conta, se faz favor.|Later: ask for the check.
T:São cinco e vinte.
A:Posso pagar com cartão?|Ask to pay by card.
T:Só aceitamos dinheiro.
A:Está bem. Aqui está.|Okay. Here you are.`,
m:'Order something you have never tried by asking “O que é isto?”. Tell your teacher what it was.'},
{t:'No supermercado',e:'Get through the checkout without panic',
d:`Onde está o leite?|OHⁿD shtah oo LAYT|Where is the milk?
Onde estão os ovos?|OHⁿD shtowⁿ ooz AW-voosh|Where are the eggs?
Tem pão sem glúten?|tayⁿ powⁿ sayⁿ GLOO-ten|Do you have gluten-free bread?
Estou só a ver, obrigado.|shtoh SAW uh VAYR, oh-bree-GAH-doo|I’m just looking, thanks.
Um saco, se faz favor.|ooⁿ SAH-koo, s’ fahsh fuh-VOHR|A bag, please.
Não tenho cartão.|nowⁿ TAY-nyoo kur-TOWⁿ|I don’t have a (loyalty) card.
Sem contribuinte.|sayⁿ kohⁿ-tree-BWEEⁿT|No tax number.
O talão, se faz favor.|oo tuh-LOWⁿ, s’ fahsh fuh-VOHR|The receipt, please.`,
o:`Tem cartão cliente?|tayⁿ kur-TOWⁿ klee-EⁿT|Do you have a loyalty card?
Quer contribuinte?|KEHR kohⁿ-tree-BWEEⁿT|Do you want your tax number on the receipt?
Precisa de saco?|pr’-SEE-zuh d’ SAH-koo|Do you need a bag?
Corredor cinco, à direita.|koo-RR’-DOHR SEEⁿ-koo, ah dee-RAY-tuh|Aisle five, on the right.`,
trap:'Na caixa, a dificuldade é ouvir, não falar. São três perguntas quase sempre: cartão, contribuinte, saco. Baralhe a ordem até o aluno responder sem pensar.',
som:'O «r» forte de «corredor» faz-se na garganta, como um «h» arranhado. O «r» fraco de «quero» é o «tt» americano de «better».',
cul:'«Quer contribuinte?» desarma qualquer estrangeiro. É o NIF na fatura. Quem não tem ou não quer diz só «não, obrigado».',
r:`T:Boa tarde. Tem cartão cliente?
A:Boa tarde. Não tenho cartão.|Greet. You don’t have the card.
T:Quer contribuinte?
A:Não, obrigado.|No tax number.
T:Precisa de saco?
A:Sim, um saco, se faz favor.|Yes, one bag.
T:São vinte e três e quarenta.
A:Com cartão, se faz favor.|You’re paying by card.
T:Aqui tem o talão. Boa tarde!
A:Obrigado, boa tarde!|Thank them and say goodbye.`,
m:'Use a staffed register, not self-checkout. Answer all the questions in Portuguese.'},
{t:'Mercado, padaria e talho',e:'Buy by weight, by the slice and by the piece',
d:`Queria meio quilo de tomates.|k’-REE-uh MAY-oo KEE-loo d’ too-MAH-t’sh|I’d like half a kilo of tomatoes.
Um quilo de laranjas.|ooⁿ KEE-loo d’ luh-RUHⁿ-zhush|A kilo of oranges.
Duzentos gramas de queijo.|doo-ZEⁿ-toozh GRUH-muzh d’ KAY-zhoo|200 grams of cheese.
Fatiado, se faz favor.|fuh-tee-AH-doo, s’ fahsh fuh-VOHR|Sliced, please.
Quatro pães.|KWAH-troo PYⁿSH|Four bread rolls.
Um bocadinho mais.|ooⁿ boo-kuh-DEE-nyoo MYSH|A little more.
Um bocadinho menos.|ooⁿ boo-kuh-DEE-nyoo MAY-noosh|A little less.
Está bom assim.|shtah BOHⁿ uh-SEEⁿ|That’s good like that.`,
o:`Quem está a seguir?|kayⁿ shtah uh s’-GEER|Who’s next?
Quantos quer?|KWUHⁿ-toosh KEHR|How many do you want?
Pode ser?|PAWD SAYR|Is that okay?
É para hoje?|eh puh-ruh OHZH|Is it for today? (how ripe you want it)`,
trap:'Um americano não tem noção de quilos. Dê âncoras: meio quilo é um pouco mais do que um «pound», e 100 gramas são umas poucas fatias de fiambre.',
som:'«ães» em pães: parece «pines» dito pelo nariz. Compare pão, singular, com pães, plural.',
cul:'No mercado, quem escolhe a fruta pode ser o vendedor. Antes de mexer, pergunte: «Posso escolher?». E há senhas: procure a máquina antes de se pôr na fila.',
r:`T:Quem está a seguir?
A:Sou eu. Bom dia!|It’s you. Say good morning.
T:Bom dia! Diga.
A:Queria meio quilo de tomates.|Half a kilo of tomatoes.
T:São para hoje?
A:Sim, para hoje.|Yes, for today.
T:Seiscentos gramas, pode ser?
A:Um bocadinho menos, se faz favor.|A little less.
T:E agora?
A:Está bom assim. Quanto é?|That’s good. Ask the price.`,
m:'Buy one thing by weight at a market or deli counter. Practice your number before your turn.'},
{t:'Apresentar-se',e:'Answer the five questions everyone asks a foreigner',
d:`Chamo-me Mike.|SHUH-moo-m’ Mike|My name is Mike.
Sou americano. / Sou americana.|soh uh-m’-ree-KUH-noo / soh uh-m’-ree-KUH-nuh|I’m American. (man / woman)
Sou do Texas.|soh doo TEK-sush|I’m from Texas.
Moro aqui há três meses.|MAW-roo uh-KEE ah trayzh MAY-z’sh|I’ve lived here for three months.
Gosto muito de Portugal.|GOHSH-too MWEEⁿ-too d’ poor-too-GAHL|I really like Portugal.
Sou reformado. / Sou reformada.|soh RR’-foor-MAH-doo / soh RR’-foor-MAH-duh|I’m retired. (man / woman)
Trabalho em casa.|truh-BAH-lyoo ayⁿ KAH-zuh|I work from home.
Muito prazer.|MWEEⁿ-too pruh-ZAYR|Nice to meet you.`,
o:`Como se chama?|KOH-moo s’ SHUH-muh|What’s your name? (polite)
De onde é?|d’ OHⁿD EH|Where are you from? (polite)
Está cá de férias?|shtah kah d’ FEH-ree-ush|Are you here on vacation?
Está a gostar?|shtah uh goosh-TAR|Are you enjoying it?
O que é que faz?|oo kee EH k’ FAHSH|What do you do?`,
trap:'Tu, você e o senhor. Regra de sobrevivência: verbo na terceira pessoa e sem pronome («De onde é?»). «Você» dito na cara pode soar rude a muita gente.',
som:'«lh» é o «lli» de million: trabalho, mulher, filho.',
cul:'«What do you do?» é o arranque de conversa americano. Cá pode soar a interrogatório. Comece pela terra, pela comida ou pelo bairro.',
r:`T:Olá! É o novo vizinho, não é?
A:Olá! Sim. Chamo-me Mike. Muito prazer.|Yes. Say your name. Nice to meet you.
T:Muito prazer, sou a Teresa. De onde é?
A:Sou americano, sou do Texas.|Say where you’re from (use your own state).
T:E está cá de férias?
A:Não, moro aqui há três meses.|No, you’ve lived here three months.
T:Ah! E está a gostar?
A:Sim, gosto muito de Portugal!|Yes, you like it a lot.`,
m:'Introduce yourself to one person you see often but have never talked to: a neighbor, a barista, a doorman.'},
{t:'Conversa de circunstância',e:'Chat for two minutes about nothing important',
d:`Tudo bem?|TOO-doo BAYⁿ|How are you? / All good?
Tudo, e consigo?|TOO-doo, ee kohⁿ-SEE-goo|All good, and you? (polite)
Tudo, e contigo?|TOO-doo, ee kohⁿ-TEE-goo|All good, and you? (friends)
Está muito calor hoje.|shtah MWEEⁿ-too kuh-LOHR OHZH|It’s very hot today.
Está frio.|shtah FREE-oo|It’s cold.
Pois é.|poyz EH|Yeah, that’s right.
A sério?|uh SEH-ree-oo|Really?
Que giro!|k’ ZHEE-roo|How nice! / How cute!
Bom fim de semana!|bohⁿ feeⁿ d’ s’-MUH-nuh|Have a good weekend!`,
o:`Então, como é que vai isso?|eⁿ-TOWⁿ, KOH-moo EH k’ vy EE-soo|So, how’s it going?
Vai-se andando.|vy-s’ uhⁿ-DUHⁿ-doo|Getting by. (a very normal answer)
Este tempo está maluco.|aysht TEⁿ-poo shtah muh-LOO-koo|This weather is crazy.
Igualmente.|ee-gwal-MEⁿT|Same to you.`,
trap:'O aluno quer ser fluente, mas basta-lhe reagir. «Pois é», «a sério?» e «que giro!» mantêm a conversa viva, mesmo sem perceber tudo.',
som:'«j» e «g» antes de e/i valem o «s» de measure: hoje, giro, igreja. Nunca o «j» de juice.',
cul:'O americano responde «Great!» por reflexo. Cá, «vai-se andando» é normal e não é pedido de ajuda. O entusiasmo constante pode parecer pouco sincero.',
r:`T:Boa tarde! Então, tudo bem?
A:Tudo, e consigo?|All good, and you? (polite)
T:Vai-se andando. Que calor, hã?
A:Pois é, está muito calor hoje.|Agree. It’s very hot today.
T:E amanhã vai chover, imagine!
A:A sério?|Really?
T:É verdade! Olhe, bom fim de semana!
A:Obrigado, igualmente!|Thanks, same to you.`,
m:'Use “pois é” three times in real life. Notice how people keep talking to you.'},
{t:'Almoçar fora',e:'Get a table, understand the menu and say what you can’t eat',
d:`Uma mesa para dois, se faz favor.|OO-muh MAY-zuh puh-ruh DOYSH, s’ fahsh fuh-VOHR|A table for two, please.
Tenho uma reserva.|TAY-nyoo OO-muh RR’-ZEHR-vuh|I have a reservation.
Qual é o prato do dia?|KWAHL EH oo PRAH-too doo DEE-uh|What’s today’s special?
O que é que recomenda?|oo kee EH k’ RR’-koo-MEⁿ-duh|What do you recommend?
Não como carne.|nowⁿ KOH-moo KARN|I don’t eat meat.
Sou alérgico a marisco. / Sou alérgica a marisco.|soh uh-LEHR-zhee-koo uh muh-REESH-koo / soh uh-LEHR-zhee-kuh uh muh-REESH-koo|I’m allergic to shellfish. (man / woman)
Uma garrafa de água sem gás.|OO-muh guh-RRAH-fuh D’AH-gwuh sayⁿ GAHSH|A bottle of still water.
Estava muito bom!|SHTAH-vuh MWEEⁿ-too BOHⁿ|It was very good!`,
o:`Já escolheram?|ZHAH shkoo-LYAY-rowⁿ|Have you decided? (to a group)
E para beber?|ee puh-ruh b’-BAYR|And to drink?
Fresca ou natural?|FRAYSH-kuh oh nuh-too-RAHL|Chilled or room temperature?
Querem sobremesa?|KEH-rayⁿ soo-br’-MAY-zuh|Would you like dessert?`,
trap:'«Natural» na água quer dizer à temperatura ambiente. E «carne» para muita gente não inclui fiambre ou chouriço: quem é vegetariano tem de o dizer.',
som:'«rr» em garrafa: garganta. Se sair «garafa», percebe-se. Não pare a conversa por isso.',
cul:'Pão, azeitonas e queijo que chegam sem ninguém pedir são o couvert e, se forem comidos, pagam-se. Quem não quer diz «pode levar, obrigado». Em alergias graves, confirme sempre com a cozinha e, se for preciso, por escrito.',
r:`T:Boa tarde! São quantos?
A:Boa tarde. Uma mesa para dois, se faz favor.|A table for two.
T:Venham comigo. Já escolheram?
A:Qual é o prato do dia?|Ask for today’s special.
T:Temos arroz de marisco e bitoque.
A:Sou alérgico a marisco. O que é o bitoque?|You’re allergic to shellfish. Ask what the other one is.
T:É um bife com ovo, batatas fritas e arroz.
A:Muito bem, queria o bitoque.|Good, you’d like that.
T:E para beber?
A:Uma garrafa de água sem gás.|A bottle of still water.`,
m:'Have a “prato do dia” lunch where the staff speaks mostly Portuguese. Read the menu out loud before ordering.'},
{t:'Na rua e nos transportes',e:'Ask the way and understand the answer',
d:`Desculpe, onde é a farmácia?|d’sh-KOOLP, OHⁿD eh uh fur-MAH-syuh|Excuse me, where is the pharmacy?
Como é que vou para a estação?|KOH-moo EH k’ voh prah shtuh-SOWⁿ|How do I get to the station?
É longe?|eh LOHⁿZH|Is it far?
Dá para ir a pé?|DAH puh-ruh EER uh PEH|Can I walk there?
Um bilhete para Lisboa.|ooⁿ bee-LYAYT puh-ruh leezh-BOH-uh|A ticket to Lisbon.
Ida e volta.|EE-duh ee VAWL-tuh|Round trip.
A que horas é o próximo?|uh kee AW-ruz EH oo PRAW-see-moo|What time is the next one?
Este autocarro vai para o centro?|aysht ow-too-KAH-RRoo vy praw SEⁿ-troo|Does this bus go downtown?`,
o:`Vire à direita.|VEER ah dee-RAY-tuh|Turn right.
Vire à esquerda.|VEER ah SHKAYR-duh|Turn left.
Sempre em frente.|SEⁿ-pr’ ayⁿ FREⁿT|Straight ahead.
É já ali.|eh ZHAH uh-LEE|It’s right over there.`,
trap:'«Direita» (right) e «direito» (straight, em «sempre a direito») confundem toda a gente. Ensine «sempre em frente» para dizer, mas avise que pode ouvir a outra.',
som:'«e» inicial antes de «s» quase desaparece: estação, esquerda, escola. Soa a «shtação».',
cul:'«É já ali» pode ser cinco minutos ou meia hora. Ensine o aluno a insistir: «Quantos minutos a pé?». E «autocarro», não «ônibus».',
r:`A:Desculpe, onde é a estação?|Stop someone. Ask where the station is.
T:A estação? É sempre em frente e depois vire à esquerda.
A:Desculpe, pode repetir mais devagar?|Ask to repeat, slower.
T:Sempre em frente… e depois à esquerda.
A:Em frente e à esquerda. É longe?|Repeat it back. Ask if it’s far.
T:Não, é já ali!
A:Dá para ir a pé?|Ask if you can walk.
T:Dá, dá. Dez minutos.
A:Muito obrigado!|Thank them.`,
m:'Ask someone for directions to a place you already know. You know the answer, so just listen.'},
{t:'Combinar um café',e:'Invite, accept, say no kindly and set a time',
d:`Queres ir tomar um café?|KEH-r’z eer too-MAR ooⁿ kuh-FEH|Want to go get a coffee? (friends)
Quando é que podes?|KWUHⁿ-doo EH k’ PAW-d’sh|When can you?
Pode ser amanhã?|PAWD sayr ah-muh-NYUHⁿ|Does tomorrow work?
Às três da tarde.|ahsh TRAYZH duh TARD|At three in the afternoon.
Está combinado!|shtah kohⁿ-bee-NAH-doo|It’s a deal!
Hoje não posso.|OHZH nowⁿ PAW-soo|I can’t today.
Fica para a próxima.|FEE-kuh prah PRAW-see-muh|Next time, then.
Qual é o teu número?|KWAHL EH oo TAY-oo NOO-m’-roo|What’s your number? (friends)`,
o:`A que horas?|uh kee AW-rush|What time?
Dá-te jeito no sábado?|DAH-t’ ZHAY-too noo SAH-buh-doo|Does Saturday suit you?
Depois combinamos.|d’-POYSH kohⁿ-bee-NUH-moosh|We’ll set something up later. (often vague)
Aparece lá em casa!|uh-puh-REHS LAH ayⁿ KAH-zuh|Come by our place!`,
trap:'Primeira aula com «tu». Não ensine a tabela de verbos: ensine queres e podes, e diga que o «-s» final é a marca do tratamento por tu.',
som:'Vogal aberta e fechada: «avó» (grandma) e «avô» (grandpa). Só muda a abertura da boca.',
cul:'«Depois combinamos» e «aparece lá em casa» são simpatia, nem sempre convite. O sinal de que é a sério é haver dia e hora.',
r:`A:Olá, Ana! Tudo bem?|Greet your friend.
T:Tudo! E contigo?
A:Tudo. Queres ir tomar um café?|All good. Invite her for coffee.
T:Boa ideia! Quando?
A:Pode ser amanhã?|Suggest tomorrow.
T:Amanhã não posso. Dá-te jeito no sábado?
A:Sim! A que horas?|Yes. Ask what time.
T:Às quatro da tarde?
A:Às quatro. Está combinado!|Confirm the time. It’s a deal.`,
m:'Invite someone for coffee in Portuguese, by message or in person. Agree on a day and a time.'},
{t:'Quando corre mal',e:'Handle the pharmacy, a mistake or an emergency',
d:`Preciso de ajuda.|pr’-SEE-zoo d’ uh-ZHOO-duh|I need help.
Dói-me a cabeça.|DOY-m’ uh kuh-BAY-suh|My head hurts.
Dói-me aqui.|DOY-m’ uh-KEE|It hurts here.
Tem alguma coisa para a tosse?|tayⁿ al-GOO-muh KOY-zuh prah TAWSS|Do you have something for a cough?
Há um engano na conta.|AH ooⁿ eⁿ-GUH-noo nuh KOHⁿ-tuh|There’s a mistake on the check.
Isto não funciona.|EESH-too nowⁿ fooⁿ-see-OH-nuh|This doesn’t work.
Queria trocar isto.|k’-REE-uh troo-KAR EESH-too|I’d like to exchange this.
Perdi a carteira.|p’r-DEE uh kur-TAY-ruh|I lost my wallet.
Chame uma ambulância!|SHUHM OO-muh uhⁿ-boo-LUHⁿ-syuh|Call an ambulance!`,
o:`O que se passa?|oo k’ s’ PAH-suh|What’s going on?
Tem febre?|tayⁿ FEB-r’|Do you have a fever?
É alérgico a alguma coisa? / É alérgica a alguma coisa?|eh uh-LEHR-zhee-koo uh al-GOO-muh KOY-zuh / eh uh-LEHR-zhee-kuh uh al-GOO-muh KOY-zuh|Are you allergic to anything? (to a man / to a woman)
Tem o talão?|tayⁿ oo tuh-LOWⁿ|Do you have the receipt?`,
trap:'«Dói-me a cabeça» funciona ao contrário do inglês: a cabeça é que dói. Ensine como bloco: «dói-me» e apontar resolve quase tudo.',
som:'«ói» de dói: igual ao «oy» de boy, mas com a boca mais aberta.',
cul:'O número de emergência é o 112, não o 911. A farmácia é o primeiro sítio para queixas ligeiras: tem cruz verde e há sempre uma de serviço à noite.',
r:`T:Boa tarde. O que se passa?
A:Boa tarde. Dói-me a cabeça.|Greet. Your head hurts.
T:Tem febre?
A:Não, não tenho febre.|No, no fever.
T:É alérgico a alguma coisa?
A:Não. Desculpe, pode falar mais devagar?|No. Ask to slow down.
T:Claro. Toma algum medicamento?
A:Não percebo. Pode escrever?|You don’t understand. Ask to write it down.
T:Com certeza. Aqui está.
A:Muito obrigado pela ajuda.|Thank them for the help.`,
m:'Save 112 in your phone. Then spend a full Saturday morning in Portuguese: coffee, one errand, one conversation.'}];
