/* Textos das aulas na outra língua, pela mesma ordem de aulas.js.
   ep, mp: objetivo e missão em português. t, trap, som, cul: título e notas em inglês, para o aluno.
   T: tradução das falas da outra pessoa na encenação. */
const TR=[
{ep:'Cumprimentar, agradecer e pedir que continuem a falar português',mp:'Dizer «bom dia» ou «boa tarde» a cinco pessoas esta semana: um vizinho, a pessoa da caixa, um empregado de mesa, quem for.',
t:'First words',trap:'You will want to pronounce every vowel. In Portugal half of them vanish: “desculpe” sounds like “dshkulp”. Listen first, and look at the spelling after.',
som:'The “ão” in não. Say “now” through your nose, and never let your tongue touch for the “n”. Pinch your nose while you say it: if you feel a buzz, you’ve got it.',
cul:'Walking into a café or a shop without a “bom dia” comes across as rude. Back home a greeting is optional. Here it’s how you open the conversation.',
T:['Good morning!','So, how are you? Would you like anything?','','Sure! Would… you… like… anything?']},
{ep:'Pedir o café que realmente quer',mp:'Pedir um café só em português. Se mudarem para inglês, responder em português na mesma.',
t:'A coffee, please',trap:'“Eu quero” is the literal “I want”, and it sounds blunt. Use “queria” (“I’d like”) every time. Learn it as one block and don’t worry about the grammar.',
som:'Just the rhythm today: queria has one strong beat, k’-REE-uh. The first “e” almost disappears.',
cul:'“Um café” is a small espresso. If you want something closer to a mug of coffee, ask for an “abatanado”. In Lisbon you’ll also hear “bica” for an espresso.',
T:['Good afternoon! What will it be?','Is it for here?','With sugar?','Anything else?']},
{ep:'Perceber o preço à primeira',mp:'Ouvir três preços sem olhar para o visor da caixa. Depois confirmar se acertou.',
t:'Numbers and prices',trap:'Três and treze, seis and dezasseis, sessenta and setenta: drill these pairs. Mixing up 60 and 70 costs you money.',
som:'A final “s” sounds like “sh”: dois, três, seis. Before a vowel it turns into “z”: três euros is “trayz-AY-oo-roosh”. Before a voiced consonant it becomes “zh”: três meses.',
cul:'Prices use a comma: 3,50 €. The sales tax is already in the price on the tag, so what you see is what you pay.',
T:['Good afternoon, go ahead.','It’s sixteen ninety.','Sixteen euros and ninety cents.','You’re welcome. See you!']},
{ep:'Apontar, pedir, sentar-se e pagar a conta',mp:'Pedir uma coisa que nunca provou com «O que é isto?». Contar ao professor o que era.',
t:'At the pastry shop',trap:'“Banheiro” and “suco” come from Brazilian Portuguese apps. People will understand you, but here it’s “casa de banho” and “sumo”.',
som:'“nh” is the “ny” in canyon: banho, dinheiro. You already make this sound. You just need to spot it.',
cul:'The check won’t come until you ask. That isn’t bad service: rushing you would be the rude thing. Tips are optional and small.',
T:['Good morning! What can I get you?','It’s a “pão de Deus”. It’s sweet, with coconut.','Very good. You can sit down.','That’s five twenty.','We only take cash.']},
{ep:'Passar na caixa sem entrar em pânico',mp:'Usar uma caixa com pessoa, não a automática. Responder a todas as perguntas em português.',
t:'At the supermarket',trap:'At the register the hard part is listening, not talking. It’s nearly always the same three questions: loyalty card, tax number, bag. Practice them in any order.',
som:'The strong “r” in corredor comes from the throat, like a raspy “h”. The soft “r” in quero is the American “tt” in “better”.',
cul:'“Quer contribuinte?” throws every foreigner. They’re asking if you want your tax number (NIF) on the receipt. If you don’t have one or don’t want it, say “não, obrigado”.',
T:['Good afternoon. Do you have a loyalty card?','Do you want your tax number on it?','Do you need a bag?','That’s twenty-three forty.','Here’s your receipt. Have a good afternoon!']},
{ep:'Comprar a peso, à fatia e à unidade',mp:'Comprar uma coisa a peso no mercado ou ao balcão. Treinar a quantidade antes de chegar a vez.',
t:'Market, bakery and butcher',trap:'Think in kilos. Half a kilo is a little more than a pound, and 100 grams is just a few slices of ham.',
som:'The “ães” in pães sounds like “pines” said through your nose. Compare pão (one) with pães (several).',
cul:'At the market the seller may be the one who picks the fruit. Before you touch it, ask “Posso escolher?” (“May I choose?”). Counters often use numbered tickets, so look for the machine before you line up.',
T:['Who’s next?','Good morning! Go ahead.','Are they for today?','Six hundred grams, is that okay?','And now?']},
{ep:'Responder às cinco perguntas que todos fazem a um estrangeiro',mp:'Apresentar-se a alguém que vê muitas vezes e com quem nunca falou: um vizinho, um empregado de café, um porteiro.',
t:'Introducing yourself',trap:'Tu, você or o senhor? Survival rule: use the polite verb and skip the pronoun (“De onde é?”). Calling someone “você” to their face can sound rude to many people.',
som:'“lh” is the “lli” in million: trabalho, mulher, filho.',
cul:'“What do you do?” is a normal opener in the US. Here it can feel like an interrogation. Start with hometowns, food or the neighborhood.',
T:['Hi! You’re the new neighbor, aren’t you?','Nice to meet you, I’m Teresa. Where are you from?','And are you here on vacation?','Ah! And are you enjoying it?']},
{ep:'Conversar dois minutos sobre nada de importante',mp:'Usar «pois é» três vezes na vida real. Reparar como as pessoas continuam a falar.',
t:'Small talk',trap:'You don’t need to be fluent, you need to react. “Pois é”, “a sério?” and “que giro!” keep a conversation going even when you miss half of it.',
som:'“j”, and “g” before e or i, are the “s” in measure: hoje, giro, igreja. Never the “j” in juice.',
cul:'You’d answer “Great!” by reflex. Here “vai-se andando” (“getting by”) is a perfectly normal answer, not a cry for help. Constant enthusiasm can come across as insincere.',
T:['Good afternoon! So, how are you?','Getting by. Hot, isn’t it?','And it’s going to rain tomorrow, imagine that!','It’s true! Well, have a good weekend!']},
{ep:'Arranjar mesa, perceber a ementa e dizer o que não pode comer',mp:'Almoçar um prato do dia num sítio onde se fale sobretudo português. Ler a ementa em voz alta antes de pedir.',
t:'Eating out',trap:'“Natural” water means room temperature. And for many people “carne” doesn’t include ham or chouriço, so if you’re vegetarian, say so.',
som:'“rr” in garrafa comes from the throat. If it comes out soft, people will still understand. Keep going.',
cul:'Bread, olives and cheese that arrive without you ordering them are the “couvert”, and you pay for what you eat. If you don’t want them, say “pode levar, obrigado”. With a serious allergy, always confirm with the kitchen, in writing if you need to.',
T:['Good afternoon! How many are you?','Come with me. Have you decided?','We have seafood rice and bitoque.','It’s a steak with an egg, fries and rice.','And to drink?']},
{ep:'Perguntar o caminho e perceber a resposta',mp:'Perguntar o caminho para um sítio que já conhece. Como sabe a resposta, é só ouvir.',
t:'Getting around',trap:'“Direita” is right, but “sempre a direito” is straight ahead. Say “sempre em frente” yourself, and be ready to hear the other one.',
som:'An “e” before an “s” at the start of a word almost disappears: estação, esquerda, escola. So estação sounds like “shtuh-SOWⁿ”.',
cul:'“É já ali” (“it’s right there”) can mean five minutes or half an hour. Follow up with “Quantos minutos a pé?” (“How many minutes on foot?”). And a bus is “autocarro”, not “ônibus”.',
T:['The station? It’s straight ahead, then turn left.','Straight ahead… and then left.','No, it’s right over there!','You can, sure. Ten minutes.']},
{ep:'Convidar, aceitar, recusar com jeito e marcar hora',mp:'Convidar alguém para um café em português, por mensagem ou pessoalmente. Combinar dia e hora.',
t:'Making plans',trap:'This is the first lesson with “tu”, the form for friends. Skip the verb tables: learn queres and podes, and remember that the final “-s” is the friendly form.',
som:'Open and closed vowels change the meaning: avó (grandma, uh-VAW) and avô (grandpa, uh-VOH).',
cul:'“Depois combinamos” and “aparece lá em casa” are friendly, but not always real invitations. It’s real when there’s a day and a time.',
T:['All good! And you?','Good idea! When?','I can’t tomorrow. Does Saturday suit you?','At four in the afternoon?']},
{ep:'Desenrascar-se na farmácia, num engano ou numa emergência',mp:'Guardar o 112 no telemóvel. Depois passar uma manhã de sábado em português: café, um recado, uma conversa.',
t:'When things go wrong',trap:'“Dói-me a cabeça” works backwards from English: literally, “the head hurts me”. Learn “dói-me” as a block, then point. That covers most situations.',
som:'The “ói” in dói is the “oy” in boy, with your mouth more open.',
cul:'The emergency number is 112, not 911. For minor complaints, try a pharmacy first: look for the green cross. There is always one on duty at night.',
T:['Good afternoon. What’s the matter?','Do you have a fever?','Are you allergic to anything?','Sure. Are you taking any medication?','Of course. Here you are.']}];

/* Modos de dizer: frase | o que diz à letra. Frases fora desta lista traduzem-se palavra a palavra.
   Um «=» no início marca uma nota em vez de tradução à letra: = português = inglês. */
const LIT=Object.fromEntries(`Olá, bom dia.|Hello, good day.
Se faz favor.|If you do a favor.
Obrigado. / Obrigada.|Obliged.
Estou a aprender português.|I am at to-learn Portuguese.
Bom dia, diga.|Good day, say.
De nada.|Of nothing.
Até logo.|Until later.
Queria um café, se faz favor.|I wanted a coffee, if you do a favor.
Um abatanado.|=É o nome da bebida, não se traduz.=It’s the name of the drink. There is no English word for it.
Uma meia de leite.|A half of milk.
Um galão.|=É o nome da bebida. A palavra também quer dizer «gallon».=It’s the name of the drink. The word also means “gallon”.
Para levar.|For to-take.
É só isso.|It is only that.
Mais alguma coisa?|More some thing?
É para tomar aqui?|Is it for to-take here?
São três euros e cinquenta.|They are three euros and fifty.
São doze e noventa.|They are twelve and ninety.
Não tem mais pequeno?|Don’t you have more small?
Queria um pastel de nata.|I wanted a pastry of cream.
Uma tosta mista.|A mixed toast.
Um sumo de laranja natural.|A natural juice of orange.
Queria este, se faz favor.|I wanted this one, if you do a favor.
A conta, se faz favor.|The bill, if you do a favor.
Onde é a casa de banho?|Where is the house of bath?
Vai pagar em dinheiro?|Are you going to pay in money?
Só aceitamos dinheiro.|We only accept money.
Estou só a ver, obrigado.|I am only at to-see, obliged.
Um saco, se faz favor.|A bag, if you do a favor.
Sem contribuinte.|Without taxpayer.
O talão, se faz favor.|The receipt, if you do a favor.
Quer contribuinte?|Do you want taxpayer?
Queria meio quilo de tomates.|I wanted half kilo of tomatoes.
Fatiado, se faz favor.|Sliced, if you do a favor.
Quatro pães.|Four breads.
Um bocadinho mais.|A little mouthful more.
Um bocadinho menos.|A little mouthful less.
Quem está a seguir?|Who is at to-follow?
Pode ser?|Can it be?
Chamo-me Mike.|I call myself Mike.
Moro aqui há três meses.|I live here there-are three months.
Gosto muito de Portugal.|I like much of Portugal.
Muito prazer.|Much pleasure.
Como se chama?|How do you call yourself?
Está a gostar?|Are you at to-like?
O que é que faz?|What is it that you do?
Tudo bem?|All well?
Tudo, e consigo?|All, and with you?
Tudo, e contigo?|All, and with you?
Está muito calor hoje.|It is much heat today.
Pois é.|So it is.
A sério?|At serious?
Que giro!|What cute!
Bom fim de semana!|Good end of week!
Então, como é que vai isso?|So, how is it that that goes?
Vai-se andando.|One goes walking.
Igualmente.|Equally.
Uma mesa para dois, se faz favor.|A table for two, if you do a favor.
Qual é o prato do dia?|Which is the plate of the day?
O que é que recomenda?|What is it that you recommend?
Uma garrafa de água sem gás.|A bottle of water without gas.
Já escolheram?|Already you chose?
Fresca ou natural?|Fresh or natural?
Como é que vou para a estação?|How is it that I go to the station?
Dá para ir a pé?|Does it give for to-go on foot?
Ida e volta.|Going and return.
Sempre em frente.|Always in front.
É já ali.|It is already there.
Queres ir tomar um café?|Do you want to go take a coffee?
Quando é que podes?|When is it that you can?
Está combinado!|It is arranged!
Fica para a próxima.|It stays for the next one.
Dá-te jeito no sábado?|Does it give you handiness on Saturday?
Depois combinamos.|After, we arrange.
Aparece lá em casa!|Appear there at home!
Dói-me a cabeça.|The head hurts me.
Queria trocar isto.|I wanted to exchange this.
O que se passa?|What passes itself?`.split('\n').map(x=>x.split('|')));
