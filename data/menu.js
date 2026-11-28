/* NO17 ROOF menü verisi. Medya eklemek için: assets/media/<slug>.mp4 + <slug>.webp koyup ilgili öğeye media:"<slug>" yazın. */
window.MENU = {
 "venue": {"name":"NO17 ROOF","tagline":"EAT · DRINK · ENJOY","address":"Kazımdirik Mah. 169 Sk. No:17A, Bornova, İzmir 35100","hours":[{"label":"Roof","time":"11.30 – 02.30"},{"label":"Club","time":"21.00 – 03.00"}],"phones":[{"label":"0533 483 75 17","tel":"+905334837517"},{"label":"0506 910 70 80","tel":"+905069107080"}],"instagram":"https://www.instagram.com/no17roof/","instagramHandle":"@no17roof","maps":"https://www.google.com/maps/search/?api=1&query=NO17%20ROOF%20Kaz%C4%B1mdirik%20Mah.%20169%20Sk.%20No%3A17A%20Bornova%20%C4%B0zmir"},
 "splash": {"media":null},
 "announcement": "Seçili yemekler 17.17'ye kadar 265 ₺  ·  Happy Hours 19.00'a kadar  ·  Gün boyu kampanyalar  ·  Rezervasyon 0533 483 75 17",
 "tabs": [{"id":"yemek","label":"Yemek"},{"id":"icecek","label":"İçecek"}],
 "campaigns": [{"category":"indirimli-1717","title":"17.17 İndirimli Yiyecekler","sub":"17.17'ye kadar","poster":"no17-special-burger"},{"category":"happy-hours","title":"Happy Hours","sub":"19.00'a kadar","poster":"red-flag"},{"category":"gun-boyu","title":"Gün Boyu Kampanyalar","sub":"Her saat, her gün","poster":"green-flag"}],
 "categories": [
  {"id":"indirimli-1717","name":"17.17 İndirimli Yiyecekler","group":"yemek","campaign":true,"note":"17.17'ye kadar geçerli","items":[
    {"id":"indirimli-1717-tavuklu-sezar-salata","name":"Tavuklu Sezar Salata","description":"Izgara tavuk parçaları, iceberg, sezar sos, parmesan, cherry domates, karamelize ceviz","price":265},
    {"id":"indirimli-1717-manti","name":"Mantı","description":"200 gr mantı, süzme yoğurt, tereyağlı sos","price":265},
    {"id":"indirimli-1717-penne-alfredo","name":"Penne Alfredo","description":"Tavuk göğsü, kültür mantarı, krema, parmesan peyniri","price":265},
    {"id":"indirimli-1717-schnitzel","name":"Schnitzel","description":"Coleslaw salata & el yapımı baby patates ile","price":265},
    {"id":"indirimli-1717-cokertme-kebabi-tavuk","name":"Çökertme Kebabı (Tavuk)","description":"150 gr marine tavuk, çıtır saman patates, hafif sarımsaklı süzme yoğurt, tereyağlı domates sos, közlenmiş domates & biber","price":265},
    {"id":"indirimli-1717-cheeseburger","name":"Cheeseburger","description":"150 gr dana köfte, cheddar, turşu, sarımsaklı aioli sosu","price":345},
    {"id":"indirimli-1717-izgara-kofte","name":"Izgara Köfte","description":"150 gr dana köfte, püre, közlenmiş domates & biber","price":345}
  ]},
  {"id":"happy-hours","name":"Happy Hours","group":"yemek","campaign":true,"note":"19.00'a kadar geçerli","items":[
    {"id":"happy-hours-efes-fici-50-cl","name":"Efes Fıçı 50 cl","price":150},
    {"id":"happy-hours-penne-makarna-50-cl-efes-fici","name":"Penne Makarna + 50 cl Efes Fıçı","description":"kremalı & körili","price":225},
    {"id":"happy-hours-citir-tavuk-patates-kizartmasi-50-cl-efes-fici","name":"Çıtır Tavuk & Patates Kızartması + 50 cl Efes Fıçı","price":295},
    {"id":"happy-hours-patates-bravas-stella","name":"Patates Bravas & Stella","description":"El yapımı bebek patatesler, sarımsak aioli, parmesan peyniri ve taze maydanoz & Stella şişe","price":295},
    {"id":"happy-hours-chicken-burger-patates-kizartmasi-50-cl-efes-fici","name":"Chicken Burger & Patates Kızartması + 50 cl Efes Fıçı","price":325},
    {"id":"happy-hours-sangria-1-lt","name":"Sangria 1 lt","description":"Kırmızı şarap, ahududu likörü, portakal likörü, karayip romu, lime, portakal, yeşil elma, sprite","price":690}
  ]},
  {"id":"gun-boyu","name":"Gün Boyu Kampanyalar","group":"yemek","campaign":true,"note":"Gün boyu geçerli","items":[
    {"id":"gun-boyu-sicak-sarap","name":"Sıcak Şarap","price":210},
    {"id":"gun-boyu-1-1-tequila-shot","name":"1+1 Tequila Shot","price":275},
    {"id":"gun-boyu-50-cl-efes-fici-tequila-shot","name":"50 cl Efes Fıçı + Tequila Shot","price":300},
    {"id":"gun-boyu-1-1-jagermeister-shot","name":"1+1 Jägermeister Shot","price":300},
    {"id":"gun-boyu-50-cl-efes-fici-jagermeister-shot","name":"50 cl Efes Fıçı + Jägermeister Shot","price":325},
    {"id":"gun-boyu-gunun-kokteyli","name":"Günün Kokteyli","description":"Diss","price":295},
    {"id":"gun-boyu-1-1-haftanin-kokteyli","name":"1+1 Haftanın Kokteyli","description":"Early Bird","price":590},
    {"id":"gun-boyu-1-1-kuzu-kulagi","name":"1+1 Kuzu Kulağı","price":590},
    {"id":"gun-boyu-5-li-efes-kova","name":"5'li Efes Kova","price":1090}
  ]},
  {"id":"eslikciler","name":"Eşlikçiler","group":"yemek","items":[
    {"id":"eslikciler-tursu","name":"Turşu","description":"Mısır & bamya & karnıbahar & salatalık","price":150},
    {"id":"eslikciler-karisik-tursu","name":"Karışık Turşu","description":"Mısır turşusu, bamya turşusu, karnıbahar turşusu, salatalık turşusu","price":250},
    {"id":"eslikciler-yesil-zeytin","name":"Yeşil Zeytin","price":125},
    {"id":"eslikciler-meyve-tabagi","name":"Meyve Tabağı","description":"Mevsim meyveleri ile servis edilir","price":300},
    {"id":"eslikciler-tuzlu-fistik","name":"Tuzlu Fıstık","price":125},
    {"id":"eslikciler-karisik-cerez","name":"Karışık Çerez","description":"Fıstık, fındık, kaju, badem, Antep fıstığı","price":175},
    {"id":"eslikciler-sarkuteri-tabagi","name":"Şarküteri Tabağı","price":350}
  ]},
  {"id":"salatalar","name":"Salatalar","group":"yemek","items":[
    {"id":"salatalar-tavuklu-sezar-salata","name":"Tavuklu Sezar Salata","description":"Iceberg marulu, sezar sos, parmesan peyniri, çeri domates, ızgara tavuk parçaları, karamelize ceviz","price":325},
    {"id":"salatalar-ton-balikli-salata","name":"Ton Balıklı Salata","description":"Karışık bahçe yeşillikleri, ton balığı, salatalık, çeri domates, mısır","price":350},
    {"id":"salatalar-bonfileli-akdeniz-salata","name":"Bonfileli Akdeniz Salata","description":"Akdeniz yeşillikleri, ızgara bonfile dilimleri, çeri domates, kavrulmuş file badem","price":425}
  ]},
  {"id":"atistirmaliklar","name":"Atıştırmalıklar & Paylaşımlıklar","group":"yemek","items":[
    {"id":"atistirmaliklar-narenciye-aromali-citir-patates-cipsi-yeni","name":"Narenciye Aromalı Çıtır Patates Cipsi","isNew":true,"description":"El yapımı çıtır patates, fesleğen ve narenciye aromalı yoğurt sos, taze maydanoz","price":200},
    {"id":"atistirmaliklar-patates-tabagi","name":"Patates Tabağı","description":"Baharatlı patates, ketçap & mayonez","price":235},
    {"id":"atistirmaliklar-cheddar-soslu-patates","name":"Cheddar Soslu Patates","description":"Cheddar sos","price":260},
    {"id":"atistirmaliklar-truflu-parmesanli-patates","name":"Trüflü Parmesanlı Patates","description":"Parmesan peyniri, trüf yağı, ince kıyım maydanoz","price":260},
    {"id":"atistirmaliklar-patates-bravas","name":"Patates Bravas","description":"El yapımı bebek patatesler, sarımsak aioli, parmesan peyniri ve taze maydanoz","price":290},
    {"id":"atistirmaliklar-citir-tavuk","name":"Çıtır Tavuk","description":"Çıtır tavuk parçaları, patates kızartması, chipotle mayonez, parmesan dokunuşu","price":320},
    {"id":"atistirmaliklar-karisik-citir-tabak","name":"Karışık Çıtır Tabak","description":"Patates, çıtır tavuk, mozzarella sticks, soğan halkası, sosis, dip soslar","price":460},
    {"id":"atistirmaliklar-ekstra-sos","name":"Ekstra Sos","description":"Sweet chili, ranch, barbekü, hardal, cheddar, sriracha","price":15}
  ]},
  {"id":"makarnalar","name":"Makarnalar","group":"yemek","items":[
    {"id":"makarnalar-penne-arrabbiata","name":"Penne Arrabbiata","description":"Acılı domates sos, siyah zeytin, taze fesleğen","price":275},
    {"id":"makarnalar-koz-domates-soslu-sebze-spagetti-yeni","name":"Köz Domates Soslu Sebze Spagetti","isNew":true,"description":"İnce şeritler halinde zeytinyağlı kabak ve havuç, köz domates sos ve ceviz","price":300},
    {"id":"makarnalar-spaghetti-bolognese","name":"Spaghetti Bolognese","description":"Dana kıyma, domates sos, soğan, sarımsak, fesleğen","price":325},
    {"id":"makarnalar-manti","name":"Mantı","description":"200 gr mantı, süzme yoğurt, tereyağlı sos","price":325},
    {"id":"makarnalar-penne-alfredo","name":"Penne Alfredo","description":"Tavuk göğsü, kültür mantarı, krema, parmesan peyniri","price":325},
    {"id":"makarnalar-fettuccine-alfredo","name":"Fettuccine Alfredo","description":"Tavuk göğsü, kültür mantarı, krema, parmesan peyniri","price":375},
    {"id":"makarnalar-fettuccine-di-mare","name":"Fettuccine Di Mare","description":"Domates sos, karides, kalamar, iç midye, çeri domates","price":445}
  ]},
  {"id":"burgerler","name":"Burgerler","group":"yemek","media":"no17-special-burger","items":[
    {"id":"burgerler-no-17-chicken-burger","name":"No:17 Chicken Burger","description":"Pesto sos, coleslaw salata, 150 gr tavuk, parmesan, cheddar, karamelize soğan, patates kızartması ile","price":325},
    {"id":"burgerler-doner-burger","name":"Döner Burger","description":"Et döner, karamelize soğan, domates, marul, ranch sos","price":400},
    {"id":"burgerler-classic-burger","name":"Classic Burger","description":"150 gr dana köfte, iceberg marulu, turşu, karamelize soğan, sarımsaklı aioli, patates kızartması ile","price":400},
    {"id":"burgerler-no-17-cheese-burger","name":"No:17 Cheese Burger","description":"150 gr dana köfte, füme dana kaburga, cheddar peyniri, turşu, sarımsaklı aioli, cheddar sos, patates kızartması ile","price":445},
    {"id":"burgerler-no-17-special-burger","name":"No:17 Special Burger","description":"150 gr dana köfte, incir bacon marmelat, cheddar peyniri, karamelize soğan, sarımsaklı aioli, patates kızartması ile","price":495,"media":"no17-special-burger"}
  ]},
  {"id":"pizzalar","name":"Pizzalar","group":"yemek","media":"sucuk-fest-pizza","items":[
    {"id":"pizzalar-margherita-pizza","name":"Margherita Pizza","description":"Domates sos, mozzarella peyniri, çeri domates, fesleğen","price":350},
    {"id":"pizzalar-vejetaryen-pizza","name":"Vejetaryen Pizza","description":"Domates sos, mozzarella peyniri, mantar, siyah zeytin, yeşil & kırmızı biber, mısır","price":385},
    {"id":"pizzalar-barbeku-soslu-pizza","name":"Barbekü Soslu Pizza","description":"Tavuk dilimleri, kırmızı soğan, biberler","price":425},
    {"id":"pizzalar-pizza-ai-cinque-formaggi-5-peynirli","name":"Pizza ai Cinque Formaggi (5 Peynirli)","description":"Domates sosu, mozzarella, İzmir tulum, isli çerkez peyniri, rokfor peyniri, parmesan ve fırın çıkışı taze roka","price":430},
    {"id":"pizzalar-mix-pizza","name":"Mix Pizza","description":"Domates sos, mozzarella peyniri, dana salam, dana sucuk, siyah zeytin, biberler, mısır","price":435},
    {"id":"pizzalar-sucuk-fest-pizza","name":"Sucuk Fest Pizza","description":"Domates sos, mozzarella peyniri, tulum peyniri, bol dana sucuk, karamelize soğan, kekik","price":445,"media":"sucuk-fest-pizza"},
    {"id":"pizzalar-ton-balikli-pizza","name":"Ton Balıklı Pizza","description":"Domates sos, mozzarella peyniri, ton balığı, mısır, kırmızı soğan, roka","price":450},
    {"id":"pizzalar-no-17-special-doner-pizza","name":"No:17 Special Döner Pizza","description":"Et döner, domates sos, mozzarella peyniri, karamelize soğan, roka, çeri domates","price":495}
  ]},
  {"id":"ana-yemekler","name":"Ana Yemekler","group":"yemek","items":[
    {"id":"ana-yemekler-sweet-chili-soslu-tavuk","name":"Sweet Chili Soslu Tavuk","description":"200 gr tavuk bonfile, kırmızı & yeşil biber, el yapımı kırmızı lahana salatası, patates kızartması","price":365},
    {"id":"ana-yemekler-kori-soslu-tavuk","name":"Köri Soslu Tavuk","description":"200 gr tavuk bonfile, kırmızı & yeşil biber, krema, el yapımı kırmızı lahana salatası, patates kızartması","price":365},
    {"id":"ana-yemekler-kremali-mantarli-tavuk","name":"Kremalı Mantarlı Tavuk","description":"200 gr tavuk bonfile, mantar, krema, el yapımı kırmızı lahana salatası, patates kızartması","price":365},
    {"id":"ana-yemekler-schnitzel","name":"Schnitzel","description":"Coleslaw salata & el yapımı baby patates ile","price":380},
    {"id":"ana-yemekler-tavuk-cokertme-kebabi","name":"Tavuk Çökertme Kebabı","description":"Çıtır saman patates, süzme yoğurt, tereyağlı domates sos, közlenmiş domates ve biber","price":380},
    {"id":"ana-yemekler-doner-cokertme-kebap","name":"Döner Çökertme Kebap","description":"Et döner, çıtır saman patates, süzme yoğurt, tereyağlı domates sos, közlenmiş domates ve biber","price":430},
    {"id":"ana-yemekler-izgara-kofte","name":"Izgara Köfte","description":"180 gr dana köfte, püre, közlenmiş domates ve biber","price":430},
    {"id":"ana-yemekler-et-cokertme-kebabi","name":"Et Çökertme Kebabı","description":"Çıtır saman patates, süzme yoğurt, tereyağlı domates sos, közlenmiş domates ve biber","price":495},
    {"id":"ana-yemekler-osso-buco","name":"Osso Buco","description":"300-350 gr ilikli dana incik, patates püresi, jus sos","price":640}
  ]},
  {"id":"signature-cocktails","name":"Signature Cocktails","group":"icecek","media":"green-flag","items":[
    {"id":"signature-cocktails-red-flag","name":"Red Flag","description":"Hibiscus infused gin, kavun likörü, nane, limon suyu, lemongrass","price":375,"media":"red-flag"},
    {"id":"signature-cocktails-hot-beet","name":"Hot Beet","description":"Tekila, kırmızı pancar, bal, Arnavut biberi, limon suyu","price":375},
    {"id":"signature-cocktails-pear-tonic","name":"Pear & Tonic","description":"Gin, el yapımı armutlu tonik","price":375},
    {"id":"signature-cocktails-red-radish","name":"Red Radish","description":"Votka, turp, bal, asit solüsyonu, maydanoz-havuç yağı","price":375},
    {"id":"signature-cocktails-anise-me","name":"Anise Me","description":"Parmesan infused votka, roka-anason çayı, asit solüsyonu, süt","price":375},
    {"id":"signature-cocktails-early-bird","name":"Early Bird","description":"Viski, Earl Grey çay, portakal şekeri, baharat karışımı","price":375},
    {"id":"signature-cocktails-kuzu-kulagi","name":"Kuzu Kulağı","description":"Gordon's cin, kuzu kulağı cordial, limon suyu","price":375},
    {"id":"signature-cocktails-green-flag","name":"Green Flag","description":"Tekila, brokoli, salatalık, limon suyu, lemongrass şurubu","price":375,"media":"green-flag"},
    {"id":"signature-cocktails-gaslighting","name":"Gaslighting","description":"Captain Morgan rom, safranlı mandalina reçeli, limon şekeri, asit solüsyonu","price":375},
    {"id":"signature-cocktails-quince-club","name":"Quince Club","description":"Viski, ayva cordial, karanfil, limon suyu, soda","price":375},
    {"id":"signature-cocktails-diss","name":"Diss","description":"Votka, ıspanak, elma, limon suyu","price":375},
    {"id":"signature-cocktails-love-bombing","name":"Love Bombing","description":"Gordon's gin, kırmızı orman meyveleri, tatlı-ekşi sos","price":375}
  ]},
  {"id":"klasik-kokteyller","name":"Klasik Kokteyller","group":"icecek","items":[
    {"id":"klasik-kokteyller-caipirinha","name":"Caipirinha","description":"Cachaça rom, lime, şeker şurubu, muskat","price":370},
    {"id":"klasik-kokteyller-long-island","name":"Long Island","description":"Cin, tekila, votka, rom, triple sec","price":420},
    {"id":"klasik-kokteyller-lynchburg","name":"Lynchburg","description":"Jack Daniel's, portakal likörü, limon suyu, şeker şurubu, top up sprite","price":390},
    {"id":"klasik-kokteyller-aperol-spritz","name":"Aperol Spritz","description":"Aperol, prosecco, soda","price":390},
    {"id":"klasik-kokteyller-negroni","name":"Negroni","description":"Gordon's cin, Campari, Cinzano Rosso","price":420},
    {"id":"klasik-kokteyller-margarita","name":"Margarita","description":"Jose Cuervo tekila, triple sec, lime suyu","price":370},
    {"id":"klasik-kokteyller-espresso-martini","name":"Espresso Martini","description":"Smirnoff votka, kahve likörü, espresso","price":370},
    {"id":"klasik-kokteyller-whiskey-sour","name":"Whiskey Sour","description":"Jack Daniel's, limon, şeker","price":370},
    {"id":"klasik-kokteyller-mojito","name":"Mojito","description":"Captain Morgan rom, lime, simple şurup, nane, soda","price":370},
    {"id":"klasik-kokteyller-old-fashioned","name":"Old Fashioned","description":"Jack Daniel's, şeker şurubu, Angostura bitter","price":390},
    {"id":"klasik-kokteyller-dry-martini","name":"Dry Martini","description":"Gordon's cin, Cinzano dry vermut","price":370},
    {"id":"klasik-kokteyller-cuba-libre","name":"Cuba Libre","description":"Captain Morgan rom, lime, kola","price":370},
    {"id":"klasik-kokteyller-pornstar-martini","name":"Pornstar Martini","description":"Vanilya votka, passion fruit likörü, passion fruit püresi, lime suyu, prosecco","price":420}
  ]},
  {"id":"kirmizi-saraplar","name":"Kırmızı Şaraplar","group":"icecek","items":[
    {"id":"kirmizi-saraplar-la-organik-idol-kalecik-karasi-okuzgozu-cab-sav-merlot","name":"La Organik İdol Kalecik Karası-Öküzgözü-Cab. Sav.-Merlot","prices":[{"label":"Kadeh","value":250},{"label":"Şişe","value":1200}]},
    {"id":"kirmizi-saraplar-la-organik-smyrna-cabernet-sauvignon","name":"La Organik Smyrna Cabernet Sauvignon","prices":[{"label":"Kadeh","value":350},{"label":"Şişe","value":1400}]},
    {"id":"kirmizi-saraplar-la-organik-monreve-tempranillo-shiraz","name":"La Organik Monreve Tempranillo-Shiraz","prices":[{"label":"Kadeh","value":500}]},
    {"id":"kirmizi-saraplar-sangria-1-lt","name":"Sangria 1 lt","description":"Kırmızı şarap, ahududu likörü, portakal likörü, karayip romu, lime, portakal, yeşil elma, sprite","price":990}
  ]},
  {"id":"beyaz-saraplar","name":"Beyaz Şaraplar","group":"icecek","items":[
    {"id":"beyaz-saraplar-la-organik-idol-sultaniye-ugni-blanc-chardonnay","name":"La Organik İdol Sultaniye-Ugni Blanc-Chardonnay","prices":[{"label":"Kadeh","value":250},{"label":"Şişe","value":1200}]},
    {"id":"beyaz-saraplar-la-organik-smyrna-sauvignon-blanc","name":"La Organik Smyrna Sauvignon Blanc","prices":[{"label":"Kadeh","value":350},{"label":"Şişe","value":1400}]},
    {"id":"beyaz-saraplar-la-organik-monreve-chardonnay-chenin-blanc","name":"La Organik Monreve Chardonnay-Chenin Blanc","prices":[{"label":"Kadeh","value":500}]}
  ]},
  {"id":"rose-saraplar","name":"Rosé Şaraplar","group":"icecek","items":[
    {"id":"rose-saraplar-la-organik-idol-kalecik-karasi","name":"La Organik İdol Kalecik Karası","prices":[{"label":"Kadeh","value":250},{"label":"Şişe","value":1200}]},
    {"id":"rose-saraplar-la-organik-smyrna-grenache-shiraz","name":"La Organik Smyrna Grenache-Shiraz","prices":[{"label":"Kadeh","value":350},{"label":"Şişe","value":1400}]}
  ]},
  {"id":"fici-biralar","name":"Fıçı Biralar","group":"icecek","items":[
    {"id":"fici-biralar-efes-33-cl","name":"Efes 33 cl","price":160},
    {"id":"fici-biralar-efes-50-cl","name":"Efes 50 cl","price":210},
    {"id":"fici-biralar-stella-33-cl","name":"Stella 33 cl","price":180},
    {"id":"fici-biralar-stella-50-cl","name":"Stella 50 cl","price":230},
    {"id":"fici-biralar-mexican-farki","name":"Mexican farkı","price":30}
  ]},
  {"id":"sise-biralar","name":"Şişe Biralar","group":"icecek","items":[
    {"id":"sise-biralar-efes-pilsen-50-cl","name":"Efes Pilsen 50 cl","price":240},
    {"id":"sise-biralar-efes-malt-50-cl","name":"Efes Malt 50 cl","price":240},
    {"id":"sise-biralar-bomonti-filtresiz-50-cl","name":"Bomonti Filtresiz 50 cl","price":260},
    {"id":"sise-biralar-beck-s-50-cl","name":"Beck's 50 cl","price":260},
    {"id":"sise-biralar-belfast-50-cl","name":"Belfast 50 cl","price":260},
    {"id":"sise-biralar-ozel-seri-50-cl","name":"Özel Seri 50 cl","price":250},
    {"id":"sise-biralar-miller-lime-33-cl","name":"Miller Lime 33 cl","price":250},
    {"id":"sise-biralar-miller-33-cl","name":"Miller 33 cl","price":250},
    {"id":"sise-biralar-bud-50-cl","name":"Bud 50 cl","price":270},
    {"id":"sise-biralar-stella-45-cl","name":"Stella 45 cl","price":270},
    {"id":"sise-biralar-efes-glutensiz-50-cl","name":"Efes Glutensiz 50 cl","price":300},
    {"id":"sise-biralar-corona-35-5-cl","name":"Corona 35.5 cl","price":300},
    {"id":"sise-biralar-amsterdam-50-cl","name":"Amsterdam 50 cl","price":340},
    {"id":"sise-biralar-hoegaarden-33-cl","name":"Hoegaarden 33 cl","price":340}
  ]},
  {"id":"shotlar","name":"Shotlar","group":"icecek","items":[
    {"id":"shotlar-tequila-shot","name":"Tequila Shot","price":150},
    {"id":"shotlar-smirnoff-vodka-shot","name":"Smirnoff Vodka Shot","price":150},
    {"id":"shotlar-pickleback-shot","name":"Pickleback Shot","description":"Jameson & turşu suyu","price":175},
    {"id":"shotlar-bumbu-shot","name":"Bumbu Shot","price":175},
    {"id":"shotlar-jagermeister-shot","name":"Jägermeister Shot","price":175},
    {"id":"shotlar-baileys-shot","name":"Baileys Shot","price":175},
    {"id":"shotlar-skinos-shot","name":"Skinos Shot","price":175},
    {"id":"shotlar-villa-massa-limoncello-shot","name":"Villa Massa Limoncello Shot","price":175},
    {"id":"shotlar-kahlua-shot","name":"Kahlúa Shot","price":175},
    {"id":"shotlar-jack-daniel-s-shot","name":"Jack Daniel's Shot","price":175},
    {"id":"shotlar-jack-apple-shot","name":"Jack Apple Shot","price":175},
    {"id":"shotlar-jack-honey-shot","name":"Jack Honey Shot","price":175},
    {"id":"shotlar-jack-fire-shot","name":"Jack Fire Shot","price":175},
    {"id":"shotlar-jack-blackberry-shot","name":"Jack Blackberry Shot","price":175},
    {"id":"shotlar-don-julio-shot","name":"Don Julio Shot","price":275}
  ]},
  {"id":"cin","name":"Cin","group":"icecek","items":[
    {"id":"cin-gordon-s-5-cl","name":"Gordon's 5 cl","price":300},
    {"id":"cin-tanqueray-5-cl","name":"Tanqueray 5 cl","price":450},
    {"id":"cin-tanqueray-no-ten-5-cl","name":"Tanqueray No. Ten 5 cl","price":500},
    {"id":"cin-hendrick-s-5-cl","name":"Hendrick's 5 cl","price":550}
  ]},
  {"id":"votka","name":"Votka","group":"icecek","items":[
    {"id":"votka-smirnoff-5-cl","name":"Smirnoff 5 cl","price":300},
    {"id":"votka-beluga-5-cl","name":"Beluga 5 cl","price":600},
    {"id":"votka-belvedere-5-cl","name":"Belvedere 5 cl","price":500}
  ]},
  {"id":"viski","name":"Viski","group":"icecek","items":[
    {"id":"viski-jameson-5-cl","name":"Jameson 5 cl","price":375},
    {"id":"viski-johnnie-walker-black-label-5-cl","name":"Johnnie Walker Black Label 5 cl","price":400},
    {"id":"viski-johnnie-walker-black-ruby-5-cl","name":"Johnnie Walker Black Ruby 5 cl","price":400},
    {"id":"viski-jack-daniel-s-5-cl","name":"Jack Daniel's 5 cl","price":400},
    {"id":"viski-singleton-5-cl","name":"Singleton 5 cl","price":450},
    {"id":"viski-gentleman-jack-5-cl","name":"Gentleman Jack 5 cl","price":500},
    {"id":"viski-jack-daniel-s-bonded-5-cl","name":"Jack Daniel's Bonded 5 cl","price":550},
    {"id":"viski-jack-daniel-s-single-barrel-5-cl","name":"Jack Daniel's Single Barrel 5 cl","price":600},
    {"id":"viski-caol-ila-5-cl","name":"Caol Ila 5 cl","price":600},
    {"id":"viski-talisker-5-cl","name":"Talisker 5 cl","price":600},
    {"id":"viski-woodford-rye-5-cl","name":"Woodford Rye 5 cl","price":550}
  ]},
  {"id":"tekila-rom","name":"Tekila & Rom","group":"icecek","items":[
    {"id":"tekila-rom-olmeca-5-cl","name":"Olmeca 5 cl","price":300},
    {"id":"tekila-rom-captain-morgan-5-cl","name":"Captain Morgan 5 cl","price":300},
    {"id":"tekila-rom-don-julio-5-cl","name":"Don Julio 5 cl","price":550}
  ]},
  {"id":"likorler","name":"Likörler","group":"icecek","items":[
    {"id":"likorler-baileys","name":"Baileys","price":275},
    {"id":"likorler-malibu","name":"Malibu","price":275},
    {"id":"likorler-campari","name":"Campari","price":300},
    {"id":"likorler-jagermeister","name":"Jägermeister","price":300}
  ]},
  {"id":"soft-icecekler","name":"Soft İçecekler","group":"icecek","items":[
    {"id":"soft-icecekler-coca-cola","name":"Coca-Cola","price":165},
    {"id":"soft-icecekler-coca-cola-zero","name":"Coca-Cola Zero","price":165},
    {"id":"soft-icecekler-fanta","name":"Fanta","price":165},
    {"id":"soft-icecekler-sprite","name":"Sprite","price":165},
    {"id":"soft-icecekler-fuse-tea-seftali-limon","name":"Fuse Tea Şeftali / Limon","price":165},
    {"id":"soft-icecekler-red-bull","name":"Red Bull","price":190},
    {"id":"soft-icecekler-red-bull-sugar-free","name":"Red Bull Sugar Free","price":190},
    {"id":"soft-icecekler-soda","name":"Soda","price":100},
    {"id":"soft-icecekler-su","name":"Su","price":45},
    {"id":"soft-icecekler-alkolsuz-meyve-kokteyli","name":"Alkolsüz Meyve Kokteyli","price":240},
    {"id":"soft-icecekler-churchill","name":"Churchill","price":145}
  ]},
  {"id":"kahve","name":"Kahve","group":"icecek","items":[
    {"id":"kahve-espresso","name":"Espresso","price":120},
    {"id":"kahve-double-espresso","name":"Double Espresso","price":190},
    {"id":"kahve-americano","name":"Americano","price":175},
    {"id":"kahve-latte","name":"Latte","price":180},
    {"id":"kahve-caramel-macchiato","name":"Caramel Macchiato","price":190},
    {"id":"kahve-caramel-latte","name":"Caramel Latte","price":190},
    {"id":"kahve-mocha","name":"Mocha","price":190},
    {"id":"kahve-white-mocha","name":"White Mocha","price":190},
    {"id":"kahve-cappuccino","name":"Cappuccino","price":190},
    {"id":"kahve-flat-white","name":"Flat White","price":220},
    {"id":"kahve-ekstra-shot","name":"Ekstra Shot","price":50},
    {"id":"kahve-turk-kahvesi","name":"Türk Kahvesi","price":175}
  ]},
  {"id":"tatli","name":"Tatlı","group":"yemek","media":"pistachio-semifreddo","items":[
    {"id":"tatli-pistachio-semifreddo","name":"Pistachio Semifreddo","description":"Böğürtlen sos, Antep fıstığı krokan, limon zest","price":200,"media":"pistachio-semifreddo"},
    {"id":"tatli-white-chocolate-mousse","name":"White Chocolate Mousse","description":"Orman meyveli sos, çilek, muz, karamelize ceviz crumble","price":200}
  ]}
 ]
};
