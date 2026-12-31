const eventsData = [
    {
        id: 1,
        order: "1. állomás • Ősz (Október–November)",
        title: "Országos Haditorna Verseny (Vármegyei fordulók)",
        organizerType: "hm",
        organizerName: "Honvédelmi Minisztérium, Magyar Honvédség és HS",
        shortDesc: "Négyfős középiskolás csapatok komplex honvédelmi és fizikai megmérettetése vármegyei szinten.",
        fullDesc: "A tanév első nagy megmérettetése, ahol a középiskolák 4 fős csapatai mérik össze felkészültségüket. A vármegyei és budapesti fordulók győztesei jutnak tovább az országos döntőbe.",
        details: [
            "Versenyszámok: lézerfegyveres lövészet, akadályfutás, fegyveres váltófutás, tájékozódási mátrix.",
            "Elmélet és ügyesség: távbecslés, Honvédelmi Totó, elsősegélynyújtás, kézigránát-hajítás.",
            "Résztvevők: Honvéd Kadét Programban résztvevő és nyílt középiskolai csapatok."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
    {
        id: 2,
        order: "2. állomás • Ősz (November)",
        title: "Kinizsi Közelharc Kupa",
        organizerType: "hs",
        organizerName: "Honvédelmi Sportszövetség (HS)",
        shortDesc: "Kétnapos katonai közelharc és küzdősport bajnokság kadétok számára.",
        fullDesc: "A Honvéd Kadét Kupa egyik legkeményebb állomása, amely a fizikai állóképességet, a fegyelmet és a küzdőszellemet teszi próbára biztonságos, szabályozott keretek között.",
        details: [
            "Lebonyolítás: két versenynap, súlycsoportos és korosztályos bontásban.",
            "Célja: a katonai közelharc alapjainak és a sportszerű küzdelemnek a népszerűsítése.",
            "Pontszerzés: az elért helyezések beleszámítanak az éves Honvéd Kadét Kupa intézményi pontversenybe."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
    {
        id: 3,
        order: "3. állomás • Ősz / Tél (November–December)",
        title: "Digital Warriors – Honvédelmi E-sport Versenyek",
        organizerType: "hs",
        organizerName: "Honvédelmi Sportszövetség (HS)",
        shortDesc: "Taktikai gondolkodást és csapatmunkát igénylő országos e-sport bajnokság kadétoknak.",
        fullDesc: "A modern hadviselés digitális kihívásaira épülő e-sport versenysorozat, amely online selejtezőkből és egy látványos élő döntőből áll.",
        details: [
            "Fókuszban: stratégiai tervezés, gyors reakcióidő és csapaton belüli kommunikáció.",
            "Résztvevők: Honvéd Kadét Programos iskolák csapatai.",
            "Díjazás: értékes tárgynyeremények és Honvéd Kadét Kupa pontok."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
    {
        id: 4,
        order: "4. állomás • Tél (Január–Február)",
        title: "HS Lövész Kupa (Házi és Országos fordulók)",
        organizerType: "hs",
        organizerName: "Honvédelmi Sportszövetség (HS)",
        shortDesc: "Légfegyveres és kisöbű lövészverseny a Honvédelmi Sportközpontokban és iskolákban.",
        fullDesc: "A lövészeti alapok, a fegyverkezelési fegyelem és a koncentráció versenye, amelyet a HS országszerte működő Honvédelmi Sportközpontjaiban is megrendeznek.",
        details: [
            "Versenyszámok: légpuska és légpisztoly pontlövészet egyéni és csapat kategóriában.",
            "Biztonság: szigorú lőtéri rendszabályok és szakképzett lövészetvezetők felügyelete mellett.",
            "Felkészülés: a Honvédelmi Sportközpontok ingyenes gyakorlási lehetőséget biztosítanak."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
    {
        id: 5,
        order: "5. állomás • Tél (Február)",
        title: "Honvéd Kadét Sakkbajnokság",
        organizerType: "hs",
        organizerName: "Honvédelmi Sportszövetség & Magyar Sakkszövetség",
        shortDesc: "Kétnapos országos stratégiai sakkverseny a budapesti Stefánia Palotában.",
        fullDesc: "A katonai gondolkodás és a stratégiai előrelátás klasszikus sportja. A versenyt a Magyar Sakkszövetség hivatalos versenybíróinak közreműködésével rendezik meg.",
        details: [
            "Helyszín: Stefánia Palota – Honvéd Kulturális Központ, Budapest.",
            "Lebonyolítás: 2 versenynap, 4 különböző korosztályban, rapid játékidővel.",
            "Célja: a logikai és taktikai készségek fejlesztése, a kadét közösség építése."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
     {
        id: 6,
        order: "6. állomás • Tavasz (Március–Április)",
        title: "Honvédelmi Airsoft Szituációs Lövészverseny",
        organizerType: "hs",
        organizerName: "Honvédelmi Sportszövetség (HS)",
        shortDesc: "Taktikai döntéshozatalt és pontosságot mérő szituációs lövészet kiemelt intézményeknek.",
        fullDesc: "Életszerű, szimulált harcászati helyzetekben kell a kadétoknak gyorsan és pontosan dönteniük, miközben betartják a szigorú biztonsági előírásokat.",
        details: [
            "Fókusz: reakcióidő, célzókézség, fedezékhasználat és taktikai mozgás.",
            "Célcsoport: elsősorban a Honvéd Kadét Program kiemelt (HKP I.) intézményei.",
            "Felszerelés: a szervezők biztosítják a szabványos airsoft eszközöket és védőfelszerelést."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
    {
        id: 7,
        order: "7. állomás • Tavasz (Április)",
        title: "Országos Haditorna Verseny – Országos Döntő",
        organizerType: "hm",
        organizerName: "HM, Magyar Honvédség és HS közös szervezés",
        shortDesc: "Kétnapos nagyszabású országos döntő Balatonakarattyán a vármegyei győzteseknek.",
        fullDesc: "A vármegyei selejtezők 20 legjobb csapata (19 vármegye + Budapest) méri össze erejét az MH Rekreációs, Kiképzési és Konferencia Központban.",
        details: [
            "Helyszín: Balatonakarattya (gyakran a Nemzetközi Kadét Kupával párhuzamosan).",
            "Kiemelt feladatok: mátrix futás, kombinált lövészet, elsősegélynyújtás, lézer váltófutás.",
            "Díjazás: a döntős helyezések kiemelt szorzóval számítanak a Honvéd Kadét Kupába."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
    {
        id: 8,
        order: "8. állomás • Tavasz (Április–Május)",
        title: "Országos Ifjúsági Honvédelmi Járőrverseny",
        organizerType: "hm",
        organizerName: "Magyar Honvédség és Honvédelmi Sportszövetség",
        shortDesc: "Terepi tájékozódási és katonai járőrfeladatok nehéz terepviszonyok között.",
        fullDesc: "Valódi katonai járőrfeladatokat szimuláló verseny, ahol a csapatmunka, a térképolvasás és a fizikai teherbírás dönt a helyezésekről.",
        details: [
            "Feladatok: tájékozódás térkép és tájoló segítségével, akadályok leküzdése, sebesültszállítás.",
            "Kihívás: több kilométeres menetgyaloglás/futás ellenőrzőpontokkal.",
            "Résztvevők: Honvéd Kadét Programos középiskolai járőrcsapatok."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
    {
        id: 9,
        order: "9. állomás • Tavasz vége (Május vége)",
        title: "Honvéd Kadét Akadályfutó Verseny (Bánk)",
        organizerType: "hs",
        organizerName: "Honvédelmi Sportszövetség & Magyarországi Akadályfutó Szövetség",
        shortDesc: "Kétnapos OCR akadályfutó fesztivál a Bánki-tónál közel 700 indulóval.",
        fullDesc: "A tanév egyik legnépszerűbb és leglátványosabb szabadtéri versenye a Bánki-tó festői környezetében, épített és természetes akadályokkal.",
        details: [
            "Helyszín: Bánk, Bánki-tó és környéke.",
            "Kategóriák: egyéni kadét, instruktori futam, valamint intézményi és vegyes csapatverseny.",
            "Tét: itt dől el gyakran a Honvéd Kadét Kupa éves összesített győztesének kiléte."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    },
    {
        id: 10,
        order: "10. állomás • Nyár eleje (Június)",
        title: "Szemere Miklós Párbaj – Tűzfegyveres Lövészverseny",
        organizerType: "hs",
        organizerName: "Honvédelmi Sportszövetség (HS)",
        shortDesc: "A tanévzáró tűzfegyveres lövészverseny döntője és a Honvéd Kadét Kupa díjátadója.",
        fullDesc: "A szezon csúcspontja Szarvason, ahol a legjobban teljesítő kadétok éles lőfegyveres (kisöbű) párbajlövészetben mérik össze tudásukat.",
        details: [
            "Helyszín: Szarvasi Honvédelmi Sportközpont.",
            "Lebonyolítás: egyenes kieséses párbajrendszer, nagy koncentrációt igénylő döntő.",
            "Esemény: itt adják át az egész tanéves Honvéd Kadét Kupa vándorserlegeit is."
        ],
        img1: "https://placehold.co",
        img2: "https://placehold.co"
    }
];

const container = document.getElementById('eventsContainer');

function renderEvents(filter) {
    container.innerHTML = '';
    const filtered = filter === 'all' ? eventsData : eventsData.filter(ev => ev.organizerType === filter);
    filtered.forEach(ev => {
        const tagClass = ev.organizerType === 'hs' ? 'tag-hs' : 'tag-hm';
        const card = document.createElement('div');
        card.className = 'event-card';
        card.onclick = () => openModal(ev.id);
        card.innerHTML = `
            <div class="card-header">
                <span class="order-badge">${ev.order}</span>
                <span class="card-tag ${tagClass}">${ev.organizerName}</span>
            </div>
            <h2>${ev.title}</h2>
            <p>${ev.shortDesc}</p>
            <div class="card-footer"><span>Részletek és fotók megtekintése &rarr;</span></div>
        `;
        container.appendChild(card);
    });
}

function filterEvents(type, btnElement) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');
    renderEvents(type);
}

function openModal(id) {
    const ev = eventsData.find(item => item.id === id);
    if (!ev) return;
    const tagEl = document.getElementById('modalTag');
    tagEl.textContent = ev.organizerName;
    tagEl.className = 'card-tag ' + (ev.organizerType === 'hs' ? 'tag-hs' : 'tag-hm');
    document.getElementById('modalTitle').textContent = ev.title;
    document.getElementById('modalDate').textContent = "Időrendi besorolás: " + ev.order;
    document.getElementById('modalDesc').textContent = ev.fullDesc;
    const ul = document.getElementById('modalDetails');
    ul.innerHTML = '';
    ev.details.forEach(detail => {
        const li = document.createElement('li');
        li.textContent = detail;
        ul.appendChild(li);
    });
    document.getElementById('modalImg1').src = ev.img1;
    document.getElementById('modalImg2').src = ev.img2;
    document.getElementById('eventModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('eventModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function closeModalOutside(e) {
    if (e.target.id === 'eventModal') closeModal();
}

renderEvents('all');