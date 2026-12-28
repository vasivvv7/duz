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
1|Səhər oyananda birinci nə edirsən?
1|Ən son hansı videoya gülməkdən yerə yıxılmısan?
1|Zəngli saatı neçə dəfə təxirə salırsan?
1|Hansı yeməyi hamı sevir, sən isə heç cür başa düşmürsən?
1|Uşaqlıqda nəyə inanırdın ki, indi gülməli gəlir?
1|Telefonunda oxunmamış neçə bildiriş var? Göstər.
1|Liftdə tək qalanda nə edirsən?
1|Hansı sözü həmişə səhv yazırsan?
1|Özünlə ucadan danışırsan? Son dəfə nə demisən?
1|Hansı filmin sonunda ağlamısan?
1|Soyuducunu açıb nəyə baxdığını unutduğun olur?
1|Ən uzun neçə saat yatmısan?
1|Güzgü qarşısında ən çox hansı pozanı verirsən? Göstər.
1|Heyvan olsaydın, hansı olardın və niyə məhz o?
1|İlk telefonun hansı idi?
1|Uşaqlıqda ləqəbin nə idi? Kim qoymuşdu?
1|Hansı qoxu səni dərhal uşaqlığa qaytarır?
1|Ən son nəyi itirib, sonra ağlasığmaz yerdə tapmısan?
1|Heç vaxt öyrənə bilmədiyin sadə iş nədir?
1|Sabah milyonçu olsan, birinci hansı mənasız şeyi alardın?
1|Zamanda səyahət etsən, keçmişə gedərdin, yoxsa gələcəyə?
1|Əlindən yaxşı gələn, amma heç nəyə yaramayan bacarığın nədir?
1|Yuxunda gördüyün ən qəribə şey nə olub?
1|Hansı səsə dözə bilmirsən?
2|Kiməsə "yoldayam" deyib hələ çarpayıda olmusan? Son dəfə nə vaxt?
2|Tanımadığın adama səhvən əl eləmisən? Sonra nə etdin?
2|Hədiyyəni bəyənməyib "çox gözəldir" demisən? Nə idi?
2|Ən son kimdən və nə üçün üzr istəmisən?
2|Hansı alış-verişin qiymətini evdə az demisən?
2|Zəng gələndə bilə-bilə açmadığın adam kimdir?
2|Adını unutduğun adamla uzun-uzadı danışmısan? Necə canını qurtardın?
2|Ən uzun neçə gün eyni paltarda qalmısan?
2|Hansı şeyi başa düşmüş kimi baş yelləyib keçmisən?
2|Yıxılanda ən çox harada biabır olmusan?
2|Hansı yaşında özünü ən gülünc geyindirmisən?
2|Kiminsə gizlicə şəklini çəkərkən tutulmusan?
2|Son bir ayda ən tənbəl günün necə keçib?
2|Evdə tək qalanda elədiyin, amma heç kimə demədiyin şey nədir?
2|Səni nə ilə aldatmaq ən asandır?
2|Hansı oyunda uduzanda əsəbiləşirsən?
2|Kiməsə səhv yol göstərmisən? Bilərəkdən, yoxsa bilməyərəkdən?
2|Ən son nəyi "sabah edərəm" deyib hələ etməmisən?
2|Qonaqlıqda gizlicə nəyi atmısan və ya gizlətmisən?
2|Şəkildə yaxşı çıxmaq üçün hansı fəndin var?
3|Ən son nə vaxt özünlə fəxr etmisən?
3|Kimin fikri sənin üçün lazım olduğundan çox vacibdir?
3|Hansı qərarını geri qaytarmaq istərdin?
3|İnsanlar sənin haqqında nəyi səhv başa düşür?
3|Kiminsə qəlbini qırıb heç vaxt üzr istəməmisən? Danış.
3|Hansı qorxun səni ən çox saxlayır?
3|Çoxdan demək istədiyin, amma uddığın bir cümləni de.
3|Hansı yalanın üstündə hələ də durursan?
3|Həyatında ən cəsarətli addımın nə olub?
3|Bir gün hər şeyi atıb getsən, hara gedərdin?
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
1t30|30 saniyə pişik kimi davran, kimsə səni çağırsa, saymazlıq et.
1|Adını tərsinə de. Növbəti raundda hamı səni elə çağırsın.
1t20|20 saniyə kinodakı yavaş kadr kimi hərəkət et.
1|Sol əlinlə adını yaz və göstər. Solaxaysansa, sağ əlinlə.
1t30|Xəbər aparıcısı kimi bu gün səhər yeməyində nə yediyini elan et.
1|Ən qorxulu səsinlə "nənə, çay süz" de.
1t20|20 saniyəyə "k" hərfi ilə başlayan səkkiz söz de.
1|Yaxınlıqdakı ən adi əşyanı muzey bələdçisi kimi təqdim et.
1t30|Yemək verilişindəki kimi havadan yumurta bişir.
1|Beş müxtəlif gülüş göstər: utancaq, hiyləgər, qorxulu, saxta, səmimi.
1t15|15 saniyəyə bir nağılın bütün məzmununu danış.
1|Telefon zəngi səsini ağzınla çıxar. Qalanlar cavab versin.
1t30|Göz qırpmadan nə qədər dayanarsan? Hamı saysın.
1|"Şüşə şüşəni üşütdü" cümləsini beş dəfə tez-tez de.
1t30|30 saniyə yatmış adamın yuxuda danışmasını oyna.
1|Ən yaxşı heyvan səsini çıxar. Qalanlar hansı heyvan olduğunu tapsın.
2|Hamıya bir-bir bax və hərəsinə bir film adı seç.
2t45|45 saniyə yalnız pıçıltı ilə danış, nə soruşsalar da.
2|Gözünü yumub {x} necə geyinib, təsvir et.
2t30|30 saniyə "hə" və "yox" demədən suallara cavab ver.
2p|Çörək qırıntısı axtaran göyərçin kimi otağı bir dəfə dolan.
2|Son çəkdiyin şəkli götür və ona dramatik film adı qoy.
2t30|{x} nə desə, 30 saniyə tərcüməçi kimi "başqa dilə" çevir. Dil uydurmadır.
2|Telefonunun ekran şəklini bir saatlıq öz ən pis selfinlə dəyiş.
2t60|Bir dəqiqəyə hamını qondarma yoqaya apar. Hərəkətləri özün uydur.
2|Qalanlar üç söz desin, sən onlardan bir qorxu hekayəsi qur.
2p|Bir raund {x} haraya getsə, arxasınca mühafizəçi kimi get.
2|Bir dostuna yalnız emojilərlə günün necə keçdiyini yaz.
2t30|30 saniyə əllərini işlətmədən papağı və ya parçanı başından düşür.
3|Son yazdığın üç mesajı dramatik teatr səsi ilə oxu.
3|Dostuna yaz: "Bu gün səni yuxuda gördüm, kartof idin". Cavabı göstər.
3|Mahnı oxuduğun 10 saniyəlik səsi bir dostuna göndər.
3|"Story"yə qaşıq şəkli qoy və yaz: "Ən yaxın dostum". 10 dəqiqə qalsın.
3p|Pəncərədən bir ağacı və ya maşını hamının adından salamla.
3|Telefonundakı ən köhnə mesajı tap və oxu.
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
1|{x} üçün bir film çəkilsəydi, adı nə olardı?
1|Bu qrupda kim yeməyi hamıdan tez bitirir?
1|Bizdən kim zombi hücumunda birinci tutular?
1|Bu otaqda ən yaxşı zarafatı kim edir? Ən pisini?
1|{x} hansı sözü ən çox işlədir?
1|Birlikdə ən çox güldüyümüz gün hansı idi?
1|Bizdən kim gizlicə məşhur olsa, heç təəccüblənməzsən?
1|Bu qrupda kim sənə görə hesabı "sonra verərəm" deyib unudur?
1|{x} ilə bir evdə yaşasan, birinci nə üstündə dalaşardınız?
1|Kimin maşınına minməyə qorxursan?
1|Bizdən kimin geyim dolabını oğurlamaq istərdin?
1|Qrupumuza yeni ad qoysan, nə olardı?
1|Bu otaqda ən çox kim telefona baxır?
1|{x} hansı peşədə əla olardı, amma özü bilmir?
1|Bizdən kim ən pis məsləhəti verir?
1|Hansı ortaq xatirəmizi başqalarına danışmaqdan doymursan?
2|Bizdən kiminsə göndərdiyi səsli mesajı axıra qədər dinləməmisən? Kimin?
2|{x} haqqında nəyi hamı bilir, amma üzünə demir?
2|Dostunun sirrini az qala ağzından qaçırmısan? Nə vaxt?
2|Bu qrupda özünü kimə daha yaxın hiss edirsən?
2|Bizdən kiminsə mesajını oxuyub üç gün sonra cavab yazmısan?
2|{x} səndən daha yaxşı nə edir? Səmimi de.
2|Hansı dostunun zövqünə etibar etmirsən?
2|Kimin bişirdiyini tərifləyib, əslində yeyə bilməmisən?
2|Bizsiz görüşüb sonra dana bilmədiyin olub?
2|Bu otaqdakılardan kimə maşınının açarını verməzdin?
2|{x} haqqında başqasından eşitdiyin ən gülməli şey nə olub?
2|Qrupda yazılan hansı mesajı ekran şəkli edib başqasına göndərmisən?
2|Dostlarından kiminsə paylaşımını yalnız ayıb olmasın deyə bəyənmisən?
2|Bizdən kimin yerində bir gün olsan, ilk iş nəyi dəyişərdin?
2|Mübahisəmizdə haqsız olduğunu bilib yenə də dediyindən dönməmisən?
2|{x} ilə ən axmaq mübahisəniz nə üstündə olub?
2|Dostlarından kim ailənə ən az xoş gəlir?
2|Sənə verilən hədiyyəni başqa dostuna bağışlamısan? Kimə?
2|Bizimlə görüşdən tez getmək üçün hansı bəhanən hazır olur?
2|Bu otaqda ən yaxşı yalanı kim danışır?
2|{x} haqqında bir şeyi düz bilib-bilmədiyini yoxla: o, ən çox nədən qorxur?
3|Bizdən kimin sözü səni indiyə qədər incidir?
3|Hansı dostuna olduğundan az vaxt ayırırsan?
3|Bu qrupda özünü kənarda hiss etdiyin olub? Nə vaxt?
3|{x} səni çətin vaxtda tək qoyub, yoxsa yanında olub? Danış.
3|Bir dostunun səhvini gördün, amma demədin. Nə idi?
3|Dostlarından kimə görə pis vərdiş qazanmısan?
3|Bizdən kimlə bir il danışmasan, ən çox darıxardın?
3|Dostluğumuzda səni ən çox nə yorur?
3|{x} üçün hansı fədakarlığı edərdin, hansını yox?
3|Dostlarından kimi əvvəl sevmirdin, indi sevirsən?
3|Dostundan götürüb xarab etdiyin və boynuna almadığın şey var?
3|Kiminlə dostluğunu yalnız alışdığın üçün saxlayırsan?
3|Bu otaqda sənə ən düz sözü kim deyir?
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
1|{x} necə güləndə səs çıxarır? Göstər.
1t30|30 saniyə {x} üçün vəkil ol: niyə həmişə gecikir, müdafiə et.
1|Hamını yaşına yox, "ağlına" görə sıraya düz.
1|{x} ilə eyni anda bir rəqəm deyin, birdən ona qədər. Düz gəlməsə, ikiniz də rəqs edin.
1t45|Dostluğunuzun ilk gününü {x} ilə səhnələşdir.
1|Hər kəs üçün gələcək peşə uydur, falçı kimi danış.
1t30|{x} haqqında Vikipediya məqaləsi oxuyurmuş kimi danış.
1|Qrupun himnini uydur. İki misra bəsdir.
1|Bu otaqdan birini yalnız üç sözlə təsvir et, qalanlar tapsın.
1t30|{x} bir hərəkət göstərsin, 30 saniyə hər cümlədən sonra onu et.
1|Qrupdakı ən köhnə ortaq şəklinizi tap və göstər.
2|{x} üçün iş elanı yaz: "Dost axtarılır". Tələbləri ucadan oxu.
2t60|{x} səndən bir dəqiqə müsahibə alsın, sən dünya ulduzusan.
2|Qalanlar bir söz seçsin. Növbəti raundda o sözü beş dəfə hiss etdirmədən işlət.
2|Dostlardan birinə "Haqlıydın, mən səhv etmişəm" yaz. Nə haqda olduğunu sonra izah et.
2|Telefonunda {x} necə yazılıb, hamıya göstər.
2|{x} ilə olan yazışmandan ən gülməli mesajı tap, oxu.
2t30|Qalanlar kim olduğunu tapana qədər bu otaqdakılardan birini danışmadan yamsıla.
2p|{x} ilə ayaqqabı yarışı: kim bağını tez bağlasa, o birinə əmr verir.
2|Hamı sənə bir qüsurunu desin. Hər birinə yalnız "çox sağ ol" de.
2p|{x} üçün çay süz və ofisiant kimi təqdim et.
2|Dostlarından üçünün nömrəsini əzbər de. Bilməsən, rəqs edirsən.
2|{x} yerinə onun sevdiyi mahnını oxu.
2t45|İki nəfər seç, 45 saniyə onların barışıq elçisi ol. Davanı özün uydur.
2|Qrupun şəklini 10 dəqiqəlik bir meyvə ilə dəyiş. Meyvəni {x} seçsin.
3|{x} sənin son beş axtarışından birini seçsin, səbəbini izah et.
3|Bu otaqdan birinə çoxdan demədiyin təşəkkürü de. Zarafatsız.
3|"Story"yə {x} ilə bir şəkil qoy və yaz: "Hər şeyi bilir".
3|{x} telefonunda bir tətbiq seçsin, onu sabaha qədər açma.
3|Hamı sənə eyni anda bir sual versin. Eşitdiyin birincisinə düz cavab ver.
3|Bu otaqdakılara verdiyin, amma tutmadığın bir sözü de və yeni tarix təyin et.
3|{x} haqqında həm ən yaxşı, həm ən zəhlətökən cəhəti bir cümlədə de.
3|Uzaqda olan ortaq dostunuza zəng edin, hamı birdən "darıxmışıq" desin.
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
1|Telefonunda mənim adım necə yazılıb?
1|Birinci kim yazmışdı? Nə yazmışdı?
1|Mənim bişirdiyim ən dadlı yemək hansıdır?
1|Məni hansı heyvana oxşadırsan?
1|Birlikdə baxdığımız hansı filmdə yatmısan?
1|Mənim ən sevdiyim yeməyi bilirsən? De görək.
1|İlk görüşümüzdə nə geyinmişdim?
1|Yuxudan oyananda necə görünürəm? Düzünü de.
1|Səncə, bizdən kim daha romantikdir?
1|Mənim hansı sözümü dostların yanında təkrar edirsən?
1|Birlikdə hansı yeməyi heç vaxt bişirməyək?
1|Bizim haqqımızda film olsa, janrı nə olardı?
1|Mənim hansı şəklim ən çox xoşuna gəlir?
1|Bizdən kim daha çox yatır?
1|Mənimlə tanış olandan bəri nəyi öyrənmisən?
1|İlk görüşdən əvvəl nə qədər hazırlaşmısan?
2|Mənim hansı dostum sənə xoş gəlmir?
2|Mənə görə dinlədiyin, amma sevmədiyin mahnı var?
2|Hansı hədiyyəmi bəyənməmisən, amma deməmisən?
2|Mənə acığın tutanda nə edirsən ki, mən hiss etmirəm?
2|Valideynlərinə məni birinci dəfə necə təsvir etmisən?
2|Mənim hansı vərdişimə hələ öyrəşə bilmirsən?
2|Bizdən kim birinci üzr istəyir? Niyə?
2|Mən hansı sözü deyəndə bilirsən ki, işlər pisdir?
2|Mənə görə hansı planından əl çəkmisən?
2|Birlikdə olduğumuz ən gülməli biabırçılıq nə olub?
2|Məni kimə tərifləmisən və nə demisən?
2|Mənim haqqımda ilk səhv fikrin nə idi?
2|Uzaqda olanda məni sənə nə xatırladır?
2|Mən xəstələnəndə nə düşünürsən: yazığım gəlir, yoxsa şişirdir?
2|Məndən xahiş etdiyin, amma mənim unutduğum nə var?
2|Bir gün rollarımızı dəyişsək, birinci nə edərdin?
2|Mənim hansı qərarımla razı deyildin, amma susdun?
2|Nə vaxt başa düşdün ki, bu, ciddidir?
2|Sənə görə ən uzun küsülü qalmağımız niyə olub?
2|Mən hansı xırda şeyi edəndə günün gözəlləşir?
3|Mənimlə danışmağa çətinlik çəkdiyin mövzu hansıdır?
3|Mənə görə dəyişdiyin, amma peşman olduğun şey var?
3|Yanımda özünü nə vaxt tək hiss etmisən?
3|Mənim hansı sözüm səni ən çox incidib?
3|Bizi ayırsa-ayırsa, nə ayırar?
3|Gələcəyimiz haqqında ən böyük arzun nədir?
3|Pul mövzusunda məndən nəyi gizlətmisən?
3|Sənə nəyi daha tez-tez deməyimi istərdin?
3|Bizim üçün etdiyin, amma mənim görmədiyim nə var?
3|Mən olmasaydım, bu gün harada olardın?
3|Hansı mübahisəmiz əslində hələ bitməyib?
3|Mənə ən çox nə vaxt ehtiyacın olub?
3|Bizdə başqa cütlüklərdən fərqli nə var?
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
1|Onun üçün 10 saniyəlik sevgi mahnısı uydur və oxu.
1t30|30 saniyə onun kimi danış: sözləri, tonu, hər şeyi.
1|İlk görüşünüzü bir dəqiqəlik səhnəcik kimi oynayın.
1|Onun üç ən gözəl cəhətini satıcı kimi reklam et.
1t30|Onun gününün necə keçdiyini təxmin et və danış. O, düzəltsin.
1|İkiniz eyni anda bir film adı deyin. Düz gəlməsə, növbəti filmi o seçir.
1p|Onunla selfi çək: ikiniz də ən gülməli üzünüzlə.
1|Münasibətinizi üç emoji ilə yaz, o izah etsin.
1t20|20 saniyə onu tanımırmış kimi tanış ol.
1|Onun ən çox işlətdiyi cümləni onun səsi ilə de.
1|Birlikdə gizli salam uydurun və hamıya göstərin.
2|Onun haqqında beş suala cavab ver, sualları o versin. Üçdən az bilsən, cəza çək.
2p|Gözüyumulu onun üzünü barmağınla havada çək, sonra kağızda göstər.
2|Elçilik səhnəsi oynayın: sən qızın atasısan, o isə oğlan evi.
2p|Növbəti raunda qədər onun yerinə suyu, çayı sən gətir.
2|Ona dörd fəsil üçün dörd görüş planı de.
2t60|Bir dəqiqə yalnız tərif de. Təkrar etsən, yenidən başla.
2p|Saçını onun istədiyi kimi düzəlt, iki raund elə qal.
2|Birlikdə ən son güldüyünüz videonu tapıb göstərin.
2|Onun yerinə bir raundluq qərarları sən yox, o versin: doğruluq, yoxsa cəsarət.
2t45|Son mübahisənizi rolları dəyişərək 45 saniyə oynayın.
2|Onun anasına və ya bacısına salam yaz, halını soruş.
2p|Kürək-kürəyə durun. Üç suala baş hərəkəti ilə cavab verin, eyni cavabları sayın.
2|Ona nikah masasındakı kimi üç söz ver. Biri gülməli olsun.
2p|Onun əlini oxuyan falçı ol, gələcəyinizi danış.
3|Ona heç vaxt demədiyin bir təşəkkürü indi de.
3|Birlikdə çəkilmiş şəkli "story"yə qoy, yazını o seçsin.
3|Telefonunu bir raundluq ona ver. O, yalnız qalereyana baxa bilər.
3p|Onun əlindən tut və bir dəqiqə yalnız gələcəkdən danış.
3|Bir illik gələcəyə səsli mesaj yaz: ona bu günü xatırlat. Saxla.
3|Növbəti görüşün planını indi, hamının qarşısında tam qur: gün, saat, yer.
3p|Onu qucaqla və o deyənə qədər buraxma.
3|Onu niyə sevdiyini hamının qarşısında bir cümlə ilə de.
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
1|Evdə ən rahat yer haradır və ora kim oturanda əsəbiləşirsən?
1|Ailədə kim ən yüksəkdən gülür?
1|Uşaqlıqda ən sevdiyin oyuncaq nə idi? İndi haradadır?
1|{x} hansı heyvana oxşayır və niyə?
1|Nənənin və ya babanın ən məşhur sözü nədir?
1|Hansı yeməyi sənə zorla yedirdiblər?
1|Cizgi filmi qəhrəmanı olsan, kim olardın?
1|Evdə səhərlər ən gec kim oyanır?
1|Televizorun pultu ən çox kimdə olur?
1|Sirli bir otağın olsaydı, içində nə olardı?
1|Ailəmiz komanda olsa, kapitan kim olardı?
1|Ən sevdiyin dondurma dadı hansıdır? Ən qəribəsini uydur.
1|Dinozavrla dost olsan, onu harada gizlədərdin?
1|Bu gün səni nə güldürdü?
1|{x} səhərlər necə olur: gülərüz, yoxsa yuxulu?
1|Evdə itən corablar, səncə, hara gedir?
1|Bir gün ailədə böyük sən olsan, hansı qaydanı qoyardın?
1|Şənbə günü üçün ən gözəl planın nədir?
1|Kosmosa kimi özünlə aparardın?
1|Ən uzun ad verə bilsəydin, itə və ya pişiyə nə ad qoyardın?
1|Hansı meyvə olsaydın, səni kim yeyərdi?
2|Ən son kimə kömək etmisən? Necə?
2|Gecə qaranlıqda nədən qorxurdun?
2|Kiminsə payını gizlicə yemisən? Etiraf et.
2|{x} sənə nəyi öyrədib?
2|Uşaqlıqda nəyi sındırıb gizlətmisən? Tapdılar?
2|Hansı ailə şəklindən utanırsan?
2|Hansı ailə əhvalatı hər bayramda yenidən danışılır?
2|Dərs oxuyuram deyib əslində nə etmisən?
2|Valideynlərinin hansı qaydasını indi doğru sayırsan?
2|Yalandan "xəstəyəm" demisən? Nə üçün?
2|Ailədə kiminlə sirr bölüşmək ən asandır?
2|{x} səni ən son nə vaxt təəccübləndirib?
2|Aldığın hansı hədiyyəni heç vaxt unutmayacaqsan?
2|Məktəbdə müəllim sənə nəyə görə irad tutub?
2|Ailədən kim yolu ən çox azır?
2|Qonaq gələndə evdə nə dəyişir?
2|Bir gün telefonsuz qalsaq, birlikdə nə edərdik?
2|Ailəmizin ən gülməli bayram xatirəsi hansıdır?
2|Kimin səsini telefonda həmişə başqası ilə qarışdırırlar?
3|Ailədə kiminlə daha çox vaxt keçirmək istərdin?
3|Kimə "bağışla" deməlisən? İndi yaxşı vaxtdır.
3|Səni evdə ən çox nə xoşbəxt edir?
3|Böyüklərdən hansı məsləhət sənin işinə yarayıb?
3|Uşaqlığına bir günlük qayıtsan, hansı günü seçərdin?
3|{x} haqqında nə ilə fəxr edirsən?
3|Ailədə kimin əməyi az görünür?
3|Nə vaxt özünü bu evdə ən güclü hiss etmisən?
3|Uşağına və ya nəvənə hansı ailə adətini ötürmək istərdin?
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
1t30|30 saniyə yatmış ayını oyna. Qalanlar səni oyatmağa çalışsın, toxunmadan.
1|Dondurma satan robot ol və hamıya bir dondurma təklif et.
1t30|30 saniyə hər sözü mahnı kimi uzat.
1|Üç əşyadan bir oyuncaq uydur və necə oynandığını göstər.
1|Ən gülməli üzünü göstər, ən yaxşısını hamı seçsin.
1t20|20 saniyə pəhləvan kimi əzələlərini göstər və fəxrlə danış.
1|Qatar ol: {x} arxana düşsün, ikiniz stansiyaları elan edin.
1|Gözünü yum, qalanlar bir səs çıxarsın, nə olduğunu tap.
1t30|30 saniyə meymun kimi banan axtar.
1|Dörd nəfərin səsini yamsıla: ana, ata, nənə, müəllim.
1t45|45 saniyəyə bir ev və bir günəş çək. Hamı qiymət versin.
1|"Keçəl keçini keçidə keçirdi" cümləsini üç dəfə tez de.
1p|Əlində qaşıq, qaşığın üstündə kiçik bir şey, otağı keç və düşürmə.
1|Hər kəsə bir superqüvvə payla və niyəsini de.
1t30|Kloun ol və bir nəfəri güldür.
1|Evdəki bir əşyanın dili olsa, nə deyərdi? Onun səsi ilə danış.
1t20|20 saniyəyə evdən bir yumru, bir kvadrat əşya tapıb göstər.
1p|{x} ilə daş, qayçı, kağız oyna. Uduzan üç dəfə tullansın.
1|Bir ağac ol: külək əsir, yağış yağır, quş qonur.
2|Ailədən kiminsə uşaqlıq əhvalatını onun yerinə danış.
2t30|30 saniyə müəllim ol və {x} üçün gülməli dərs keç.
2p|Stolu yığmağa və ya qabları aparmağa kömək et.
2|Ailə himni uydur: iki misra, hamı birlikdə oxusun.
2t60|Bir dəqiqəlik kukla tamaşası göstər: kukla kimi corab və ya əlini işlət.
2|Uzaqda olan qohuma hamılıqla salam videosu çəkin.
2p|{x} gözünü yumsun, sən onu sözlə otağın o biri tərəfinə apar.
2|Kağız təyyarə düzəlt və ən uzağa at.
2t45|45 saniyə baba və ya nənə ol, "bizim vaxtımızda" ilə başla.
2|Hamı bir söz desin, sən həmin sözlərlə bir nağıl qur.
2p|Balışı başının üstündə saxla və on addım yeri.
2|Köhnə ailə şəkli tap və o günü danış.
2t30|Yalnız sualla danışan detektiv ol: evdə nə itib, tap.
3|Bu həftə bir ev işini başqasının yerinə görəcəyinə söz ver.
3|Ailədən birinə indi ucadan "səni çox istəyirəm" de.
3|Sabah telefonsuz bir saat təklif et və birlikdə nə edəcəyinizi seç.
3p|Hamını bir yerə yığ və qrup qucaqlaşması elə.
3|Ailəyə kiçik bir məktub yaz, üç cümlə, və ucadan oxu.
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
1|Bakıda gün batımına ən yaxşı haradan baxılır?
1|Metroda ən sevdiyin və ən sevmədiyin stansiya hansıdır?
1|Qutabı nə ilə yeyirsən: ət, göyərti, yoxsa balqabaq?
1|Çayı mürəbbə ilə içirsən, yoxsa qənd ilə?
1|Bulvarda ilk dəfə nə vaxt velosiped sürmüsən?
1|Dənizkənarı bağlardan hansına ən çox getmisən?
1|"İndi çatıram" deyib ən uzun kimi gözlətmisən?
1|Toyda hansı mahnı çalınanda yerində otura bilmirsən?
1|Bakıya qonaq gəlsə, birinci hara apararsan?
1|Hansı küçənin adını hələ də köhnə adı ilə deyirsən?
1|Şəhərdə ən dadlı qənnadı məmulatı haradadır?
1|Həyətinizdə ən məşhur adam kimdir və niyə?
1|Uşaqlıqda həyətdə hansı oyunu oynayırdınız?
1|Yayda bağda, yoxsa şəhərdə?
1|Piti, dolma, plov: birini ömürlük seç.
1|Qız qalası haqqında bildiyin ən maraqlı şey nədir?
1|Tıxacda vaxtını necə keçirirsən?
1|Ən çox hansı marşrutla getmisən?
1|Novruzda hansı şirniyyatı birinci götürürsən?
1|Kafedə "mən çox acmıram" deyib nə sifariş verirsən?
2|Toyda ən çox nəyə görə darıxırsan?
2|Zərfin içinə pulu az qoyub adını yazmağı "unutmusan"?
2|Avtobusda qoca minəndə yatmış kimi etmisən?
2|Qonşudan duz istəyib başqa nə öyrənmisən?
2|Taksi sürücüsünə özün haqqında uydurma hekayə danışmısan? Kim olmusan?
2|Bazarda alver edib axırda daha baha almısan?
2|Küləyə görə hansı biabırçılığın olub?
2|"Qohumdur" deyib tanımadığın adamla görüşmüsən?
2|Çayxanada ən uzun neçə saat oturmusan?
2|Kafedə kimisə görüb menyunun arxasında gizlənmisən?
2|Hansı qohumun hər dəfə eyni sualı verir? Nə soruşur?
2|Binanızın "WhatsApp" qrupunda ən qəribə mesaj nə olub?
2|Toyda oturduğun masadan qaçmaq istəmisən? Kim oturmuşdu?
2|Bakıda azmısan? Harada?
2|Növbəyə durmamaq üçün hansı fəndi işlətmisən?
2|Bağda manqal yandıranda ən böyük fəlakətin nə olub?
2|"Tanışın var?" sualını ən son nə üçün vermisən?
2|Bir toya getməmək üçün xəstə olmusan? Hansı xəstəliklə?
2|Kimə görə şəhərin o başına getmisən?
2|Dayanmaq qadağan olan yerdə maşın saxlayıb və ya saxlatdırıb peşman olmusan?
3|Bakıdan getsən, birinci nə üçün darıxardın?
3|Bu şəhərdə səni ən çox nə yorur?
3|Hansı küçədən keçəndə ürəyin sıxılır və ya döyünür?
3|"Qonşular nə deyər" deyə səni nədən saxlayıblar?
3|Qohumlardan kimə nəyi üzünə deyə bilmirsən?
3|Dostunla sevdiyin, indi isə tək getdiyin yer var?
3|Şəhərə ilk gələndə və ya uşaq vaxtı səni nə heyran etmişdi?
3|Ailənin sənin üçün qurduğu hansı planı pozmusan?
3|Bakıda bir şeyi dəyişmək sənin əlində olsaydı, nə olardı?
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
1t30|30 saniyə bulvarda qarğıdalı sat. Alıcı {x} olsun.
1|Toyda qonaq qarşılayan oğlan evi kimi hamını bir-bir salamla.
1t30|Tıxacda qalmış sürücü ol, 30 saniyə söylən. Söyüşsüz.
1|Turist bələdçisi ol və bu otağı "qədim abidə" kimi tanıt.
1t30|30 saniyə xəzriyə qarşı yeri.
1|Dönərçi ol: {x} üçün sifariş götür, sousları say.
1t20|20 saniyəyə səkkiz metro stansiyası say.
1|Qonaq evdən gedir: qapı ağzında bitməyən sağollaşmanı {x} ilə oynayın.
1|Telefonda "Alo, eşidirsən? Şəbəkə yoxdur" səhnəsini oyna.
1|Armudu stəkanda çay süzmək hərəkətini ustad kimi göstər.
1t30|Televiziyada bazar qiymətlərini elan edən aparıcı ol.
1|Beş rayon adı de və hərəsinin nə ilə məşhur olduğunu söylə.
1|Bağa gedən ailənin maşınını səhnələşdir: hamı danışır, heç kim eşitmir.
2|Elçi gəlmisən: {x} üçün "bir stəkan şirin çay" istə.
2t45|45 saniyə toy videoçəkən ol və qonaqlara göstəriş ver.
2|Bazarda alver: {x} satıcıdır, sən qiyməti yarıya endir.
2t30|{x} haqqında "eşitmisiniz?" ilə başlayan zərərsiz qeybət uydur.
2p|Toy girişi oyna: {x} ilə qol-qola girin, qalanlar əl çalsın.
2|Mənzil satan rieltor ol və oturduğun yeri "dəniz mənzərəli" kimi sat.
2t60|Bir dəqiqəlik çayxana filosofu ol. Mövzunu {x} versin.
2|Bir qohuma "Halalınız olsun, bu gün sizi xatırladım" yaz.
2|Meyxana qafiyəsi: hamı bir söz desin, sən hamısını bir bənddə işlət.
2p|"Naz eləmə" tərzində otağı bir dəfə rəqslə dolan.
2t30|Bina komendantı ol və hamıya lift haqqında xəbərdarlıq et.
2|"Hesabı bölək" cümləsini üç cür de: utancaq, qəzəbli, romantik.
2pt30|30 saniyə "Uzundərə" oyna, qaş-göz də olsun.
3|"Story"yə yaz: "Kim çaya gəlir?" İlk cavabı ucadan oxu.
3|Valideyninə yaz: "Evdə nə yemək var?" və cavabı göstər.
3|Çoxdan zəng etmədiyin qohuma indi zəng et, halını soruş.
3|Ən yaxın görüşdə hamıya qutab alacağına söz ver.
3p|Yaxınlıqdakı kafe və ya mağaza satıcısına "işiniz avand olsun" de.
3|Ailə qrupuna "Mən evlənirəm" yaz, bir dəqiqə sonra "zarafat" yaz.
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
