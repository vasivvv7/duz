/* Kartlar. Hər sətir bir kartdır:  <səviyyə><bayraqlar>|<mətn>
   səviyyə: 1 yüngül, 2 orta, 3 odlu
   p     — hamı bir yerdə olmalıdır (onlayn "uzaqdayıq" rejimində çıxmır)
   t30   — 30 saniyəlik taymer
   {x}   — təsadüfi başqa oyunçunun adı. Ada şəkilçi YAPIŞDIRMA ("{x} haqqında", "{x} ilə").
   Yeni kartı həmişə siyahının SONUNA əlavə et ki, "çıxmış kartlar" yaddaşı qarışmasın. */
window.PACKS = {
yungul: { name: 'Yüngül', note: 'Hamı üçün, isinmək üçün', t: `
1|Ən son nəyə görə ağlamısan?
1|Telefonunda ən çox vaxtını yeyən tətbiq hansıdır? Ekran vaxtını aç, göstər.
1|Uşaqlıqda ən böyük qorxun nə idi?
1|Heç kimin bilmədiyi qəribə bir vərdişini de.
1|Ən son nə vaxt yalan demisən? Nə idi?
1|Hansı mahnını sevdiyini deməyə utanırsan?
1|Məktəbdə aldığın ən biabırçı qiymət hansı idi?
1|Bir günlük görünməz olsan, birinci hara gedərdin?
1|Yuxuda danışırsan, yoxsa xoruldayırsan?
1|Ən uğursuz saç düzümün necə idi?
1|İndiyə qədər yediyin ən pis yemək nə olub və onu kim bişirmişdi?
1|Axırıncı dəfə nəyi "Google"da axtarmısan?
1|Ən son kimin "story"sinə gizlicə baxmısan?
1|Bir ay telefonsuz, yoxsa bir ay şirinsiz?
1|Özün haqqında uydurduğun ən uğurlu yalan nə olub?
1|Hansı məşhurla bir axşam yemək yemək istərdin?
2|Aldığın hədiyyələrdən hansını heç vaxt istifadə etməmisən?
2|Kiməsə oxuyub cavab yazmadığın mesaj var? Niyə yazmamısan?
2|Özündə nəyi dəyişərdin?
2|Ən utancverici ictimai yer hadisən nə olub?
2|İşdən və ya dərsdən yayınmaq üçün dediyin ən yaxşı bəhanə nə olub?
2|Kiminsə arxasınca danışarkən tutulmusan?
2|Pulunu ən axmaq nəyə xərcləmisən?
2|Hansı sənətin sahibi olsan, hamını yola verərdin?
2|Səhvən başqa adama göndərdiyin ən pis mesaj nə idi?
2|Hansı mövzuda özünü bilən kimi göstərirsən, amma heç nə bilmirsən?
2|Duşda oxuyursan? Son oxuduğun mahnını de.
2|Bu otaqda olanlardan birinin həyatını bir günlük yaşasaydın, kiminkini seçərdin?
2|{x} haqqında ilk təəssüratın nə idi?
2|Ən uzun neçə gün çimməmisən?
3|Səni ən çox qısqandıran şey nədir?
3|Hansı səhvini hələ də özünə bağışlamırsan?
3|Hansı arzundan başqaları nə deyər deyə əl çəkmisən?
3|Valideynlərinin hələ də bilmədiyi bir şeyi de.
3|Özünü ən tənha hiss etdiyin an nə vaxt olub?
3|On il əvvəlki özünə bir cümlə desən, nə deyərdin?
`, d: `
1t30|30 saniyə gülmə. Qalanlar səni güldürməyə çalışsın.
1t20|20 saniyə toyuq kimi danış.
1|Növbəti növbənə qədər hər cümləni "vallah" ilə bitir.
1t30|Hava proqnozu aparıcısı kimi sabahkı havanı danış.
1|Telefonundakı beşinci şəkli aç və hekayəsini danış.
1t30|Tək ayaq üstə 30 saniyə dur, əlifbanı say.
1|Dilinlə burnuna çatmağa çalış.
1|{x} kimi danış və gül, qalanlar oxşarlığı qiymətləndirsin.
1t20|20 saniyə robot kimi rəqs et.
1|Bir əşya götür və onu bizə bir milyon manata satmağa çalış.
1t15|15 saniyəyə on meyvə adı say.
1|"Qırx küp, qırxının da qulpu qırıq küp" — üç dəfə tez de.
1|Ən sevdiyin mahnının nəqəratını bütün səsinlə oxu.
1t30|30 saniyə futbol şərhçisi kimi otaqda baş verənləri danış.
2|Son zəng etdiyin adama zəng et və ona "Doğum günün mübarək" oxu.
2|Üzünün ən gülməli selfisini çək və hamıya göstər.
2p|Başqasının ayaqqabısını geyin, növbəti növbənə qədər çıxarma.
2|Telefon klaviaturasına burnunla "mən dahiyəm" yaz və göstər.
2p|{x} sənə yeni saç düzümü etsin. Bir raund elə qal.
2t30|30 saniyə görünməz iplə dartışma oyna.
2|Bütün oyunçulara bir-bir səmimi kompliment de.
2t60|Bir dəqiqə yalnız sual cümlələri ilə danış. Çaşsan, uduzdun.
2|Gözüyumulu bir pişik çək və hamıya göstər.
2p|Bir raund stulda yox, yerdə otur.
2t30|{x} üçün 30 saniyəlik tərif nitqi de, sanki toydasan.
3|Qalanların seçdiyi bir sözü "status"una yaz, 10 dəqiqə qalsın.
3|Ailə qrupuna təkcə bir toyuq emojisi göndər, heç nə izah etmə.
3p|Qonşu masadan və ya otaqdan bir nəfərə "Səni haradansa tanıyıram" de.
3|Ən köhnə şəklini tap və hamıya göstər.
` },

dostlar: { name: 'Dostlar', note: 'Bir-birinizi yaxşı tanıyırsınızsa', t: `
1|Bu qrupda ən çox gecikən kimdir?
1|Kimə pul borc versən, geri almazsan?
1|{x} haqqında ən çox nəyi xoşlayırsan?
1|Bu qrupda ən pis dadı kimindir: musiqi, yemək, geyim?
1|Dostlarından birinə hələ də qaytarmadığın əşya var?
1|Kiminlə səyahətə getməzdin? Niyə?
1|Bizim qrupda yazılanlardan nəyi oxumadan keçirsən?
1|{x} ilə ilk görüşünüzü necə xatırlayırsan?
1|Bu otaqda sirri ən tez kim yayar?
1|Hansı dostun sənə həmişə eyni əhvalatı danışır?
2|{x} haqqında kiməsə nə demisən ki, özünə deməmisən?
2|Bu otaqda kimin telefonunu bir saatlıq əlinə almaq istərdin?
2|Dostlarından kimin sevgilisini (keçmiş və ya indiki) bəyənməmisən?
2|Dostuna görə yalan demisən? Danış.
2|Bizdən kimisə "mute" etmisən?
2|Dostlarından kimi daha çox qısqanırsan və niyə?
2|{x} sənin yerində olsaydı, nəyi daha yaxşı edərdi?
2|Bu otaqdakılardan kimə gecə üçdə zəng edərdin?
2|Planı ləğv etmək üçün bizə hansı yalanı demisən?
2|Hansı dostunun şəklini bəyənib, əslində pis çıxdığını düşünmüsən?
2|Bu otaqdakıları ən ağıllıdan başlayaraq sırala.
2|{x} səni ən çox nə vaxt əsəbiləşdirib?
2|Dostluğunuzda kim daha çox çalışır: sən, yoxsa {x}?
2|Dostlarından gizlətdiyin bir alış-veriş var?
3|Dostunun sevgilisindən xoşun gəlib?
3|Hansı dostluğun bitməsinə peşmansan?
3|Bu otaqda kiməsə demədiyin üzr var? İndi de.
3|{x} haqqında nəyi heç vaxt ona deməmisən?
3|Bizdən birinin sirrini başqasına danışmısan?
3|Dostundan pul gizlədib "yoxdur" demisən? Kimə?
3|Bu qrupdan birini çıxarmalı olsan, kim olardı?
3|Dostlarından kim sənə ən çox zərər vurub?
3|Bizim yanımızda özünü olduğundan fərqli göstərdiyin nə var?
3|Dostunun uğuruna sevinə bilmədiyin olub?
3|Beş il sonra bu otaqdakılardan kiminlə danışmayacaqsan?
`, d: `
1|Hər kəsə bir heyvan seç və niyə olduğunu izah et.
1|{x} ilə baxışma yarışı et. Birinci gülən uduzur.
1|Qrupa son çəkdiyin üç şəkildən birini at.
1t30|{x} haqqında 30 saniyəlik reklam çəkilişi oyna.
1|Hamının ayaqüstü ləqəbini uydur. Oyun bitənə qədər elə çağırın.
1t30|{x} necə telefonla danışır? Göstər.
2|{x} sənin adından qrupa bir mesaj yazsın.
2|"Notes"dakı axırıncı qeydini ucadan oxu.
2|Zəng tarixçəndə ən çox danışdığın üç adamı göstər.
2|{x} sənə bir sual versin. Cavabı yalnız "hə" ola bilər.
2|Ən son axtardığın beş şeyi ucadan oxu.
2|Dostlarından birinə "Səninlə ciddi danışmalıyam" yaz, bir raund gözlə, sonra izah et.
2p|{x} səni kürəyində otağın o biri başına aparsın, ya da əksinə.
2|Köhnə bir şəklinə bax və o vaxtkı özünü yamsıla.
2t60|Hamı sənə sual versin, bir dəqiqə yalnız düz cavab ver.
2|{x} haqqında dörd misralıq şeir uydur.
2|{x} bir rəqəm desin. Qalereyanda həmin nömrəli şəkli aç, göstər.
2t45|45 saniyə {x} ol. Qalanlar sənə onun adı ilə müraciət etsin.
3|Telefonunu {x} üçün aç, 30 saniyə qalereyana baxsın.
3|Son yazışmandan bir cümləni ucadan oxu.
3|Qalanlar razılaşıb bir şəkil seçsin, onu "story"də 10 dəqiqə saxla.
3|Çoxdan danışmadığın bir dosta "Darıxmışam" yaz.
3|{x} sənin profil şəklini seçsin, sabaha qədər qalsın.
3|Hamıya bir-bir "Səndə dəyişərdim" cümləsini davam etdir.
3|Səsli mesaj yaz: "Sən haqlı idin". {x} kimə göndəriləcəyini seçsin.
` },

cutluk: { name: 'Cütlük', note: 'İki nəfər və ya cütlüklər üçün', t: `
1|Mənimlə birinci görüşdə nə düşünürdün?
1|Səncə, kim birinci vurulub?
1|Birlikdə ən gözəl günümüz hansı idi?
1|Mənim hansı vərdişim səni güldürür?
1|Mənim haqqımda dostlarına nə danışmısan?
1|Hansı mahnı sənə bizi xatırladır?
1|Birlikdə hara getmək istərdin?
1|Mənim hansı geyimim ən çox xoşuna gəlir?
1|Məndən aldığın hədiyyələrdən hansı sənin deyildi?
2|Məni ən çox nə vaxt qısqanmısan?
2|Mübahisələrimizdən hansında əslində sən haqsız idin?
2|Mənə demədiyin kiçik bir yalan var?
2|Mənim ailəmdə kimdən çəkinirsən?
2|Bizim haqqımızda nədən qorxursan?
2|Mənim telefonuma gizlicə baxmısan?
2|Məndə bir şeyi dəyişsən, nə olardı?
2|Ən romantik anımız hansı olub?
2|Mən yanında olmayanda nəyimi axtarırsan?
2|Mənə nəyi deməyə söz tapmırsan?
2|Beş il sonra bizi necə görürsən?
3|Ayrılmağı düşündüyün an olub?
3|Keçmişindən hansı adamla məni müqayisə etmisən?
3|Mənə bağışlaya bilmədiyin nə var?
3|Mən nə etsəm, dərhal gedərdin?
3|Bizim münasibətdə nə çatmır?
3|Məndən gizlətdiyin yazışma var?
3|Sevildiyini ən çox nə vaxt hiss edirsən?
3|Məndən nəyi istəməyə utanırsan?
`, d: `
1t60|Bir dəqiqə danışmadan bir-birinizin gözünə baxın.
1|Tərəf müqabilinə üç səbəb de: onu niyə seçmisən.
1p|Bir mahnı qoy və birlikdə yavaş rəqs edin.
1|Tanış olduğunuz günü iki dəqiqəyə təsvir et.
1|Onun gülüşünü yamsıla.
1|Telefonunda onun ən sevdiyin şəklini tap və niyəsini de.
2p|Əlini tut və növbəti növbənə qədər buraxma.
2p|Ona bir dəqiqə çiyin masajı et.
2|Ona dörd misralıq sevgi şeiri de. Qafiyə vacibdir.
2|Ona ad günündəki kimi səsli mesaj yaz və göndər.
2|Onun adını telefonunda ən şirin ləqəblə saxla.
2p|Alnından öp və bir arzu tut.
2|Birlikdə görəcəyiniz üç şeyin siyahısını yaz.
2p|Gözünü yum. Üç nəfər əlini uzatsın, hansının onun əli olduğunu tap.
3p|Onu elə qucaqla ki, sanki bir il görməmisən.
3|Söz ver: bu həftə onun istədiyi bir şeyi edəcəksən. Nə olduğunu o desin.
3p|Qulağına heç kimin eşitmədiyi bir cümlə pıçılda.
3|İlk mesajlaşmanızı tapıb ucadan oxu.
` },

aile: { name: 'Ailə', note: 'Böyüklər və uşaqlar bir yerdə', kid: 1, t: `
1|Bu ailədə ən dadlı yeməyi kim bişirir?
1|Uşaqlıqda ən çox kimdən danlaq eşitmisən?
1|Ən sevdiyin nağıl hansı idi?
1|Kimsə görmədən yediyin ən dadlı şey nə olub?
1|Ailədə ən çox kim xoruldayır?
1|{x} haqqında ən gülməli xatirən hansıdır?
1|Superqüvvən olsaydı, nə olardı?
1|Böyüyəndə nə olmaq istəyirdin?
1|Evdə ən çox hansı işi görməyi sevmirsən?
1|Ən sevdiyin bayram hansıdır və niyə?
1|Məktəbdə ən sevmədiyin dərs hansı idi?
1|Ailəmizi bir heyvan sürüsü kimi təsvir et: kim nədir?
2|Evdə sındırıb başqasının üstünə atdığın nə olub?
2|Valideynindən gizlətdiyin bir qiymət olub?
2|Ailədə kimə oxşamaq istəyirsən?
2|{x} üçün nə etmək istəyirdin, amma vaxt tapmadın?
2|Ailədən kim sirr saxlaya bilmir?
2|Ən çox hansı ailə səfərini yada salırsan?
2|Kiməsə görə fəxr etdiyin anı danış.
2|Evin qaydalarından hansını dəyişərdin?
3|Ailədən kimə çoxdan "çox sağ ol" deməmisən? İndi de.
3|Uşaqlığında nəyi səhv başa düşmüsən?
3|Ailənin sənə öyrətdiyi ən vacib şey nədir?
`, d: `
1t30|30 saniyə pinqvin kimi gəz.
1|Üç heyvanı səssiz göstər, qalanlar tapsın.
1|{x} üçün kağızdan bir hədiyyə düzəlt.
1t20|20 saniyəyə otaqda beş qırmızı əşya tap.
1|Ailədən birini yamsıla, qalanlar tapsın.
1|Uşaqlıqda bildiyin bir şeiri de.
1p|Hamı ilə bir-bir "beşlik" vur və yaxşı söz de.
1t30|Yalnız jestlərlə bir film göstər.
1|Dillə danışmadan "çay istəyirəm" de.
1p|Kitabı başının üstündə saxlayıb otağı keç.
2|Nənə və ya babaya zəng et, halını soruş.
2t30|{x} ilə güzgü oyunu: 30 saniyə onun hər hərəkətini təkrarla.
2|Uydurma nağıl başla. Hər kəs bir cümlə əlavə etsin.
2p|Hamıya çay və ya su gətir.
2t60|Bir dəqiqə yalnız mahnı oxuyaraq danış.
2p|{x} ilə kürək-kürəyə oturun və birlikdə ayağa qalxın.
3p|Sabah səhər yeməyini hazırlayacağına söz ver.
3|Ailənin hər üzvünə bir təşəkkür de.
` },

baki: { name: 'Bakı', note: 'Şəhəri tanıyanlar üçün', t: `
1|Bulvarda ən çox kiminlə gəzmisən?
1|Metroda yatıb stansiyanı keçmisən? Hansını?
1|Dönəri harada ən yaxşı edirlər? Cavabını müdafiə et.
1|Taksi sürücüsü ilə ən qəribə söhbətin nə olub?
1|Şəhərin hansı rayonunda heç vaxt yaşamazdın?
1|Xəzri əsəndə başına gələn ən gülməli şey nədir?
1|Toyda ən uzun nə qədər rəqs etmisən?
1|"Beş dəqiqəyə ordayam" deyəndə əslində harada olursan?
1|Çay süfrəsində ən çox qeybəti kim edir?
2|Toya hədiyyə üçün zərfə ən az nə qədər qoymusan?
2|Tanış vasitəsilə nəyi düzəltmisən?
2|Avtobusda pul verməmisən? Danış.
2|İçərişəhərdə kiminlə görüşmüsən ki, indi danışmırsan?
2|Kafedə hesabı görüb qorxduğun olub? Harada?
2|Kreditlə aldığın ən mənasız şey nədir?
2|Toyda tanımadığın adamla qohum kimi danışmısan?
2|Tıxacda dediyin ən ağır söz nədir? Yarısını de.
2|Qonşularından hansını heç cür sevmirsən?
3|Qohumlardan kimin toyuna getməmək üçün yalan demisən?
3|Bakıda heç vaxt qayıtmadığın yer var? Niyə?
3|Bulvarda kimisə görüb yolunu dəyişmisən? Kimi?
3|"El nə deyər" deyə etmədiyin nə olub?
`, d: `
1t30|30 saniyə bazar satıcısı kimi pomidor sat.
1|Metrodakı kimi elan et: "Ehtiyatlı olun, qapılar bağlanır". Növbəti stansiyanı uydur.
1t30|Taksi sürücüsü ol, {x} isə sərnişin. 30 saniyə söhbət edin.
1|Toy tamadası kimi {x} haqqında sağlıq de.
1p|Yallı başla, hamı qoşulsun.
1t30|"Yeddi gözəl"dən tut "Sarı gəlin"ə qədər: bildiyin muğam tərzində bir cümlə oxu.
1|Xala kimi soruş: "{x}, nə vaxt evlənirsən?" və dalını gətir.
2p|Bir mahnı qoy, tək ortada oyna, qalanlar əl çalsın.
2|Qohuma zəng et, 30 saniyə yalnız "hə, sağ ol, can" de.
2|Meyxana: {x} haqqında iki bənd uydur.
2t45|45 saniyə qonşu nənə ol: həyətdə kim nə edir, danış.
2|Hesab üstündə "mən verirəm" davasını {x} ilə səhnələşdir.
2t30|Yol polisi ol və {x} üçün cərimə yaz.
3|Bibinə və ya xalana "Mənə qız/oğlan tapdın?" yaz və göstər.
3p|Pəncərədən və ya eyvandan "Bakı, səni sevirəm!" qışqır.
3|"Story"yə bulvar şəkli qoy və yaz: "Kimsə var?"
` },

adult: { name: '18+', note: 'Ən böyük paket', adult: 1, t: `
1|İlk öpüşün neçə yaşında, harada və kiminlə olub?
1|Qarşı tərəfdə birinci nəyə baxırsan? Düzünü de.
1|Ən uğursuz öpüşün necə olub?
1|İlk görüşdə öpüşərsən?
1|Səni ən tez nə həyəcanlandırır: səs, qoxu, yoxsa baxış?
1|Bu otaqda ən seksi səs kimindir?
1|Bədəninin ən bəyəndiyin yeri haradır?
1|İşıq açıq, yoxsa sönülü?
1|Çılpaq yatırsan?
1|Kiməsə görə alt paltarı seçmisən?
1|Tanışlıq tətbiqlərindən istifadə etmisən? Ən qəribə görüşünü danış.
1|Ən çox işə yarayan flört cümlən hansıdır?
1|Sənə deyilən ən qəribə flört cümləsi nə olub?
1|Yaşca özündən böyüklə, yoxsa kiçiklə?
1|Səhər, yoxsa gecə?
1|Neçə nəfərlə öpüşmüsən? Təxmini də olar.
1|İlk dəfə kimə görə yuxusuz qalmısan?
1|Bu otaqda kim ən yaxşı öpüşür, səncə?
1|Boyun, qulaq, yoxsa bel? Zəif yerin haradır?
1|Hansı məşhurla bir gecə keçirərdin?
1|Ən seksi hesab etdiyin peşə hansıdır?
1|Öpüşərkən gözünü açmısan? Nə gördün?
1|Romantik axşam üçün sənin mütləq mahnın hansıdır?
1|Sənin üçün ən böyük "turn off" nədir?
1|Flört edib sonra qaçmısan?
1|Kiminsə dodağına baxa-baxa dediyini eşitmədiyin olub?
1|İdman zalında kiməsə görə məşq etmisən?
1|Heç birinci sən yazmısan? Nə yazmısan?
1|Keçmişindən kimsə indi yazsa, cavab verərsən?
1|Sevişmədən neçə ay qala bilərsən?
2|Ən qəribə harada sevişmisən?
2|Bu otaqda kiminlə bir gecə keçirərdin? "Heç kim" cavabı keçmir.
2|Birgecəlik münasibətin olub? Səhəri necə idi?
2|Dostunla öpüşmüsən? Sonra nə oldu?
2|Çılpaq şəkil göndərmisən? Kimə, hansı bəhanə ilə?
2|Yataqda ən çox nədən utanırsan?
2|Yataqda eşitdiyin ən pis cümlə nə olub?
2|Yataqda eşitdiyin ən yaxşı kompliment nə olub?
2|Kimisə başqasının adı ilə çağırmısan?
2|Yaxalanmısan? Kim tutub?
2|Ən uzun və ən qısa "sessiyan" nə qədər çəkib?
2|Keçmiş sevgilinlə yenidən yatmısan?
2|Sevişərkən başqasını düşünmüsən?
2|Hansı xəyalını heç kimə deməmisən?
2|{x} haqqında heç "ola bilərdi" deyə düşünmüsən?
2|İşdən və ya dərsdən kiməsə qarşı xəyal qurmusan?
2|Yalandan orqazm göstərmisən? Neçə dəfə?
2|Ən son nə vaxt sevişmisən?
2|Erotik film izləyirsən? Nə tez-tez?
2|Avtomobildə olub?
2|Dənizdə və ya hovuzda olub?
2|Valideynlər evdə olanda risk etmisən?
2|Oyuncaq istifadə etmisən və ya etmək istərdin?
2|Yataqda idarə edən olmaq xoşdur, yoxsa idarə olunan?
2|Sənə görə nə qədər öpüş çox uzundur?
2|Bir gecədə ən çox neçə dəfə olub?
2|Kiminsə xahişi səni şoka salıb? Nə istəmişdi?
2|Sevişəndən sonra ilk nə edirsən?
2|Səs-küylüsən, yoxsa sakit?
2|Qonşular eşidib? Necə bildin?
2|Dostunun keçmişi ilə nəsə olub?
2|İlk dəfən təsəvvür etdiyin kimi idi?
2|Partnyorundan soruşmağa utandığın nədir?
2|Eyni vaxtda iki nəfərlə yazışmısan? Bilirdilər?
2|Qarşı tərəfdə səni ən çox həyəcanlandıran geyim hansıdır?
2|Telefonla və ya mesajla "isti" söhbətin olub?
2|Mesajda yazdığın ən cəsarətli cümləni təxminən de.
2|Partnyorunun hansı hərəkəti səni dərhal soyudar?
2|Masaj bəhanəsi ilə başlayan bir hekayən var?
2|Fikrincə, bu otaqda ən vəhşi xəyallar kimdədir?
2|Kiməsə görə bədənində bir şey dəyişmisən?
2|Bir gecəlik əks cins olsan, birinci nə edərdin?
2|Ayrılıqdan sonra ən tez nə vaxt başqası olub?
2|Kiminləsə yalnız görünüşünə görə olmusan?
2|Kiminləsə yalnız sıxıldığın üçün görüşmüsən?
2|Gizli saxladığın münasibətin olub? Niyə gizli idi?
2|Səncə, bədən sayı vacibdir? Sənin üçün "çox" neçədir?
2|Hansı ətir kiməsə görə yadında qalıb?
2|Otaqdakılardan birinə masaj etməli olsan, kimi seçərdin?
2|{x} sənə yaxınlaşsa, rədd edərdin, yoxsa düşünərdin?
2|Kiminləsə öpüşüb dərhal peşman olmusan?
2|Sarmaşıb yatmaq, yoxsa hərə öz tərəfində?
2|Ən gülməli yataq hadisən nə olub?
2|Kondom almağa utanmısan? Danış.
2|Hansı yerdə sevişmək siyahındadır, amma hələ alınmayıb?
2|Qarşı tərəfin təcrübəli olması sənə xoşdur, yoxsa səni gərir?
2|Səhər oyanıb "mən harada?" dediyin olub?
2|"Sadəcə dostuq" deyib dost qalmadığın kimdir?
2|İlk addımı atıb rədd cavabı aldığın anı danış.
2|Sənə ən yaxşı öpüşü kim verib? Adını de.
2|Partnyorunun dostundan xoşun gəlib?
3|Üç nəfərlik təklif gəlsə, razı olarsan? Kimlərlə?
3|Artıq üç nəfərlik təcrübən olub?
3|Xəyanət etmisən? Başa düşüblər?
3|Sənə xəyanət ediblər? Necə bildin?
3|Evli və ya münasibətdə olan biri ilə nəsə olub?
3|Öz cinsindən biri ilə öpüşmüsən və ya maraqlanmısan?
3|Kimin yanında olsan, bu gecə "hə" deyərdin?
3|Özünü çəkdiyin video olub? Hələ də qalır?
3|Bədən sayın neçədir? Dəqiq rəqəm.
3|Partnyorunun bilmədiyi, amma bilsə əsəbiləşəcəyi nə var?
3|Ən qadağan olunmuş xəyalın hansı tanışınla olub?
3|Bağlanmaq və ya bağlamaq: hansını sınamısan, hansını sınamaq istəyirsən?
3|Rol oyunu təklif etsələr, hansı rolu seçərsən?
3|Kiminsə gözü qarşısında olmaq fikri səni həyəcanlandırır, yoxsa qorxudur?
3|Pornoda axtardığın mövzunu de. Yalan demə.
3|Özünü nə tez-tez əyləndirirsən?
3|Ən qeyri-adi harada özünü əyləndirmisən?
3|Yataqda bir şeyi yalnız qarşı tərəf istədiyi üçün etmisən? Bir də edərdin?
3|Sevişmə zamanı sənin üçün qəti "yox" nədir?
3|{x} ilə bir otaqda, bir çarpayı ilə qalsanız, nə olar?
3|Bu otaqda kiminsə haqqında erotik yuxu görmüsən?
3|Bu otaqdakılardan ikisini seç: biri ilə bir gecə, biri ilə bütün ömür.
3|Öp, evlən, qaç: bu otaqdan üç nəfər seç.
3|Keçmişindən kimi yataqda hələ də unutmursan?
3|İndiki və ya son partnyoruna yataqda neçə bal verərsən?
3|Özünə yataqda neçə bal verərsən? Keçmişin razılaşardı?
3|Hansı mövqeni ən çox sevirsən?
3|Ən sevdiyin ön oyun nədir?
3|Ağız sevgisi: vermək, yoxsa almaq?
3|Sevişərkən deyilən hansı söz səni dəli edir?
3|İctimai yerdə ən irəli nə qədər getmisən?
3|Əlinin izini kiminsə bədənində, yaxud kiminsə izini öz bədənində gizlətmisən?
3|Sərxoş yazdığın ən biabırçı isti mesaj nə olub?
3|Dostlarla fayda münasibətin olub? Necə bitib?
3|İşdə kiminləsə nəsə olub? Kim bilir?
3|Partnyoruna görə səsini yalandan çıxartmısan?
3|Kiminləsə yatıb adını bilmədiyin olub?
3|Yaşadığın ən yaxşı gecəni ad çəkmədən danış.
3|Yaşadığın ən pis gecəni ad çəkmədən danış.
3|Sevgisiz seks mümkündür? Şəxsi təcrübədən danış.
3|Bu gecə telefonun hamıya açılsa, birinci nəyi silərdin?
3|Açıq münasibətə razı olardın? Hansı qayda ilə?
3|Partnyorun başqası ilə öpüşsə, baxmaq səni əsəbiləşdirər, yoxsa həyəcanlandırar?
3|Çılpaq qalmısan və kimsə gözlənilmədən girib? Danış.
3|Səni yataqda tanıyan bir adam səni üç sözlə necə təsvir edərdi?
3|Bir gecəlik hər şeyə icazə olsa, nə edərdin?
3|Kiminləsə yalnız intiqam üçün yatmısan?
3|Ən böyük yaş fərqin neçə olub?
3|Otaqdakılardan kimin keçmişi sənə maraqlıdır? Ona bir sual ver.
3|Sənə görə otaqda kim yataqda ən yaxşıdır və niyə belə düşünürsən?
1|Kiməsə görə ətir dəyişmisən?
1|Ən uzun flörtün nə qədər çəkib və nə ilə bitib?
1|Birinci görüşdən əvvəl alt paltarına fikir verirsən?
1|Səni öpməmişdən əvvəl soruşsunlar, yoxsa birdən öpsünlər?
1|Hansı aktyor və ya müğənni ilə öpüş səhnəsi çəkərdin?
1|Kimsə səni yuxuda görüb danışıb? Nə görüb?
1|Yataqda musiqi, yoxsa sakitlik?
1|Hansı bürc səni həmişə yandırıb?
2|Sənə yazılan ən ədəbsiz mesaj nə idi? Yumşaldıb de.
2|Sevişmə yarımçıq qalıb? Nəyə görə?
2|Partnyorunun yanında ən utandığın səs nə olub?
2|Görüşə yalnız yatmaq üçün getmisən? O bilirdi?
2|Kiminləsə yatmamaq üçün hansı bəhanəni uydurmusan?
2|Kirayə ev və ya otel hekayən var?
2|Yataqda gülmək olar? Sən niyə gülmüsən?
2|Öpüşdən sonra "yox, bu deyil" dediyin olub?
2|Bir həftə sevişmək, yoxsa bir həftə telefon: hansından əl çəkərdin?
2|Bədəninin hansı yerinə toxunanda dözə bilmirsən?
2|Ən çılğın gecən hansı şəhərdə olub?
2|Keçmişlərindən ikisi bir masada otursa, sənin haqqında nə danışar?
2|Səhər öpüşü: diş fırçalamadan olar, yoxsa qətiyyən?
2|Kiminləsə aranızda heç nə olmayıb, amma hamı elə bilir ki, olub?
2|Sevgilin olanda başqasının mesajını gizlətmisən?
2|{x} tanışlıq tətbiqində qarşına çıxsa, sağa çəkərdin, yoxsa sola?
3|Yataqda bir şeyi sınayıb "bir də heç vaxt" demisən? Nə idi?
3|Partnyorundan gizlədərək özünü əyləndirmisən?
3|Kiminləsə sevişəndə onun evdə olan qohumundan qaçmısan?
3|Sərt, yoxsa nəvazişli? Nümunə ilə izah et.
3|Yataqda pul, hədiyyə və ya mərc üstündə nəsə etmisən?
3|Eyni gündə iki fərqli adamla nəsə olub?
3|Fetişin var? Bəlkə də var, amma adını bilmirsən: təsvir et.
3|Güzgü qarşısında: hə, yoxsa yox? Sınamısan?
3|Partnyorunun telefonunda çılpaq şəklin var? Rahatsan?
3|Kiminsə sevgilisi ilə flört etmisən, o da cavab verib?
3|Səni yataqda ən çox məyus edən adam nəyi səhv edirdi?
3|Hansı "yox"u sonradan "kaş hə deyərdim" ilə əvəz etmisən?
3|İmkan olsa, keçmişindən hansı gecəni təkrar edərdin?
3|Bu otaqda kiminlə öpüşsən, sabah utanmazdın?
3|Partnyoruna yataqda nəyi heç vaxt düz deməmisən?
3|Səndən yaşca böyük birinin sənə öyrətdiyi ən yaxşı şey nədir?
`, d: `
1t30|{x} ilə 30 saniyə göz-gözə qal, gülmə, elə bax ki, sanki ona vurulmusan.
1|Ən seksi səsinlə pizza sifariş et.
1t20|20 saniyə görünməz tərəf müqabili ilə yavaş rəqs et.
1|Bir qaşığı elə təsvir et ki, erotik roman kimi səslənsin.
1|{x} üçün ən yaxşı flört cümləni de. O, 10 ballıq sistemlə qiymət versin.
1|Hava proqnozunu pıçıltı ilə, ehtiraslı səslə oxu.
1|Dodağını dişləyib kameraya elə bax ki, jurnal üzü olsun. Hamı görsün.
1t30|30 saniyə yalnız baxışınla otaqdan birini "ov"la. Kim olduğunu tapsınlar.
1p|{x} razıdırsa, əlini tut və bir dəqiqə barmağını ovcunda yavaşca gəzdir.
1|Telefonunda özünün ən seksi, amma geyimli şəklini göstər.
1|Üç emoji ilə son gecəni təsvir et.
1|Podiumda gəzən model kimi otağı keç və son nöqtədə poza ver.
1t30|"Banan" sözünü 30 saniyə ərzində on fərqli tonda, getdikcə daha seksi de.
1|Birinci görüşdə necə öpüşdüyünü öz əlinin üstündə göstər.
1p|Seçdiyin adamın qulağına, razıdırsa, bir kompliment pıçılda. Ucadan deməyin.
1|Hər oyunçunun ən cazibədar yerini bir sözlə de. Nəzakətli ol.
2t30|30 saniyə stulla rəqs et, sanki klubdasan.
2p|Seçdiyin adama, razıdırsa, bir dəqiqə çiyin masajı et.
2p|{x} razıdırsa, boynuna yavaşca üfür. 10 saniyə.
2p|Seçdiyin adamı, razıdırsa, yanağından öp. Tələsmə.
2p|{x} razıdırsa, onun qucağında növbəti növbəyə qədər otur.
2p|Gözünü yum. Bir nəfər əlinə toxunsun, kim olduğunu tap.
2|Yataqda etdiyin səsi üç saniyə çıxar. Bəli, elə indi.
2|Ən sevdiyin mövqeni danışmadan, tək, əl jestləri ilə izah et.
2t30|30 saniyəlik sentimental "gecə radiosu" aparıcısı ol: dinləyicilərə yataq məsləhəti ver.
2|Keçmiş sevgilinə yazacağın, amma heç vaxt göndərməyəcəyin mesajı ucadan de.
2p|{x} razıdırsa, bir-birinizə bir santimetr qalana qədər yaxınlaşın. Birinci çəkilən uduzur.
2|Dirəyin olduğunu təsəvvür et. Üç hərəkət göstər.
2t45|45 saniyə {x} ilə bar səhnəsi oynayın: tanış deyilsiniz, sən birinci yaxınlaşırsan.
2|Flört etdiyin birinə "Səni düşünürəm" yaz. Cavabı ucadan oxu.
2|Telefonunda ən isti mahnını qoy və nəqərata dodaqlarınla qoşul.
2p|Bir buz parçası götür, əriyənə qədər boynunda saxla.
2p|{x} razıdırsa, onun ətrini tapmağa çalış: boynunun yaxınlığından qoxula və təsvir et.
2|Yataqda üç "hə"n və bir "yox"un: sadala.
2t30|{x} sənə 30 saniyə ən cəsarətli sualları versin, yalnız "hə/yox" cavab ver.
2|Üst geyimindən bir şey çıxar (pencək, corab, kəmər də olar) və bir raund elə qal.
2|Bu otaqdakı biri haqqında bir cümləlik erotik roman başlığı uydur.
2p|Seçdiyin adamla, razıdırsa, 30 saniyə yavaş rəqs edin. Aranızda məsafə olmasın.
2|Barmağını elə yala ki, sanki üstündə şokolad var. Göz teması saxla.
2|Son flört yazışmandan bir sətir oxu. Adı demə.
2|"Mən bu gecə..." cümləsini hər kəs üçün ayrıca davam etdir.
2|Tanışlıq tətbiqi üçün ən ədəbsiz, amma ağıllı profil mətnini uydur.
2p|{x} sənin gözünü bağlasın və ağzına təhlükəsiz bir yemək qoysun. Nə olduğunu tap.
2t20|20 saniyə nəfəsinlə "idmandan sonra" səsi çıxar, amma gülmə.
2p|Seçdiyin adam, razıdırsa, barmağı ilə kürəyinə söz yazsın. Tap.
3p|Seçdiyin adamı, razıdırsa, dodağından 5 saniyə öp.
3p|{x} razıdırsa, boynundan bir dəfə, yavaş öp.
3p|Seçdiyin adama, razıdırsa, 30 saniyəlik qucaq rəqsi et. Geyimli.
3p|{x} razıdırsa, bir-birinizin dodağına toxunmadan 20 saniyə nəfəs məsafəsində qalın.
3|Ən cəsarətli xəyalını bir dəqiqəyə, film süjeti kimi danış.
3|{x} haqqında "əgər bu gecə tək qalsaydıq..." cümləsini davam etdir.
3p|Seçdiyin adamın qulağına, razıdırsa, ona nə etmək istədiyini pıçılda. Üzünün ifadəsinə baxırıq.
3p|{x} razıdırsa, qulağının ucunu yüngülcə dişlə.
3|Hazırkı partnyoruna və ya flörtünə "Bu gecə nə geyinim?" yaz. Cavabı oxu.
3|Yataqda ən yaxşı bacarığını sözlərlə reklam et. 30 saniyə, satıcı kimi.
3p|Seçdiyin iki nəfər, ikisi də razıdırsa, öpüşsün. Biri istəməsə, sən cəza al.
3|Geyindiyin alt paltarının rəngini de. Qalanlar inanıb-inanmadığını desin.
3p|Bir nəfər, razıdırsa, sənin belinə 1 dəqiqə masaj etsin. Səs çıxarmaq olmaz.
3|Səni yataqda ən çox nə açır? Dərs keçən müəllim kimi izah et.
3p|Seçdiyin adamla, razıdırsa, bir çiyələyi və ya şirniyyatı iki tərəfdən yeyin.
3|Keçmişindəki ən isti gecəni üç cümləyə danış. Ad demə.
3p|{x} razıdırsa, ona divara söykənib film səhnəsindəki kimi yaxınlaş. 15 saniyə.
3t30|30 saniyə yalnız nida və nəfəslə bir hekayə danış. Qalanlar süjeti tapsın.
3|Buradakı hər kəsə "bir gecə / bir ömür / heç vaxt" de.
3|Rol oyunu: həkim, polis, yoxsa müəllim? Seç və {x} ilə yalnız sözlərlə bir dəqiqə oyna.
3p|Dodaq boyası sür (rəng fərq etməz) və razı olan birinin yanağında iz qoy.
3|Özünə yataq ləqəbi seç. Oyun bitənə qədər hamı səni elə çağırsın.
3p|Seçdiyin adam, razıdırsa, sənin bir düyməni və ya fermuarını dişi ilə açsın. Yalnız birini.
3|Hamının qarşısında {x} üçün ehtiraslı səsli mesaj de. Göndərmək şərt deyil.
3p|Növbəti növbənə qədər əlin seçdiyin adamın dizində qalsın. O razıdırsa.
1|Qarpız yeməyi ən ehtiraslı səslə təsvir et.
1|Kameraya və ya güzgüyə hava öpüşü göndər: utancaq, sonra məğrur, sonra təhlükəli.
1|Telefonla danışırmış kimi gizli sevgilinlə vidalaş. Qalanlar kim olduğunu uydursun.
1t30|30 saniyə saçınla və ya yaxalığınla oynaya-oynaya hamı ilə flört et.
1|"Mən günahkaram" cümləsini üç cür de: utanaraq, qürurla, ehtirasla.
1|Hər oyunçu üçün bir flört cümləsi uydur. Təkrar olmaz.
1|Özünü tanışlıq şousunda təqdim et: ad, yaş, ən böyük günah.
2|Dodağına bir şey sür (balzam da olar) və bunu reklam çarxı kimi et.
2t30|30 saniyə yalnız çiyin və bel ilə rəqs et. Əllər arxada.
2|Köynəyinin yalnız bir düyməsini aç. Düymə yoxdursa, bir qolunu çirmələ. Bunu ən yavaş şəkildə et.
2|Ən son isti xəyalını hava proqnozu kimi elan et.
2|{x} ilə bağlı üç "nə olsaydı" ssenarisi de. Üçüncüsü ədəbsiz olsun.
2|Keçmiş sevgililərini adsız, yalnız yemək adları ilə təsvir et.
2|Səsli mesaj yazırmış kimi, ən seksi səsinlə "Evdəsən?" de. Beş variantda.
2|Yataqda etdiyin ən böyük səhvi idman şərhçisi kimi danış.
2|{x} üçün üç bəndlik görüş müqaviləsi oxu. Bir bəndi 18+ olsun.
2|Hamının qarşısında "hə" sözünü on dəfə, hər dəfə daha ehtiraslı de.
2|Yastıq götür və öpüş dərsi keç. Nəzəriyyə də, təcrübə də olsun.
2|Flört etdiyin birinə yalnız bir ağız emojisi göndər. Cavabı bizə oxu.
2|Öz bədənindən üç yeri seç və niyə bəyəndiyini utanmadan de.
2t30|30 saniyə masaj ustası ol və nə etdiyini ədəbsiz səslənən, amma günahsız sözlərlə izah et.
3|Yataqda "olar", "bəlkə" və "heç vaxt" siyahını de. Hər birinə iki şey.
3|Partnyorunun adını demədən onunla ən yaxşı gecənizə film adı və janr ver.
3t60|Bir dəqiqəlik erotik audiokitab oxu. Qəhrəmanlar: {x} və naməlum qonşu.
3|{x} sənə bir xəyal mövzusu desin, sən onu üç cümləlik hekayəyə çevir.
3|Hazırkı partnyoruna və ya flörtünə "Yuxuda səni gördüm, danışmağa utanıram" yaz.
3|Bu otaqdakıları öpüşmə bacarığına görə sırala. Təxminlə.
3|Seksdə ən sevdiyin üç şeyi əlifba sırası ilə de.
3|İki doğru, bir yalan: üçü də yataq həyatından olsun. Qalanlar yalanı tapsın.
3|Növbəti növbənə qədər hər sualına "istəyirsən?" sözünü ehtirasla əlavə et.
3|Gözünü yum və kimin öpüşünü xatırladığını danış. Ad vacib deyil, təfərrüat vacibdir.
3p|Seçdiyin adam, razıdırsa, gözünü yumsun. Onu üzünün üç fərqli yerindən yüngülcə öp.
3p|{x} razıdırsa, 30 saniyə onun boynuna və çiyninə barmağının ucu ilə toxun. Danışmaq olmaz.
2p|{x} razıdırsa, arxadan qucaqla və bir dəqiqə belə qalın.
2p|Razı olan biri ilə bir çubuq peçenyeni iki tərəfdən yeyin. Kim birinci buraxsa, uduzur.
3p|{x} razıdırsa, öpüşəcəkmiş kimi yaxınlaş və son anda dayan. Gülən uduzur.
` },
};

window.PENALTIES = `
1|Növbəti iki raund ərzində hamıya "ağam" və ya "xanım" de.
1t30|30 saniyə çömbəl və eyni vaxtda mahnı oxu.
1|Növbəti növbənə qədər yalnız pıçıltı ilə danış.
1|On dəfə otur-qalx et.
1|Özünü üç sözlə tənqid et, qalanlar bir söz əlavə etsin.
1p|Hamıya su gətir.
1|Növbəti növbənə qədər telefonuna toxunma.
1t20|20 saniyə plank saxla.
1|Hamının seçdiyi mahnını nəqəratına qədər oxu.
1|"Mən qorxağam" cümləsini opera kimi oxu.
1|Növbəti raundda hər cümləyə "miyav" əlavə et.
1|Bir raund bir əlini başının üstündə saxla.
2|{x} sənin yerinə bir cəsarət uydursun. Bundan qaçmaq yoxdur.
2|Profil şəklini bir saatlıq kartofa dəyiş.
2|{x} sənin adından bir emoji seçsin, son yazışdığın adama göndər.
2|Növbəti dəfə butulka səni göstərsə, yalnız cəsarət seçə bilərsən. Söz ver.
2|Hamı sənə bir sual versin, birinə mütləq cavab ver.
2|Qalereyandakı ən pis selfini göstər.
2p|İki raund qalanların çayına, suyuna sən bax.
2t30|Hamının seçdiyi mahnıya 30 saniyə oyna.
`.trim();

window.PENALTIES_ADULT = `
1|Növbəti iki raund ərzində hamıya "canım" de. Ən ehtiraslı tonda.
1t30|30 saniyə stulla klub rəqsi et.
2|Bədən sayın, ya da son öpüşdüyün adam. Birini de.
2p|Üst geyimindən bir əşyanı çıxar, iki raund qaytarma.
2|Flört yazışmanı aç. {x} hansı sətri desə, onu oxu. Adı demə.
2|Yataqdakı ən biabırçı anını bir cümlə ilə de.
2t20|{x} ilə 20 saniyə göz-gözə qal, ən seksi baxışınla. Gülsən, yenidən.
2p|Seçdiyin adama, razıdırsa, bir dəqiqə əl masajı et.
2|Hamının qarşısında ehtiraslı səslə alış-veriş siyahısı oxu.
3|Otaqdan birini seç: onunla nə edərdin? Bir cümlə.
3p|Razı olan birini boynundan öp, ya da on dəfə otur-qalx et.
3|Ən gizli xəyalının başlığını de. Təfərrüatı özündə saxla.
`.trim();
