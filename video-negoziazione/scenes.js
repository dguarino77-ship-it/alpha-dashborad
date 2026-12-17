/* Sceneggiatura dati – unica fonte per il player video e per il copione.
   Convenzioni in "say":
   - testo normale  = voce narrante
   - "V: ..."       = Venditore
   - "C: ..."       = Compratore
   - "[pausa N]"    = silenzio di N secondi (con timer a schermo)
*/
window.SCENES = [
/* ============================ INTRODUZIONE ============================ */
{ ch:"Introduzione", shot:"Sala riunioni moderna al tramonto. Dolly-in lento verso i due volti. Sul tavolo documenti e una proposta da 12.000 €.",
  viz:{kind:"table", paper:"PROPOSTA\n12.000 €", mood:{V:"neutral",C:"neutral"}},
  say:[
  "Ogni giorno negoziamo.",
  "Quando compriamo un'automobile, chiediamo un aumento, stipuliamo un contratto o cerchiamo di ottenere un accordo.",
  "Ma c'è una differenza enorme tra negoziare e subire una trattativa.",
  "Oggi imparerai tredici tecniche che possono cambiare il modo in cui affronti qualsiasi negoziazione."
]},
{ ch:"Introduzione", shot:"Titolo 3D che emerge dal buio con riflessi dorati.",
  viz:{kind:"title3d", text:"13 TECNICHE DI NEGOZIAZIONE", sub:"Come ottenere ciò che vuoi senza essere manipolato"},
  say:[
  "Per ogni tecnica vedremo cosa significa, un esempio concreto, i numeri che ci stanno dietro, quando usarla, quando evitarla e l'errore più comune.",
  "Una premessa importante: nessuna di queste tecniche è una formula infallibile.",
  "Sono strumenti. Funzionano solo se li adatti alla situazione e li usi con onestà."
]},
{ ch:"Introduzione", shot:"Tre carte 3D che ruotano in sequenza.",
  viz:{kind:"concept", title:"Le tre cifre da preparare PRIMA di ogni trattativa", points:[
    ["🎯","Obiettivo","Il risultato realistico che vuoi ottenere."],
    ["🚪","Limite (walkaway)","Oltre questo punto ti alzi e te ne vai."],
    ["🔀","Alternativa migliore","Cosa fai se l'accordo non si chiude (in inglese BATNA)."]], at:[1,2,3]},
  say:[
  "Prima di cominciare, tre parole che useremo in tutto il corso.",
  "L'obiettivo: il risultato realistico che vuoi ottenere.",
  "Il limite, o punto di uscita: la cifra oltre la quale preferisci rinunciare.",
  "E la tua alternativa migliore, cioè cosa farai se l'accordo non si chiude. Gli esperti la chiamano BATNA.",
  "Useremo sempre lo stesso esempio: un'auto usata in vendita a dodicimila euro. Il compratore vorrebbe chiudere a diecimila e non può superare diecimilacinquecento."
]},

/* ============================ 1. OFFERTA AL RIBASSO ============================ */
{ ch:"1 · Offerta al ribasso", viz:{kind:"techTitle", n:1, name:"Offerta al ribasso", tag:"Bassa, ma difendibile"},
  say:["Tecnica numero uno: l'offerta al ribasso."]},
{ ch:"1 · Offerta al ribasso", shot:"Scala prezzi verticale: i marcatori scendono uno alla volta.",
  viz:{kind:"ladder", min:8000, max:12500, marks:[
    {v:12000,label:"Richiesta venditore",tone:"seller"},
    {v:11200,label:"Annunci simili – massimo",tone:"market"},
    {v:10300,label:"Annunci simili – minimo",tone:"market"},
    {v:10000,label:"Obiettivo compratore",tone:"target"},
    {v:9500,label:"Prima offerta credibile",tone:"buyer"},
    {v:9000,label:"Ancora difendibile",tone:"buyer"}]},
  say:[
  "Consiste nell'aprire con una cifra più bassa di quella che sei disposto a pagare.",
  "Il motivo è semplice: in quasi ogni trattativa le parti si vengono incontro. Se apri già al tuo obiettivo, ogni concessione ti porterà sopra.",
  "Aprire più in basso ti lascia spazio di manovra.",
  "Ma attenzione: bassa, non ridicola. Un'offerta credibile si appoggia su dati verificabili."
]},
{ ch:"1 · Offerta al ribasso", shot:"Formula al centro, i numeri si compongono uno alla volta.",
  viz:{kind:"formula", title:"Come costruire una prima offerta credibile", lines:[
    {t:"Prima offerta ≈ valore di mercato più basso − costi documentati", n:"La logica"},
    {t:"10.300 € − 800 € = 9.500 €", n:"Annuncio simile più economico, meno gomme e tagliando"},
    {t:"Fascia credibile: 9.000 € – 9.500 €", n:"Bassa, ma spiegabile con i dati"},
    {t:"7.000 € ✗", n:"Nessun dato la giustifica: rischi che l'altro chiuda la conversazione", bad:true}]},
  say:[
  "Ecco come si costruisce. Parti dal prezzo più basso di auto davvero simili, in questo esempio diecimilatrecento euro.",
  "Togli i costi che puoi documentare: gomme da cambiare e tagliando scaduto, circa ottocento euro.",
  "Ottieni novemilacinquecento euro. Una prima offerta tra novemila e novemilacinquecento è bassa, ma difendibile.",
  "Settemila euro, invece, non ha alcuna base. Non sembra una trattativa: sembra una provocazione."
]},
{ ch:"1 · Offerta al ribasso", shot:"Campo/controcampo, primo piano del compratore mentre mostra il telefono con gli annunci.",
  viz:{kind:"table", paper:"ANNUNCI\n10.300 – 11.200 €", mood:{V:"neutral",C:"calm"}},
  say:[
  "V: Chiedo dodicimila euro. È tenuta molto bene.",
  "C: Ho confrontato una ventina di annunci: auto simili sono tra diecimilatrecento e undicimiladuecento euro. Questa ha le gomme da cambiare e il tagliando scaduto, circa ottocento euro di spese. Posso offrire novemilatrecento.",
  "V: Novemilatrecento è basso.",
  "C: Capisco. Le mostro gli annunci su cui mi baso, così ragioniamo sugli stessi dati."
]},
{ ch:"1 · Offerta al ribasso", viz:{kind:"cards",
  when:["Il prezzo è trattabile (auto usate, immobili, forniture)","Esistono riferimenti di mercato che puoi mostrare"],
  not:["Prezzi fissi o listini non negoziabili","Il prezzo richiesto è già sotto mercato","Relazioni delicate dove un'offerta aggressiva offende"],
  err:"Un'offerta così bassa da far chiudere la trattativa prima ancora che inizi."},
  say:[
  "Quando usarla: quando il prezzo è trattabile e hai dati da mostrare.",
  "Quando non usarla: con prezzi fissi, quando il prezzo è già sotto mercato, o quando la relazione conta più di qualche euro.",
  "L'errore più comune: esagerare. Un'offerta senza giustificazione non apre la trattativa, la chiude."
]},

/* ============================ 2. WALKAWAY ============================ */
{ ch:"2 · Walkaway", viz:{kind:"techTitle", n:2, name:"Walkaway", tag:"Sapere quando alzarsi dal tavolo"},
  say:["Tecnica numero due: il walkaway, cioè la capacità di andarsene."]},
{ ch:"2 · Walkaway", shot:"Una porta luminosa si apre dietro il compratore: rappresenta l'alternativa.",
  viz:{kind:"formula", title:"Il punto di uscita si calcola prima, non durante", lines:[
    {t:"Punto di uscita = il più basso tra Budget e Costo della migliore alternativa", n:"La regola"},
    {t:"Budget = 10.500 €", n:"Quanto puoi davvero spendere"},
    {t:"Alternativa: auto simile 10.300 € + tagliando 200 € = 10.500 €", n:"Il costo effettivo dell'alternativa"},
    {t:"Punto di uscita = 10.500 €", n:"Sopra questa cifra, l'accordo ti conviene meno dell'alternativa"},
    {t:"Se l'alternativa costasse 9.900 + 200 = 10.100 € → uscita a 10.100 €", n:"Un'alternativa migliore abbassa il tuo limite"}]},
  say:[
  "Il walkaway è il punto oltre il quale preferisci rinunciare all'accordo.",
  "Si calcola prima di sedersi al tavolo, a mente fredda. La regola: il punto di uscita è il valore più basso tra il tuo budget e il costo reale della tua migliore alternativa.",
  "Nel nostro esempio il budget è diecimilacinquecento euro. L'alternativa è un'auto simile a diecimilatrecento, più duecento euro di tagliando: anche lei costa diecimilacinquecento.",
  "Quindi il punto di uscita è diecimilacinquecento euro.",
  "Nota: se l'alternativa costasse meno, per esempio diecimilacento euro, il limite scenderebbe a diecimilacento. Più forte è la tua alternativa, più forte è la tua posizione."
]},
{ ch:"2 · Walkaway", viz:{kind:"table", mood:{V:"firm",C:"calm"}},
  say:[
  "V: Sotto gli undicimila non scendo.",
  "C: La ringrazio, capisco la sua posizione. Per me undicimila è oltre il limite, e ho un'alternativa concreta.",
  "C: Le lascio il mio numero: se cambia idea, mi farebbe piacere sentirla.",
  "Nessuna minaccia, nessuna scenata. Solo un limite chiaro, detto con rispetto."
]},
{ ch:"2 · Walkaway", viz:{kind:"cards",
  when:["Sempre, come preparazione","Quando hai un'alternativa reale e verificata"],
  not:["Come minaccia, se non sei davvero pronto ad andartene","Se non hai calcolato il costo dell'alternativa"],
  err:"Decidere il limite durante la trattativa, sotto l'effetto delle emozioni o della fretta."},
  say:[
  "Usala sempre come preparazione, e soprattutto quando hai un'alternativa reale.",
  "Non usarla come bluff: se dici che te ne vai, devi essere pronto a farlo davvero.",
  "L'errore più comune è decidere il limite al momento, quando sei emotivamente coinvolto. Scrivilo prima."
]},

/* ============================ 3. AUTORITÀ SUPERIORE ============================ */
{ ch:"3 · Autorità superiore", viz:{kind:"techTitle", n:3, name:"Autorità superiore", tag:"Quando la decisione non è solo tua"},
  say:["Tecnica numero tre: l'autorità superiore."]},
{ ch:"3 · Autorità superiore", shot:"Split screen: a sinistra un orologio che corre, a destra un calendario sereno.",
  viz:{kind:"compare",
    a:{title:"Decisione sotto pressione", text:"«Deve decidere adesso.»\nPochi minuti, nessuna verifica, rischio di accettare troppo.", bad:true},
    b:{title:"Decisione condivisa e reale", text:"«Ne parlo con mia moglie, le rispondo entro domani.»\nTempo per controllare i dati e il limite."}},
  say:[
  "Consiste nel far presente che la decisione finale coinvolge un'altra persona: un socio, un responsabile, il partner con cui condividi la spesa.",
  "Serve a togliere pressione e a guadagnare tempo per riflettere.",
  "Ma c'è una regola non negoziabile: usala solo se è vera. Un'autorità inventata è una bugia, e se viene scoperta distrugge la fiducia."
]},
{ ch:"3 · Autorità superiore", viz:{kind:"table", mood:{V:"neutral",C:"calm"}},
  say:[
  "C: La cifra è vicina a quello che pensavo, ma l'auto la useremo in due. Decido con mia moglie e le rispondo entro domani alle dieci.",
  "V: Va bene, nessun problema.",
  "E se è l'altra parte a usarla? Ecco come difendersi.",
  "V: Devo sentire il titolare.",
  "C: Certo. Secondo lei, cosa accetterebbe il titolare? Possiamo chiamarlo adesso, così decidiamo insieme."
]},
{ ch:"3 · Autorità superiore", viz:{kind:"cards",
  when:["La decisione è davvero condivisa","Ti serve tempo per verificare dati o alternative"],
  not:["Se decidi da solo: sarebbe una falsa autorità","Per chiedere nuove concessioni dopo aver già detto sì"],
  err:"Usare «il mio capo vuole altri 500 €» dopo l'accordo. È una scorrettezza che rompe la fiducia."},
  say:[
  "Usala quando la decisione è davvero condivisa o quando ti serve tempo per verificare.",
  "Non usarla se decidi da solo, e mai per riaprire un accordo già fatto.",
  "L'errore più comune: chiedere altri soldi dopo aver detto sì, nascondendosi dietro un capo. È una pratica scorretta, e chi la subisce se ne ricorda."
]},

/* ============================ 4. ANCORAGGIO ============================ */
{ ch:"4 · Ancoraggio", viz:{kind:"techTitle", n:4, name:"Ancoraggio", tag:"Il primo numero pesa più degli altri"},
  say:["Tecnica numero quattro: l'ancoraggio."]},
{ ch:"4 · Ancoraggio", shot:"Un'ancora 3D cade sulla scala prezzi e tutti i numeri successivi oscillano attorno a lei.",
  viz:{kind:"ladder", min:9000, max:12500, marks:[
    {v:12000,label:"Ancora del venditore",tone:"seller"},
    {v:11200,label:"Annunci – massimo",tone:"market"},
    {v:10750,label:"Mediana annunci simili",tone:"market"},
    {v:10300,label:"Annunci – minimo",tone:"market"},
    {v:9950,label:"Valore corretto (10.750 − 800)",tone:"target"}]},
  say:[
  "Il primo numero detto in una trattativa diventa un punto di riferimento. Le cifre successive tendono a restargli vicino.",
  "È un effetto studiato in psicologia, a partire dai lavori di Tversky e Kahneman negli anni Settanta: anche chi sa che un numero è arbitrario tende a non allontanarsene abbastanza.",
  "Il venditore ha ancorato a dodicimila. Il compratore non deve ragionare su quanto togliere da dodicimila, ma su quanto vale davvero l'auto.",
  "La mediana degli annunci simili è diecimilasettecentocinquanta. Togliendo gli ottocento euro di lavori, il valore corretto è circa novemilanovecentocinquanta. Questo è il suo vero punto di riferimento."
]},
{ ch:"4 · Ancoraggio", viz:{kind:"formula", title:"Attenzione alla trappola del «facciamo a metà»", lines:[
    {t:"Punto medio = (Offerta + Richiesta) ÷ 2", n:"È solo una media aritmetica, non un prezzo giusto"},
    {t:"(9.000 + 12.000) ÷ 2 = 10.500 €", n:"Esattamente il limite del compratore"},
    {t:"Valore corretto ≈ 9.950 €", n:"Ragiona su questo, non sulla media delle ancore"}]},
  say:[
  "Ecco perché l'ancora è pericolosa. Se il compratore offre novemila e il venditore chiede dodicimila, la metà strada è diecimilacinquecento.",
  "Cioè, esattamente il limite massimo del compratore.",
  "La media tra due numeri non è un prezzo giusto. Il prezzo giusto dipende dal valore dell'auto."
]},
{ ch:"4 · Ancoraggio", viz:{kind:"table", paper:"MEDIANA\n10.750 €", mood:{V:"neutral",C:"calm"}},
  say:[
  "V: Ne chiedo dodicimila.",
  "C: Prima di parlare di cifre, guardiamo i dati insieme: la mediana degli annunci simili è diecimilasettecentocinquanta euro. Con ottocento euro di lavori da fare, il valore reale è intorno a novemilanovecentocinquanta."
]},
{ ch:"4 · Ancoraggio", viz:{kind:"cards",
  when:["Conosci bene il mercato: ancora per primo, con dati","L'altro ha ancorato su un numero irrealistico: ri-ancora sui dati"],
  not:["Non conosci il valore reale: rischi di ancorarti male da solo","Non hai dati per giustificare il tuo numero"],
  err:"Lasciarsi ancorare dal numero dell'altro e chiedersi «quanto posso togliere?» invece di «quanto vale?»."},
  say:[
  "Ancora per primo quando conosci bene il mercato. Se non lo conosci, lascia parlare l'altro e verifica.",
  "L'errore più comune: farsi ancorare. Chiediti sempre quanto vale davvero, non quanto puoi togliere."
]},

/* ============================ 5. FLINCH ============================ */
{ ch:"5 · Flinch", viz:{kind:"techTitle", n:5, name:"Flinch", tag:"La reazione visibile"},
  say:["Tecnica numero cinque: il flinch, la reazione visibile."]},
{ ch:"5 · Flinch", shot:"Primo piano: le sopracciglia del compratore si alzano, breve pausa, poi parla con calma.",
  viz:{kind:"table", mood:{V:"smile",C:"flinch"}, focus:"C", overlay:"900 € ÷ 10.000 € = 9%", overlayAt:5},
  say:[
  "Il flinch è una reazione di sorpresa che comunica, senza parole, che una proposta è fuori misura.",
  "Nella versione corretta non è teatro: è una reazione sincera, seguita da un dato.",
  "V: Con gli accessori, sono novecento euro in più.",
  "[pausa 3]",
  "C: Novecento? È quasi il dieci per cento del valore dell'auto.",
  "Novecento diviso diecimila fa nove per cento. La reazione apre la domanda, il numero la rende concreta."
]},
{ ch:"5 · Flinch", viz:{kind:"formula", title:"Il flinch funziona come una sequenza", lines:[
    {t:"Reazione sincera  →  silenzio  →  dato oggettivo", n:"La versione onesta"},
    {t:"Reazione  →  contro-offerta immediata ✗", n:"Così tratti contro te stesso", bad:true},
    {t:"Difesa: «Rispetto a cosa le sembra alto?»", n:"Se è l'altro a reagire, chiedi il riferimento"}]},
  say:[
  "Il flinch funziona in sequenza: reazione, silenzio, dato.",
  "Se dopo la reazione fai subito una contro-offerta, stai trattando contro te stesso.",
  "E se è l'altro a reagire così alla tua offerta? Non abbassarla subito. Chiedi con calma: rispetto a cosa le sembra alto?"
]},
{ ch:"5 · Flinch", viz:{kind:"cards",
  when:["Una proposta è davvero fuori mercato","Compaiono costi nuovi o inattesi"],
  not:["Se recitata in modo esagerato: sembra una manipolazione","Con interlocutori abituali in contesti formali"],
  err:"Far seguire alla reazione una concessione immediata, invece di aspettare la risposta dell'altro."},
  say:[
  "Usala quando una proposta è davvero fuori misura. Evitala se diventa recitazione.",
  "L'errore più comune: reagire e poi concedere subito, cancellando l'effetto della reazione."
]},

/* ============================ 6. LEVA NEGOZIALE ============================ */
{ ch:"6 · Leva negoziale", viz:{kind:"techTitle", n:6, name:"Leva negoziale", tag:"Chi ha più bisogno dell'accordo?"},
  say:["Tecnica numero sei: la leva negoziale."]},
{ ch:"6 · Leva negoziale", shot:"Bilancia 3D: su ogni piatto cadono i fattori di forza delle due parti.",
  viz:{kind:"balance", tilt:-7,
    left:{title:"Compratore", items:["Due alternative verificate","Nessuna fretta","Conosce i prezzi di mercato"]},
    right:{title:"Venditore", items:["Annuncio online da 2 mesi","Ha già un'altra auto","Costi fissi che continuano"]}, at:[2,2,2,3,3,3]},
  say:[
  "La leva è il potere che deriva da quanto ciascuna parte perde se l'accordo non si fa.",
  "Dipende da quattro fattori: le alternative, il tempo, le informazioni e il bisogno.",
  "Il nostro compratore ha due alternative, nessuna fretta e conosce i prezzi.",
  "Il venditore ha l'annuncio online da due mesi, ha già comprato un'altra auto e intanto paga assicurazione e parcheggio. La bilancia pende leggermente verso il compratore."
]},
{ ch:"6 · Leva negoziale", viz:{kind:"formula", title:"Una regola pratica, non una formula esatta", lines:[
    {t:"Leva ≈ quanto perde l'altro senza accordo  vs  quanto perdi tu", n:"Chi perde meno, ha più margine"},
    {t:"Compratore senza accordo: alternativa a 10.500 € → perde poco", n:"Ha un piano B solido"},
    {t:"Venditore senza accordo: altri mesi di attesa, costi, svalutazione", n:"Valori da stimare caso per caso"}]},
  say:[
  "Non esiste una formula esatta della leva, ma una regola pratica: confronta quanto perde l'altro senza accordo con quanto perdi tu.",
  "Chi perde meno ha più margine. Ma attenzione: la leva cambia nel tempo, e spesso non conosci tutta la situazione dell'altro."
]},
{ ch:"6 · Leva negoziale", viz:{kind:"table", mood:{V:"neutral",C:"calm"}},
  say:[
  "C: Ho visto che l'annuncio è online da un paio di mesi. Sto valutando altre due auto, ma questa mi piace di più. Se troviamo la cifra giusta, chiudo questa settimana.",
  "La leva si usa così: con fatti, senza umiliare nessuno, e offrendo anche all'altro una ragione per dire sì."
]},
{ ch:"6 · Leva negoziale", viz:{kind:"cards",
  when:["Hai alternative reali o informazioni verificate","Vuoi spiegare perché la tua offerta è ragionevole"],
  not:["Per umiliare o mettere l'altro con le spalle al muro","Quando la leva è solo presunta"],
  err:"Sopravvalutare la propria leva e ignorare quella dell'altro."},
  say:[
  "Usala quando hai alternative e informazioni reali.",
  "L'errore più comune: sopravvalutare la propria forza e dimenticare che anche l'altro può avere un piano B."
]},

/* ============================ 7. BRACKETING ============================ */
{ ch:"7 · Bracketing", viz:{kind:"techTitle", n:7, name:"Bracketing", tag:"Metti il tuo obiettivo nel mezzo"},
  say:["Tecnica numero sette: il bracketing."]},
{ ch:"7 · Bracketing", shot:"Due parentesi graffe 3D si chiudono attorno al numero 10.000.",
  viz:{kind:"formula", title:"La formula del bracketing", lines:[
    {t:"Offerta = 2 × Obiettivo − Richiesta", n:"Così l'obiettivo cade a metà tra le due cifre"},
    {t:"2 × 10.000 − 12.000 = 8.000 €", n:"Offerta teorica"},
    {t:"Verifica: (8.000 + 12.000) ÷ 2 = 10.000 € ✓", n:"Il punto medio è l'obiettivo"},
    {t:"Se il venditore scende a 11.000: 2 × 10.000 − 11.000 = 9.000 €", n:"Si ricalcola a ogni mossa"}]},
  say:[
  "Il bracketing consiste nel fare un'offerta tale che il tuo obiettivo si trovi esattamente a metà strada tra la tua offerta e la richiesta dell'altro.",
  "La formula: offerta uguale due volte l'obiettivo, meno la richiesta.",
  "Con obiettivo diecimila e richiesta dodicimila: due per diecimila fa ventimila, meno dodicimila fa ottomila.",
  "Verifichiamo: ottomila più dodicimila fa ventimila, diviso due fa diecimila. Il conto torna.",
  "E se il venditore scende a undicimila, si ricalcola: ventimila meno undicimila, novemila."
]},
{ ch:"7 · Bracketing", viz:{kind:"formula", title:"La correzione importante", lines:[
    {t:"Il bracketing presuppone che si chiuda a metà strada", n:"Non è garantito: è solo un'ipotesi"},
    {t:"8.000 € è sotto ogni annuncio simile (min. 10.300 €)", n:"Rischia di sembrare non credibile", bad:true},
    {t:"Uso corretto: calcolo di riferimento + verifica di credibilità", n:"Nell'esempio completo si aprirà a 9.000 €"}]},
  say:[
  "Ora la correzione. Il bracketing funziona solo se le due parti si muovono in modo simmetrico, e nessuno lo garantisce.",
  "Inoltre ottomila euro è molto sotto l'annuncio più economico. Il venditore potrebbe non prenderla sul serio.",
  "Usalo quindi come calcolo di riferimento, poi verifica che la cifra sia credibile. Nell'esempio completo vedremo un'apertura a novemila."
]},
{ ch:"7 · Bracketing", viz:{kind:"table", mood:{V:"smile",C:"calm"}},
  say:[
  "V: Facciamo a metà strada e non ne parliamo più?",
  "C: La metà tra novemila e dodicimila è diecimilacinquecento, e per me non funziona. Preferisco ragionare sul valore dell'auto, non sulla media dei nostri numeri."
]},
{ ch:"7 · Bracketing", viz:{kind:"cards",
  when:["Trattative con concessioni reciproche e graduali","La richiesta dell'altro è realistica"],
  not:["Richieste irrealistiche: 2 × 10.000 − 15.000 = 5.000 € non ha senso","Prezzi fissi"],
  err:"Proporre per primi di «fare a metà»: si cede metà del proprio margine."},
  say:[
  "Funziona quando le concessioni sono reciproche e la richiesta dell'altro è realistica.",
  "Con una richiesta assurda, per esempio quindicimila, la formula darebbe cinquemila: un numero senza senso.",
  "L'errore più comune: proporre per primi di fare a metà."
]},

/* ============================ 8. PRESSIONE DELLA SCADENZA ============================ */
{ ch:"8 · Pressione della scadenza", viz:{kind:"techTitle", n:8, name:"Pressione della scadenza", tag:"Il tempo come fattore, mai come trucco"},
  say:["Tecnica numero otto: la pressione della scadenza."]},
{ ch:"8 · Pressione della scadenza", shot:"Un orologio 3D in primo piano, la lancetta avanza con un ticchettio discreto.",
  viz:{kind:"clock", label:"Scadenza reale", sub:"L'altra auto è riservata fino a sabato"},
  say:[
  "Le scadenze spingono le persone a decidere. Per questo la pressione del tempo è potente.",
  "La regola etica è chiara: usa solo scadenze reali.",
  "Se l'alternativa che stai valutando ti è stata riservata fino a sabato, è un'informazione vera e legittima da condividere.",
  "Una scadenza inventata, invece, è una manipolazione. E se viene scoperta, perdi tutta la credibilità."
]},
{ ch:"8 · Pressione della scadenza", viz:{kind:"table", mood:{V:"firm",C:"calm"}},
  say:[
  "C: Le dico con trasparenza: l'altra auto che sto valutando me la tengono fino a sabato. Vorrei decidere entro venerdì sera.",
  "Ed ecco la difesa, quando è l'altro a mettere fretta.",
  "V: Ho altri tre interessati, deve decidere oggi.",
  "C: Lo capisco. Se l'auto va a qualcun altro, lo accetterò. Io decido solo entro il mio limite."
]},
{ ch:"8 · Pressione della scadenza", viz:{kind:"cards",
  when:["Esiste una scadenza vera (offerte, disponibilità, budget)","Vuoi evitare che la trattativa si trascini"],
  not:["Scadenze inventate o non sostenibili","Per spingere l'altro a una decisione di cui si pentirà"],
  err:"Fare concessioni solo perché il tempo stringe, superando il proprio limite."},
  say:[
  "Usala quando la scadenza è vera. Non inventarla mai.",
  "E quando subisci una scadenza, ricorda il tuo punto di uscita. L'errore più comune è superare il limite solo perché l'orologio corre."
]},

/* ============================ 9. LA MORSA ============================ */
{ ch:"9 · La morsa", viz:{kind:"techTitle", n:9, name:"La morsa", tag:"«Deve fare di meglio» … e poi silenzio"},
  say:["Tecnica numero nove: la morsa."]},
{ ch:"9 · La morsa", shot:"Morsa 3D che si stringe lentamente attorno al cartellino del prezzo.",
  viz:{kind:"vise", from:12000, to:11500},
  say:[
  "La morsa consiste nel rispondere a una proposta con una frase semplice: deve fare di meglio. E poi tacere.",
  "Non fai una contro-offerta. Lasci che sia l'altro a muoversi.",
  "Molte persone non sopportano il silenzio e lo riempiono con una concessione.",
  "Nell'esempio: da dodicimila a undicimilacinquecento. Cinquecento euro, circa il quattro virgola due per cento, senza aver concesso nulla. È un esempio, non un risultato garantito."
]},
{ ch:"9 · La morsa", shot:"Primo piano alternato sui due volti durante il silenzio. Timer a schermo.",
  viz:{kind:"table", mood:{V:"neutral",C:"calm"}, focus:"C"},
  say:[
  "V: Il prezzo è dodicimila.",
  "C: Penso che debba fare di meglio.",
  "[pausa 6]",
  "V: Va bene… per lei potrei arrivare a undicimilacinquecento.",
  "E se qualcuno usa la morsa con te? La risposta più efficace è una domanda.",
  "V: Deve fare di meglio.",
  "C: Quanto meglio, esattamente?"
]},
{ ch:"9 · La morsa", viz:{kind:"cards",
  when:["All'inizio, quando la proposta è chiaramente alta","Quando non vuoi essere il primo a dire un numero"],
  not:["Ripetuta più volte: diventa irritante","Dopo che l'altro ha già fatto una proposta ragionevole"],
  err:"Rompere il silenzio per primi, magari con una concessione."},
  say:[
  "Usala all'inizio, quando la proposta è chiaramente alta. Non abusarne: ripetuta, diventa irritante.",
  "L'errore più comune: rompere il silenzio per primi. Conta mentalmente fino a dieci."
]},

/* ============================ 10. INCENTIVO ============================ */
{ ch:"10 · Incentivo", viz:{kind:"techTitle", n:10, name:"Incentivo", tag:"Dai qualcosa che costa poco a te e vale molto per l'altro"},
  say:["Tecnica numero dieci: l'incentivo."]},
{ ch:"10 · Incentivo", viz:{kind:"formula", title:"Lo scambio intelligente", lines:[
    {t:"«Se lei … allora io …»", n:"Ogni concessione ha una contropartita"},
    {t:"Valore per l'altro  >  costo per te", n:"Il criterio per scegliere l'incentivo"},
    {t:"Bonifico immediato + ritiro domani = certezza e niente appuntamenti", n:"Per il venditore vale molto, al compratore costa quasi zero"},
    {t:"In cambio: tagliando incluso o una cifra più bassa", n:"Mai concedere senza chiedere"}]},
  say:[
  "L'incentivo è qualcosa che offri e che vale molto per l'altro, ma costa poco a te.",
  "La struttura è sempre la stessa: se lei fa questo, allora io faccio quest'altro.",
  "Per un venditore privato, un pagamento immediato e un ritiro rapido significano certezza: niente altri appuntamenti, niente rischi che l'affare salti.",
  "Al compratore costa quasi nulla. In cambio può chiedere qualcosa: il tagliando incluso, o una cifra più bassa."
]},
{ ch:"10 · Incentivo", viz:{kind:"table", mood:{V:"neutral",C:"smile"}},
  say:[
  "C: Facciamo così: se arriviamo a diecimiladuecento con il tagliando incluso, le faccio il bonifico oggi e ritiro l'auto domani mattina."
]},
{ ch:"10 · Incentivo", viz:{kind:"cards",
  when:["Hai qualcosa di reale da offrire: tempi, certezza, flessibilità","La trattativa è bloccata sul solo prezzo"],
  not:["Promettere ciò che non puoi mantenere","Quando l'incentivo nasconde un rischio per l'altro"],
  err:"Offrire l'incentivo senza chiedere nulla in cambio: diventa una concessione gratuita."},
  say:[
  "Usalo quando la trattativa è bloccata solo sul prezzo: allargare il tavolo crea valore.",
  "L'errore più comune: concedere l'incentivo senza chiedere nulla in cambio."
]},

/* ============================ 11. ZONA DI ACCORDO ============================ */
{ ch:"11 · Zona di accordo", viz:{kind:"techTitle", n:11, name:"Zona di accordo", tag:"Dove i due limiti si sovrappongono"},
  say:["Tecnica numero undici: la zona di accordo."]},
{ ch:"11 · Zona di accordo", shot:"Due barre luminose scorrono l'una verso l'altra; la sovrapposizione si illumina d'oro.",
  viz:{kind:"zopa", min:9000, max:12500, buyerMax:10500, sellerMin:9800},
  say:[
  "La zona di accordo, in inglese ZOPA, è l'intervallo di prezzi accettabile per entrambi.",
  "Va dal prezzo minimo che il venditore accetterebbe, al prezzo massimo che il compratore pagherebbe.",
  "Esiste solo se il massimo del compratore è maggiore o uguale al minimo del venditore.",
  "Supponiamo che il venditore, in segreto, accetterebbe anche novemilaottocento. La zona va da novemilaottocento a diecimilacinquecento: settecento euro di spazio."
]},
{ ch:"11 · Zona di accordo", viz:{kind:"zopa", min:9000, max:12500, buyerMax:10500, sellerMin:10800},
  say:[
  "Ora immagina che il minimo del venditore sia diecimilaottocento.",
  "Diecimilaottocento è più di diecimilacinquecento. Non c'è sovrapposizione: la zona di accordo non esiste.",
  "In questo caso nessuna tecnica può creare un buon accordo. La scelta giusta è usare la tua alternativa."
]},
{ ch:"11 · Zona di accordo", viz:{kind:"formula", title:"Come stimare la zona senza conoscere il limite dell'altro", lines:[
    {t:"ZOPA = [ minimo venditore ; massimo compratore ]", n:"Esiste se massimo ≥ minimo"},
    {t:"Concessioni dell'altro: 500 → 500 → 300", n:"Concessioni sempre più piccole = si avvicina al suo limite"},
    {t:"Mai dire: «Il mio massimo è 10.500»", n:"L'accordo finirebbe esattamente lì", bad:true}]},
  say:[
  "Il problema è che il limite dell'altro non lo conosci. Lo stimi dai segnali.",
  "Il più utile: la dimensione delle concessioni. Se l'altro scende di cinquecento, poi cinquecento, poi solo trecento, si sta avvicinando al suo limite.",
  "E una regola d'oro: non rivelare mai il tuo massimo. Se dici che il tuo massimo è diecimilacinquecento, l'accordo si chiuderà esattamente lì."
]},
{ ch:"11 · Zona di accordo", viz:{kind:"cards",
  when:["Sempre, come mappa mentale della trattativa","Per decidere se continuare o andarsene"],
  not:["Non presumere di conoscere il limite dell'altro","Non rivelare il tuo limite"],
  err:"Rivelare il proprio limite massimo «per fare prima»."},
  say:[
  "Usala sempre come mappa mentale. L'errore più comune è rivelare il proprio limite per fare prima: è il modo più rapido per pagare il massimo."
]},

/* ============================ 12. MODELLO DI ACKERMAN ============================ */
{ ch:"12 · Modello di Ackerman", viz:{kind:"techTitle", n:12, name:"Modello di Ackerman", tag:"Concessioni sempre più piccole"},
  say:["Tecnica numero dodici: il modello di Ackerman."]},
{ ch:"12 · Modello di Ackerman", shot:"Scalinata 3D: ogni gradino è più basso del precedente.",
  viz:{kind:"steps", target:10000, steps:[{p:65,v:6500},{p:85,v:8500},{p:95,v:9500},{p:100,v:9985}]},
  say:[
  "È un metodo reso noto dall'ex negoziatore dell'FBI Chris Voss. Si fissa un obiettivo e si fanno quattro offerte.",
  "La prima al sessantacinque per cento dell'obiettivo, poi all'ottantacinque, al novantacinque, e infine al cento per cento.",
  "Con un obiettivo di diecimila euro: seimilacinquecento, ottomilacinquecento, novemilacinquecento, e infine diecimila.",
  "Gli aumenti si riducono: duemila, poi mille, poi cinquecento. Comunicano che ti stai avvicinando al limite.",
  "L'ultima offerta si esprime con un numero preciso, non tondo, come novemilanovecentottantacinque, spesso accompagnato da un elemento non economico."
]},
{ ch:"12 · Modello di Ackerman", viz:{kind:"formula", title:"Due correzioni fondamentali", lines:[
    {t:"Le percentuali sono del TUO obiettivo, non della richiesta", n:"65% di 12.000 = 7.800 € → errore frequente", bad:true},
    {t:"6.500 € sotto un mercato da 10.300 € rischia di offendere", n:"In mercati con prezzi pubblici, adatta l'apertura"},
    {t:"Versione adattata: 9.000 → 9.500 → 9.800 → 9.950", n:"Aumenti +500 → +300 → +150: il principio resta"}]},
  say:[
  "Due correzioni importanti. Primo: le percentuali si calcolano sul tuo obiettivo, non sul prezzo richiesto. Sessantacinque per cento di dodicimila farebbe settemilaottocento: è un errore frequente.",
  "Secondo: in un mercato dove i prezzi sono pubblici, seimilacinquecento euro per un'auto che ne vale almeno diecimila rischia di chiudere la conversazione.",
  "Si può adattare il modello mantenendo il principio: novemila, novemilacinquecento, novemilaottocento, novemilanovecentocinquanta. Aumenti di cinquecento, trecento, centocinquanta."
]},
{ ch:"12 · Modello di Ackerman", viz:{kind:"cards",
  when:["Trattative sul prezzo con più scambi","Vuoi segnalare in modo credibile che sei vicino al limite"],
  not:["Quando i prezzi sono pubblici e l'apertura al 65% sarebbe offensiva","Trattative a un'unica offerta"],
  err:"Applicare le percentuali alla richiesta dell'altro invece che al proprio obiettivo."},
  say:[
  "Usalo quando ci sono più scambi. Adattalo quando i prezzi di mercato sono noti.",
  "L'errore più comune: calcolare le percentuali sulla richiesta dell'altro."
]},

/* ============================ 13. DOMANDA ORIENTATA AL NO ============================ */
{ ch:"13 · Domanda orientata al no", viz:{kind:"techTitle", n:13, name:"Domanda orientata al no", tag:"Far sentire l'altro al sicuro"},
  say:["Tecnica numero tredici: la domanda orientata al no."]},
{ ch:"13 · Domanda orientata al no", shot:"Split screen: a sinistra una porta che si chiude, a destra una che si apre.",
  viz:{kind:"compare",
    a:{title:"Domanda da «sì»", text:"«Va bene se includiamo il tagliando?»\nL'altro sente una trappola e si irrigidisce.", bad:true},
    b:{title:"Domanda da «no»", text:"«Sarebbe un problema includere il tagliando?»\nRispondere «no» fa sentire in controllo."}},
  say:[
  "Quando ci fanno una domanda che spinge verso il sì, spesso ci mettiamo sulla difensiva: temiamo di impegnarci troppo.",
  "Dire no, invece, dà una sensazione di sicurezza e di controllo.",
  "La domanda orientata al no sfrutta questo: invece di chiedere va bene se, chiedi sarebbe un problema se.",
  "La risposta naturale è no, e quel no significa: d'accordo."
]},
{ ch:"13 · Domanda orientata al no", viz:{kind:"table", mood:{V:"smile",C:"calm"}},
  say:[
  "C: Sarebbe un problema includere il tagliando nel prezzo?",
  "V: No, si può fare.",
  "C: È contrario all'idea di chiudere oggi, se troviamo la cifra giusta?",
  "V: No, anzi."
]},
{ ch:"13 · Domanda orientata al no", viz:{kind:"cards",
  when:["L'altro è sulla difensiva o non risponde","Vuoi proporre qualcosa senza far sentire pressione"],
  not:["Quando serve una conferma esplicita: un contratto vuole un sì chiaro","Se il tono diventa un trucco o una provocazione"],
  err:"Usarla come domanda trabocchetto: l'obiettivo è la chiarezza, non confondere."},
  say:[
  "Usala quando l'altro è sulla difensiva. Ma per le conferme finali, come una firma, serve un sì chiaro e senza ambiguità.",
  "L'errore più comune: trasformarla in una domanda trabocchetto."
]},

/* ============================ ESEMPIO COMPLETO ============================ */
{ ch:"Simulazione completa", viz:{kind:"title3d", text:"SIMULAZIONE COMPLETA", sub:"L'acquisto di un'auto usata, passo dopo passo"},
  say:[
  "Ora mettiamo tutto insieme in una trattativa completa.",
  "Il venditore chiede dodicimila euro. Il compratore vorrebbe chiudere a diecimila e ha un limite massimo di diecimilacinquecento."
]},
{ ch:"Simulazione completa", shot:"Il compratore a casa, la sera, con portatile e block notes. Appunti in sovrimpressione.",
  viz:{kind:"ladder", min:8500, max:12500, marks:[
    {v:12000,label:"Richiesta",tone:"seller"},
    {v:10750,label:"Mediana annunci simili",tone:"market"},
    {v:10500,label:"LIMITE (budget = alternativa)",tone:"limit"},
    {v:10000,label:"Obiettivo",tone:"target"},
    {v:9950,label:"Valore corretto (10.750 − 800)",tone:"market"},
    {v:9000,label:"Prima offerta",tone:"buyer"}]},
  say:[
  "Passo uno: la preparazione. Avviene prima di incontrare il venditore.",
  "Il compratore raccoglie gli annunci di auto simili: vanno da diecimilatrecento a undicimiladuecento, con mediana diecimilasettecentocinquanta.",
  "Fa controllare l'auto: gomme e tagliando, circa ottocento euro. Il valore corretto è circa novemilanovecentocinquanta.",
  "Fissa l'obiettivo a diecimila e il limite a diecimilacinquecento, che coincide anche con il costo della sua alternativa.",
  "Infine sceglie la prima offerta: il bracketing suggerirebbe ottomila, ma sarebbe sotto ogni annuncio. Sceglie novemila, che può giustificare."
]},
{ ch:"Simulazione completa", shot:"Arrivo al concessionario/abitazione del venditore. Primo piano del compratore che ascolta la cifra.",
  viz:{kind:"table", paper:"RICHIESTA\n12.000 €", mood:{V:"smile",C:"flinch"}, focus:"C"},
  say:[
  "Passo due: la reazione alla richiesta.",
  "V: L'auto è perfetta, ne chiedo dodicimila. Trattabili di poco.",
  "[pausa 2]",
  "C: Dodicimila… È sopra tutti gli annunci simili che ho visto.",
  "Una reazione sincera, un dato. Nessuna contro-offerta, per ora."
]},
{ ch:"Simulazione completa", shot:"Silenzio. Timer a schermo. Primo piano alternato.",
  viz:{kind:"table", mood:{V:"neutral",C:"calm"}, focus:"V"},
  say:[
  "Passo tre: la morsa e il silenzio.",
  "C: Penso che possa fare di meglio.",
  "[pausa 6]",
  "V: Per lei, undicimilacinquecento.",
  "Cinquecento euro in meno, e il compratore non ha ancora detto un numero."
]},
{ ch:"Simulazione completa", shot:"Il compratore appoggia sul tavolo il telefono con gli annunci.",
  viz:{kind:"table", paper:"OFFERTA\n9.000 €", mood:{V:"firm",C:"calm"}},
  say:[
  "Passo quattro: la prima offerta, ancorata ai dati.",
  "C: Le spiego da dove parto. La mediana degli annunci simili è diecimilasettecentocinquanta. Con ottocento euro di lavori, il valore è vicino a diecimila. La mia offerta è novemila.",
  "V: Novemila? Assolutamente no.",
  "C: Capisco che le sembri bassa. Sarebbe sbagliato guardare insieme i numeri?",
  "V: No… guardiamoli."
]},
{ ch:"Simulazione completa", shot:"Grafico 3D: due linee che convergono round dopo round.",
  viz:{kind:"converge", seller:[12000,11500,11000,10500,10200], buyer:[null,9000,9500,9800,9950], limit:10500, target:10000},
  say:[
  "Passo cinque: le concessioni progressive.",
  "Il venditore scende da undicimilacinquecento a undicimila, poi a diecimilacinquecento, poi a diecimiladuecento.",
  "Il compratore sale da novemila a novemilacinquecento, poi a novemilaottocento, poi a novemilanovecentocinquanta.",
  "Osserva le dimensioni: il compratore concede cinquecento, trecento, centocinquanta. Ogni passo è più piccolo: segnala che si sta avvicinando al limite.",
  "Il venditore concede cinquecento, cinquecento, trecento. Anche lui sta rallentando."
]},
{ ch:"Simulazione completa", viz:{kind:"zopa", min:9000, max:12500, buyerMax:10500, sellerMin:10200, est:true},
  say:[
  "Passo sei: individuare la zona di accordo.",
  "V: Sotto i diecimiladuecento non posso proprio andare.",
  "Il compratore non conosce il vero minimo del venditore, ma i segnali indicano che è intorno a diecimiladuecento.",
  "Il suo limite è diecimilacinquecento. La zona di accordo stimata va da diecimiladuecento a diecimilacinquecento. Un accordo è possibile."
]},
{ ch:"Simulazione completa", shot:"Primo piano sul volto del venditore mentre riflette. Poi sorriso.",
  viz:{kind:"table", mood:{V:"smile",C:"smile"}, focus:"V"},
  say:[
  "Passo sette: l'incentivo e la domanda orientata al no.",
  "C: Allora facciamo così. Diecimiladuecento, con il tagliando incluso: bonifico oggi e ritiro domani mattina. Sarebbe un problema per lei?",
  "[pausa 3]",
  "V: No… va bene. Affare fatto."
]},
{ ch:"Simulazione completa", viz:{kind:"formula", title:"Il risultato, con i numeri", lines:[
    {t:"Prezzo concordato: 10.200 € con tagliando incluso", n:"Il tagliando vale circa 250 € (stima)"},
    {t:"Costo effettivo ≈ 10.200 − 250 = 9.950 €", n:"Vicinissimo all'obiettivo di 10.000 €"},
    {t:"Margine sul limite: 10.500 − 10.200 = 300 €", n:"Il limite non è mai stato superato"},
    {t:"Rispetto alla richiesta: 12.000 − 10.200 = 1.800 € (15%)", n:"Risultato di questo esempio, non una garanzia"}]},
  say:[
  "Vediamo i numeri. Prezzo concordato diecimiladuecento euro, con il tagliando incluso, che vale circa duecentocinquanta euro.",
  "Il costo effettivo è circa novemilanovecentocinquanta: praticamente l'obiettivo.",
  "Il limite di diecimilacinquecento non è mai stato superato: restano trecento euro di margine.",
  "Rispetto alla richiesta iniziale, milleottocento euro in meno, il quindici per cento. Ricorda: è il risultato di questo esempio. In un'altra trattativa può andare diversamente."
]},
{ ch:"Simulazione completa", shot:"Scena alternativa in desaturato: il compratore si alza, stringe la mano ed esce.",
  viz:{kind:"table", mood:{V:"firm",C:"calm"}, alt:true, overlay:"10.900 € > 10.500 € → nessuna zona di accordo", overlayAt:2},
  say:[
  "Passo otto: quando andarsene. Torniamo indietro e immaginiamo un finale diverso.",
  "V: Diecimilanovecento. È il mio ultimo prezzo.",
  "Diecimilanovecento è oltre il limite di diecimilacinquecento. Non c'è zona di accordo.",
  "C: La ringrazio per il tempo e per la disponibilità. A diecimilanovecento per me non funziona: ho un'alternativa a diecimilacinquecento. Se cambia idea, ha il mio numero.",
  "Andarsene non è una sconfitta. È la prova che il limite era reale."
]},

/* ============================ CONCLUSIONE ============================ */
{ ch:"Conclusione", shot:"Stretta di mano al centro del tavolo, luce calda, la camera si allontana lentamente.",
  viz:{kind:"table", mood:{V:"smile",C:"smile"}, shake:true},
  say:[
  "La vera forza nella negoziazione non consiste nel manipolare l'altra persona.",
  "Consiste nel conoscere il proprio valore, comprendere gli interessi dell'altra parte e sapere quando conviene concludere e quando è meglio andarsene."
]},
{ ch:"Conclusione", viz:{kind:"recap", items:["Offerta al ribasso","Walkaway","Autorità superiore","Ancoraggio","Flinch","Leva negoziale","Bracketing","Pressione della scadenza","La morsa","Incentivo","Zona di accordo","Modello di Ackerman","Domanda orientata al no"], at:[1,1,1,1,1,1,1,2,2,2,2,2,2]},
  say:[
  "Ripassiamo le tredici tecniche.",
  "Offerta al ribasso, walkaway, autorità superiore, ancoraggio, flinch, leva negoziale, bracketing.",
  "Pressione della scadenza, la morsa, incentivo, zona di accordo, modello di Ackerman e domanda orientata al no.",
  "Preparati sempre: obiettivo, limite, alternativa. Il resto sono strumenti. Usali con intelligenza, e con onestà."
]}
];
