/*! Lampa ar_pack (rows) - F1 arabic search */
/*=p:core=*/
/*!
 * Lampa: أفلام و مسلسلات عربية يومية — public Arabic catalog addon (ES5)
 * v3.4.0 — six playable Arabic rows, radio in the menu, Arabic everywhere.
 */
/*!
 * Lampa: أفلام و مسلسلات عربية يومية — public Arabic catalog addon (ES5)
 * v1.4.0 — rows via ContentRows, source via Api.sources. No Api.main, no full hook.
 */
!function(){"use strict";var t="ar_daily",e="ardaily",a=["https://arabic-nuvio-addon.arabic-nuvio.workers.dev","https://raw.githubusercontent.com/SafaaSalam/Arabic-Nuvio/data/addon"],i=50,d={},r={},n=/akwam|dl365/i,s="4ef0d7355d9ffb5151e987764708ce96",o="https://api.themoviedb.org/3",l=[{name:"r6",index:1,title:"أفلام مغربية",type:"movie",kind:"archive",query:"mediatype:movies AND subject:مغربي AND title:فيلم",sort:"downloads",main:1},{name:"r85",index:2,title:"مسرحيات عربية",type:"movie",kind:"archive",query:"mediatype:movies AND (title:مسرحية OR title:مسرحيات)",sort:"downloads",main:1},{name:"r84",index:3,title:"أفلام عربية",type:"movie",kind:"archive",query:"mediatype:movies AND title:فيلم AND (title:عربي OR title:عربية OR title:مصري OR title:مصرية OR title:سوري OR title:سورية OR title:لبناني OR title:خليجي)",sort:"downloads",main:1},{name:"r86",index:4,title:"مسلسلات عربية",type:"movie",kind:"archive",query:"mediatype:movies AND (title:مسلسل OR title:مسلسلات) AND (title:عربي OR title:عربية OR title:مصري OR title:مصرية OR title:سوري OR title:سورية OR title:مغربي)",sort:"downloads",main:1},{name:"r87",index:5,title:"أفلام أجنبية مترجمة",type:"movie",kind:"archive",query:"mediatype:movies AND (title:مترجم OR title:مترجمة OR title:مدبلج OR title:مدبلجة) AND (title:فيلم OR title:مسلسل)",sort:"downloads",main:1},{name:"r80",index:6,title:"وثائقيات",type:"movie",kind:"archive",query:"mediatype:movies AND (title:وثائقي OR title:وثائقية OR title:وثائقيات) AND (language:Arabic OR subject:documentary)",sort:"downloads",main:1}],p={r1:[{id:"cm:tt38884617",a:"tt38884617",t:"'Tis So Sweet",p:"https://images.metahub.space/poster/small/tt38884617/img"},{id:"cm:tt21357150",a:"tt21357150",t:"Avengers: Doomsday",p:"https://images.metahub.space/poster/small/tt21357150/img"},{id:"cm:tt38807532",a:"tt38807532",t:"Batman Knightfall Part 2: Knightquest",p:"https://images.metahub.space/poster/small/tt38807532/img"},{id:"cm:tt31378509",a:"tt31378509",t:"Dune: Part Three",p:"https://images.metahub.space/poster/small/tt31378509/img"},{id:"cm:tt38973703",a:"tt38973703",t:"En nombre de otro",p:"https://images.metahub.space/poster/small/tt38973703/img"},{id:"cm:tt37593192",a:"tt37593192",t:"Bad Day",p:"https://images.metahub.space/poster/small/tt37593192/img"},{id:"cm:tt39396318",a:"tt39396318",t:"Permafrost",p:"https://live.metahub.space/poster/small/tt39396318/img"},{id:"cm:tt34718200",a:"tt34718200",t:"The Debut",p:"https://live.metahub.space/poster/small/tt34718200/img"},{id:"cm:tt0321715",a:"tt0321715",t:"La classe américaine",p:"https://images.metahub.space/poster/small/tt0321715/img"},{id:"cm:tt34382912",a:"tt34382912",t:"The Gallerist",p:"https://images.metahub.space/poster/small/tt34382912/img"},{id:"cm:tt34491649",a:"tt34491649",t:"Zero A.D.: The Birth of Christ",p:"https://live.metahub.space/poster/small/tt34491649/img"},{id:"cm:tt27052307",a:"tt27052307",t:"Maserati: The Brothers",p:"https://live.metahub.space/poster/small/tt27052307/img"}],r2:[{id:"cm:tt45368240",a:"tt45368240",t:"You Can See Everything",p:"https://images.metahub.space/poster/small/tt45368240/img"},{id:"cm:tt44766123",a:"tt44766123",t:"Naza",p:"https://images.metahub.space/poster/small/tt44766123/img"},{id:"cm:tt51547873",a:"tt51547873",t:"A Deadly Affair: The Pamela Smart Story",p:"https://images.metahub.space/poster/small/tt51547873/img"},{id:"cm:tt36462222",a:"tt36462222",t:"Titanic: The Digital Resurrection",p:"https://images.metahub.space/poster/small/tt36462222/img"},{id:"cm:tt8488126",a:"tt8488126",t:"The Inventor: Out for Blood in Silicon Valley",p:"https://images.metahub.space/poster/small/tt8488126/img"},{id:"cm:tt36957857",a:"tt36957857",t:"Jean-Michel Basquiat",p:"https://live.metahub.space/poster/small/tt36957857/img"},{id:"cm:tt39461889",a:"tt39461889",t:"The Slightest Touch",p:"https://images.metahub.space/poster/small/tt39461889/img"},{id:"cm:tt39150234",a:"tt39150234",t:"The History of Concrete",p:"https://images.metahub.space/poster/small/tt39150234/img"},{id:"cm:tt43682722",a:"tt43682722",t:"14th",p:"https://images.metahub.space/poster/small/tt43682722/img"},{id:"cm:tt27041231",a:"tt27041231",t:"Musk",p:"https://images.metahub.space/poster/small/tt27041231/img"},{id:"cm:tt7664504",a:"tt7664504",t:"Three Identical Strangers",p:"https://images.metahub.space/poster/small/tt7664504/img"},{id:"cm:tt34686029",a:"tt34686029",t:"Bill Burr: Drop Dead Years",p:"https://images.metahub.space/poster/small/tt34686029/img"}],r3:[{id:"cm:tt31614143",a:"tt31614143",t:"The Murder of JonBenét Ramsey",p:"https://images.metahub.space/poster/small/tt31614143/img"},{id:"cm:tt28756872",a:"tt28756872",t:"All the Love Our Hearts Carry",p:"https://live.metahub.space/poster/small/tt28756872/img"},{id:"cm:tt36475261",a:"tt36475261",t:"Pride and Prejudice",p:"https://images.metahub.space/poster/small/tt36475261/img"},{id:"cm:tt37433759",a:"tt37433759",t:"Trinity",p:"https://images.metahub.space/poster/small/tt37433759/img"},{id:"cm:tt43613803",a:"tt43613803",t:"Fool Night",p:"https://images.metahub.space/poster/small/tt43613803/img"},{id:"cm:tt38681811",a:"tt38681811",t:"Toos: The Van der Valk Kidnapping",p:"https://live.metahub.space/poster/small/tt38681811/img"},{id:"cm:tt18224594",a:"tt18224594",t:"Blade Runner 2099",p:"https://images.metahub.space/poster/small/tt18224594/img"},{id:"cm:tt33004920",a:"tt33004920",t:"The Trials of Karen Read",p:"https://live.metahub.space/poster/small/tt33004920/img"},{id:"cm:tt36843594",a:"tt36843594",t:"Dig",p:"https://images.metahub.space/poster/small/tt36843594/img"},{id:"cm:tt38336631",a:"tt38336631",t:"Road",p:"https://images.metahub.space/poster/small/tt38336631/img"},{id:"cm:tt38734657",a:"tt38734657",t:"River of No Return",p:"https://live.metahub.space/poster/small/tt38734657/img"},{id:"cm:tt36786185",a:"tt36786185",t:"The Altruists",p:"https://images.metahub.space/poster/small/tt36786185/img"}],r4:[{id:"cm:tt18270542",a:"tt18270542",t:"Ray Gunn",p:"https://images.metahub.space/poster/small/tt18270542/img"},{id:"cm:tt1160419",a:"tt1160419",t:"Dune",p:"https://images.metahub.space/poster/small/tt1160419/img"},{id:"cm:tt38973703",a:"tt38973703",t:"En nombre de otro",p:"https://images.metahub.space/poster/small/tt38973703/img"},{id:"cm:tt15239678",a:"tt15239678",t:"Dune: Part Two",p:"https://images.metahub.space/poster/small/tt15239678/img"},{id:"cm:tt45368240",a:"tt45368240",t:"You Can See Everything",p:"https://images.metahub.space/poster/small/tt45368240/img"},{id:"cm:tt11995650",a:"tt11995650",t:"I Play Rocky",p:"https://images.metahub.space/poster/small/tt11995650/img"},{id:"cm:tt33764258",a:"tt33764258",t:"The Odyssey",p:"https://images.metahub.space/poster/small/tt33764258/img"},{id:"cm:tt4154796",a:"tt4154796",t:"Avengers: Endgame",p:"https://images.metahub.space/poster/small/tt4154796/img"},{id:"cm:tt0099785",a:"tt0099785",t:"Home Alone",p:"https://images.metahub.space/poster/small/tt0099785/img"},{id:"cm:tt22084616",a:"tt22084616",t:"Spider-Man: Brand New Day",p:"https://images.metahub.space/poster/small/tt22084616/img"},{id:"cm:tt0314331",a:"tt0314331",t:"Love Actually",p:"https://images.metahub.space/poster/small/tt0314331/img"},{id:"cm:tt0097958",a:"tt0097958",t:"National Lampoon's Christmas Vacation",p:"https://images.metahub.space/poster/small/tt0097958/img"}],r6:[{id:"ia:FilmAndalouseMonAmour",a:"FilmAndalouseMonAmour",t:"Film Andalouse , Mon Amour فيلم مغربي الأندلس مونامور",p:"https://archive.org/services/img/FilmAndalouseMonAmour"},{id:"ia:omar-lotfi-amal-ayouch-sexe-scene-film-marocain",a:"omar-lotfi-amal-ayouch-sexe-scene-film-marocain",t:"OMAR LOTFI AMAL AYOUCH SEXE SCENE FILM MAROCAIN فنانة مغاربة بغاو اوصلو للعالمية بسكس مشاه",p:"https://archive.org/services/img/omar-lotfi-amal-ayouch-sexe-scene-film-marocain"},{id:"ia:FilmMarocainNiaTaghleb",a:"FilmMarocainNiaTaghleb",t:"Film Marocain Nia Taghleb فيلم مغربي النية تغلب",p:"https://archive.org/services/img/FilmMarocainNiaTaghleb"},{id:"ia:FilmLaRoute",a:"FilmLaRoute",t:"Film La Route فيلم مغربي الطريق",p:"https://archive.org/services/img/FilmLaRoute"},{id:"ia:FilmChaouchComplet",a:"FilmChaouchComplet",t:"Film Chaouch Complet فيلم مغربي فيلم شاوش",p:"https://archive.org/services/img/FilmChaouchComplet"},{id:"ia:FilmMarocainYacoute",a:"FilmMarocainYacoute",t:"Film Marocain Yacoute فيلم مغربي ياقوت",p:"https://archive.org/services/img/FilmMarocainYacoute"},{id:"ia:FilmMarocainRajelHlima.",a:"FilmMarocainRajelHlima.",t:"Film Marocain Rajel Hlima فيلم مغربي راجل حليمة .",p:"https://archive.org/services/img/FilmMarocainRajelHlima."},{id:"ia:FilmMarchalHamam",a:"FilmMarchalHamam",t:"Film Marchal Hamam فيلم مغربي مرشال حمام بدون مقدمة",p:"https://archive.org/services/img/FilmMarchalHamam"},{id:"ia:in-shot-20260929-203806101",a:"in-shot-20260929-203806101",t:"فيلم مغربي سر الإنتقام",p:"https://archive.org/services/img/in-shot-20260929-203806101"},{id:"ia:film-marocain-2026-film-dramatique-marocain-complet",a:"film-marocain-2026-film-dramatique-marocain-complet",t:"Film Marocain 2026 فيلم مغربي رفيق بوبكر Film Dramatique Marocain Complet",p:"https://archive.org/services/img/film-marocain-2026-film-dramatique-marocain-complet"},{id:"ia:2023-film-marocain-tahaddi-720p",a:"2023-film-marocain-tahaddi-720p",t:"جديد فيلم مغربي التحدي 2023 Film Marocain Tahaddi [ 720p]",p:"https://archive.org/services/img/2023-film-marocain-tahaddi-720p"},{id:"ia:4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd",a:"4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd",t:"فيلم مغربي حب و خيانة",p:"https://archive.org/services/img/4b-7783a-0-d-7bb-47d-1-bff-6-3c-9b-8d-69d-8bd"}],r7:[{id:"ia:20240614_bamou-maghribi-fi-brazil-2024",a:"20240614_bamou-maghribi-fi-brazil-2024",t:"الحكاية وراء زواجي بفتاة برازيلية كانت مدمنة على مسلسل مغربي",p:"https://archive.org/services/img/20240614_bamou-maghribi-fi-brazil-2024"},{id:"ia:al-madi-la-yamut-part2",a:"al-madi-la-yamut-part2",t:"الماضي لا يموت (2019) — الجزء الثاني — مسلسل مغربي",p:"https://archive.org/services/img/al-madi-la-yamut-part2"},{id:"ia:al-shyatyn-la-ttwb",a:"al-shyatyn-la-ttwb",t:"الشياطين لا تتوب (2024) — مسلسل مغربي",p:"https://archive.org/services/img/al-shyatyn-la-ttwb"},{id:"ia:al-sdyq",a:"al-sdyq",t:"الصديق (2026) — مسلسل مغربي",p:"https://archive.org/services/img/al-sdyq"},{id:"ia:al-madi-la-yamut-part1",a:"al-madi-la-yamut-part1",t:"الماضي لا يموت (2019) — الجزء الأول — مسلسل مغربي",p:"https://archive.org/services/img/al-madi-la-yamut-part1"},{id:"ia:ash-hada",a:"ash-hada",t:"آش هادا (2024) — مسلسل مغربي",p:"https://archive.org/services/img/ash-hada"},{id:"ia:dyrw-al-nya",a:"dyrw-al-nya",t:"ديرو النية (2023) — مسلسل مغربي",p:"https://archive.org/services/img/dyrw-al-nya"},{id:"ia:rhma_20261118",a:"rhma_20261118",t:"رحمة (2025) — الموسم الأول",p:"https://archive.org/services/img/rhma_20261118"}],r8:[{id:"ia:4Aflam4u",a:"4Aflam4u",t:"مسرحية الحكم لكم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل اشترك بقناتي باليوتيوب A",p:"https://archive.org/services/img/4Aflam4u"},{id:"ia:3Aflam4u",a:"3Aflam4u",t:"مسرحية مبروك ما ياكم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل",p:"https://archive.org/services/img/3Aflam4u"},{id:"ia:IMG7005",a:"IMG7005",t:"مسرحية العظماء السبعه",p:"https://archive.org/services/img/IMG7005"},{id:"ia:Aflam-4u",a:"Aflam-4u",t:"مسرحية اخر رجل بالعالم جودة واضحة عاليه 3 ساعات كاملة من الضحك المتواصل اشترك بقناتي باليو",p:"https://archive.org/services/img/Aflam-4u"},{id:"ia:9Aflam4u",a:"9Aflam4u",t:"مسرحية الحكم لكم جودة Full HD عالية الوضوح اشترك بالقناة",p:"https://archive.org/services/img/9Aflam4u"},{id:"ia:8Aflam4u",a:"8Aflam4u",t:"مسرحية مبروك ماياكم",p:"https://archive.org/services/img/8Aflam4u"},{id:"ia:aboalistar_20220510_1948",a:"aboalistar_20220510_1948",t:"[www.arabp2p.net]_-_مسرحيات قحفية وغترة وعقال [2021][WEB DL][Ballam][1080p]",p:"https://archive.org/services/img/aboalistar_20220510_1948"},{id:"ia:ar-movie.com",a:"ar-movie.com",t:"مسرحية جنوب افريقيا",p:"https://archive.org/services/img/ar-movie.com"},{id:"ia:20210614_20210614_1519",a:"20210614_20210614_1519",t:"مسرحية البغبغان",p:"https://archive.org/services/img/20210614_20210614_1519"},{id:"ia:20210203_20210203_1557",a:"20210203_20210203_1557",t:"مسرحيات زمان",p:"https://archive.org/services/img/20210203_20210203_1557"},{id:"ia:3nbar-9",a:"3nbar-9",t:"مسرحية عنبر 9",p:"https://archive.org/services/img/3nbar-9"},{id:"ia:20210510_20210510_0554",a:"20210510_20210510_0554",t:"مسرحية مدرسة المشاغبين بالألوان",p:"https://archive.org/services/img/20210510_20210510_0554"},{id:"ia:Ma3Alh7ekayat",a:"Ma3Alh7ekayat",t:"مسرحيات",p:"https://archive.org/services/img/Ma3Alh7ekayat"},{id:"ia:20191007_20191007_0141",a:"20191007_20191007_0141",t:"مسرحية آه يا درب الزلق",p:"https://archive.org/services/img/20191007_20191007_0141"},{id:"ia:5Aflam4u",a:"5Aflam4u",t:"مسرحية الحكم لكم جودة Full HD عالية الوضوح اشترك بالقناة",p:"https://archive.org/services/img/5Aflam4u"},{id:"ia:VTS011_201509",a:"VTS011_201509",t:"مسرحية الزعيم",p:"https://archive.org/services/img/VTS011_201509"},{id:"ia:Tariq.Ali.plays",a:"Tariq.Ali.plays",t:"مسرحية البيت بيتك",p:"https://archive.org/services/img/Tariq.Ali.plays"},{id:"ia:2_20210205_20210205_1649",a:"2_20210205_20210205_1649",t:"مشاهدة برنامج مسرح مصر الموسم الرابع حلقة 2 مسرحية راس السنة ماي سيما",p:"https://archive.org/services/img/2_20210205_20210205_1649"},{id:"ia:20191015_20191015_0401",a:"20191015_20191015_0401",t:"مسرحية خاربة خاربة",p:"https://archive.org/services/img/20191015_20191015_0401"},{id:"ia:1080-p-hd_202409",a:"1080-p-hd_202409",t:"مسرحية ولد بطنها( 1080 P HD)",p:"https://archive.org/services/img/1080-p-hd_202409"},{id:"ia:20200110_20200110_1637",a:"20200110_20200110_1637",t:"مسرحية ولد بطنها",p:"https://archive.org/services/img/20200110_20200110_1637"},{id:"ia:7Aflam4u",a:"7Aflam4u",t:"مسرحيات Full HD عالية الوضوح",p:"https://archive.org/services/img/7Aflam4u"},{id:"ia:lokandet_elfardous",a:"lokandet_elfardous",t:"مسرحية لوكاندة الفردوس 1964م",p:"https://archive.org/services/img/lokandet_elfardous"},{id:"ia:muslim2006_1907",a:"muslim2006_1907",t:"عاشوراء 13-12-2010+مسرحية ابو الحروف",p:"https://archive.org/services/img/muslim2006_1907"}],r9:[{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b3~d9~84~d8~b7~d8~a7~d9~86~d8~a9-2026-~d9~85~d8~aa~d8~b1~d8~ac~d9~85",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b3~d9~84~d8~b7~d8~a7~d9~86~d8~a9-2026-~d9~85~d8~aa~d8~b1~d8~ac~d9~85",t:"فيلم سلطانة 2026 مترجم",p:"https://3shq.net/wp-content/uploads/2026/09/images-3-244x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d9~85~d8~af~d9~84~d9~84-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-hd",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d9~85~d8~af~d9~84~d9~84-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-hd",t:"فيلم المدلل مترجم HD",p:"https://3shq.net/wp-content/uploads/2025/06/صورة-المدلل-241x300.webp"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~84~d8~a7-~d8~aa~d8~b1~d8~ad~d9~84~d9~8a-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-njpoc",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~84~d8~a7-~d8~aa~d8~b1~d8~ad~d9~84~d9~8a-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-njpoc",t:"فيلم لا ترحلي 2022 مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/11/MV5BNzVkNjA0MmYtZGFjOC00ODNmLWE2OTUtMDE2MmM2ZGQ5MTBlXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_SX700-393x550-1-214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~85~d9~87~d8~b1~d8~ac~d8~a7~d9~86-~d8~a7~d9~84~d8~aa~d8~b1~d9~88~d8~a8~d8~a7~d8~af~d9~88~d8~b1-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-yybto",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~85~d9~87~d8~b1~d8~ac~d8~a7~d9~86-~d8~a7~d9~84~d8~aa~d8~b1~d9~88~d8~a8~d8~a7~d8~af~d9~88~d8~b1-2022-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-yybto",t:"فيلم مهرجان التروبادور 2022 مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/09/MV5BMGFmNGRjZjAtNTQ3ZS00MmYxLWIyOWQtMjEyNDJjNTk1MDU3XkEyXkFqcGdeQXVyMTI1NDEyNTM5._V1_FMjpg_UX1000_-.jpg_UY1200--240x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d8~b9~d9~86~d9~82~d8~a7~d8~a1-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-8au8a",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~84~d8~b9~d9~86~d9~82~d8~a7~d8~a1-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-8au8a",t:"فيلم العنقاء مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/07/فيلم-Anka-2022-200x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~82~d9~8a~d8~a7~d9~85~d8~a9-~d8~a7~d9~84~d8~ad~d8~a8-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-endk3",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~82~d9~8a~d8~a7~d9~85~d8~a9-~d8~a7~d9~84~d8~ad~d8~a8-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-endk3",t:"فيلم قيامة الحب مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/06/MV5BMDgyMGE5MjMtNGIxZi00OGI0LTk3ZDctZjdmYTZiZDA1YTRhXkEyXkFqcGdeQXVyMTUxNzAwNw@@._V1_-scaled-1-200x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b9~d9~86-~d8~a7~d9~84~d8~ad~d8~a8-~d9~88~d8~a7~d9~84~d8~a7~d8~b7~d8~a8~d8~a7~d9~82-~d8~a7~d9~84~d8~b7~d8~a7~d8~a6~d8~b1~d8~a9-2022-~d9~85~d8~aa~d8~b1~d8~ac-4f79171e",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~b9~d9~86-~d8~a7~d9~84~d8~ad~d8~a8-~d9~88~d8~a7~d9~84~d8~a7~d8~b7~d8~a8~d8~a7~d9~82-~d8~a7~d9~84~d8~b7~d8~a7~d8~a6~d8~b1~d8~a9-2022-~d9~85~d8~aa~d8~b1~d8~ac-4f79171e",t:"فيلم عن الحب والاطباق الطائرة 2022 مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/05/MV5BYTI2MzliNzQtZGJkMy00ZDI3LWFjNjctZDA0N2VmYzE4ZmYyXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200--214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~af~d8~b1~d8~a8-~d8~a7~d9~84~d8~b3~d9~84~d8~a7~d9~85~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-btuce",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~af~d8~b1~d8~a8-~d8~a7~d9~84~d8~b3~d9~84~d8~a7~d9~85~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-btuce",t:"فيلم درب السلامة مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/05/MV5BZDFlNjcwMmYtMGFkYi00YTQ4LTlhZmUtZmNlYzE5ZmY0Y2NmXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200--214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a8~d9~8a~d9~86-~d8~a7~d9~8a~d8~af-~d8~a7~d9~85~d9~8a~d9~86~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-isqsu",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a8~d9~8a~d9~86-~d8~a7~d9~8a~d8~af-~d8~a7~d9~85~d9~8a~d9~86~d8~a9-~d9~85~d8~aa~d8~b1~d8~ac~d9~85-isqsu",t:"فيلم بين ايد امينة مترجم HD",p:"https://3shq.net/wp-content/uploads/2022/03/MV5BZmRkNTJhYWYtZDM2My00ZDAwLTg5MGItNjE4NjlhNWE5ZjMzXkEyXkFqcGdeQXVyMTkyOTU2NzQ@._V1_FMjpg_UX1000_-.jpg_UY1200-440x550-1-240x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~83~d9~85~d8~a7~d9~86-~d8~a7~d8~a8~d9~8a-babamin-kemani-2022-81pgx",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d9~83~d9~85~d8~a7~d9~86-~d8~a7~d8~a8~d9~8a-babamin-kemani-2022-81pgx",t:"فيلم كمان ابي 2022 مترجم",p:"https://3shq.net/wp-content/uploads/2022/01/MV5BYTAwMDQ3MmYtZmJmOC00NzU2LWI3YTEtMjVkNWY2OTE3MzliXkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_FMjpg_UX1000_-.jpg_UY1200-393x550-1-214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a7~d8~b1~d8~b3-~d8~a7~d9~84~d8~a7~d8~ae-brothers-keeper-2021-cbipa",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a7~d8~b1~d8~b3-~d8~a7~d9~84~d8~a7~d8~ae-brothers-keeper-2021-cbipa",t:"فيلم حارس الاخ Brother’s Keeper 2021 مترجم",p:"https://3shq.net/wp-content/uploads/2022/01/315x420_c377b51429db8af7054f6e64f9de418e370cb58f7a6c02d2c326bc23cb31b2bb-225x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~86~d8~a7-~d8~a7~d8~b3~d8~aa~d8~ad~d9~82-~d8~ad~d8~a8~d9~83-2021-wogui",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d9~86~d8~a7-~d8~a7~d8~b3~d8~aa~d8~ad~d9~82-~d8~ad~d8~a8~d9~83-2021-wogui",t:"فيلم انا استحق حبك 2021 مترجم",p:"https://3shq.net/wp-content/uploads/2021/11/MV5BODViMTFmNzQtY2FmZC00N2E3LWFhMjktN2RiZGJlMWQzMDQ3XkEyXkFqcGdeQXVyMTIyMjI4OTkx._V1_-392x550-1-214x300.jpg"},{id:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d8~b9~d8~b1~d8~a7~d9~81-4-~d9~85~d8~b1~d9~8a~d9~85-2020-0idst",a:"3isk_~d9~81~d9~8a~d9~84~d9~85-~d8~a7~d8~b9~d8~b1~d8~a7~d9~81-4-~d9~85~d8~b1~d9~8a~d9~85-2020-0idst",t:"فيلم اعراف 4 : مريم 2020 مترجم",p:"https://3shq.net/wp-content/uploads/2021/10/MV5BMTUwYTM3Y2EtMmI1NC00MmNjLTkwMjEtNDY0ZTY1ZThkMWE2XkEyXkFqcGdeQXVyMTE2MTc3MzU1._V1_SX700-388x550-1-212x300.jpg"},{id:"3isk_~d9~85~d8~b4~d8~a7~d9~87~d8~af~d8~a9-~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a8-~d8~a8~d9~84~d8~a7-~d9~88~d8~b9~d9~8a-gxuta",a:"3isk_~d9~85~d8~b4~d8~a7~d9~87~d8~af~d8~a9-~d9~81~d9~8a~d9~84~d9~85-~d8~ad~d8~a8-~d8~a8~d9~84~d8~a7-~d9~88~d8~b9~d9~8a-gxuta",t:"مشاهدة فيلم حب بلا وعي مترجم",p:"https://3shq.net/wp-content/uploads/2021/08/MV5BZmQ0NThlY2EtZmJkNC00NjhiLTkxZjYtZWI3ODQwYzI5ZWVjXkEyXkFqcGdeQXVyNDg4MjkzNDk@._V1_-381x550-1-208x300.jpg"},{id:"3isk_watch-movies-movie-sag-salim",a:"3isk_watch-movies-movie-sag-salim",t:"فيلم صاغ سليم Sag Salim 2012 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/coCanvmNLFhD07LrFPV8BMtRetS.jpg"},{id:"3isk_watch-movies-movie-takva",a:"3isk_watch-movies-movie-takva",t:"فيلم تقوى Takva 2006 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/ta0V8MRI7rQJXNRdnaKARpgUASw.jpg"},{id:"3isk_watch-movies-movie-kalandar-sogugu",a:"3isk_watch-movies-movie-kalandar-sogugu",t:"فيلم برد كالاندار Kalandar Sogugu 2016 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/94eZ1ox44Y6MY3Ku9XEcriI3l22.jpg"},{id:"3isk_watch-movies-movie-musallat",a:"3isk_watch-movies-movie-musallat",t:"فيلم مسلط Musallat 2007 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/vswySUyQns74QCVcwcLaGNjJ27I.jpg"},{id:"3isk_watch-movies-movie-plastik-ruya",a:"3isk_watch-movies-movie-plastik-ruya",t:"فيلم الحلم البلاستيكي Plastik Rüya 2021 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/xjhVrkDvAmZM81bUGl87sTahFET.jpg"},{id:"3isk_watch-movies-movie-susuz-yaz",a:"3isk_watch-movies-movie-susuz-yaz",t:"فيلم صيف جاف Susuz Yaz 1963 مترجم",p:"https://3iskk.xyz/wp-content/uploads/2026/12/uUuxr9C5TAQTfladuNR6F6soACf.jpg"}],r10:[{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~87~d8~b0~d8~a7-~d8~a7~d9~84~d8~a8~d8~ad~d8~b1-~d8~b3~d9~88~d9~81-~d9~8a~d9~81~d9~8a~d8~b6",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~87~d8~b0~d8~a7-~d8~a7~d9~84~d8~a8~d8~ad~d8~b1-~d8~b3~d9~88~d9~81-~d9~8a~d9~81~d9~8a~d8~b6",t:"مسلسل هذا البحر سوف يفيض",p:"https://3shq.net/wp-content/uploads/2026/10/images-239x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b4~d8~b1~d8~a7~d8~a8-~d8~a7~d9~84~d8~aa~d9~88~d8~aa",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b4~d8~b1~d8~a7~d8~a8-~d8~a7~d9~84~d8~aa~d9~88~d8~aa",t:"مسلسل شراب التوت",p:"https://3shq.net/wp-content/uploads/2024/09/Sharab-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d9~86~d9~81~d8~b3~d8~ac",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d9~86~d9~81~d8~b3~d8~ac",t:"مسلسل البنفسج",p:"https://3shq.net/wp-content/uploads/2026/12/7Ktw2nFun67hebWdHetW7xZuJER-200x300.webp"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d9~8a~d8~ab-~d8~aa~d8~b4~d8~b1~d9~82-~d8~a7~d9~84~d8~b4~d9~85~d8~b3",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d9~8a~d8~ab-~d8~aa~d8~b4~d8~b1~d9~82-~d8~a7~d9~84~d8~b4~d9~85~d8~b3",t:"مسلسل حيث تشرق الشمس",p:"https://3shq.net/wp-content/uploads/2026/09/images-4-225x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~8a~d8~a7~d9~85-~d9~85~d8~b4~d9~85~d8~b3~d8~a9",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~8a~d8~a7~d9~85-~d9~85~d8~b4~d9~85~d8~b3~d8~a9",t:"مسلسل أيام مشمسة",p:"https://3shq.net/wp-content/uploads/2026/12/952374825_18181677154454212_4324187089917595575_n-225x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~86~d8~aa-~d9~85~d9~86-~d8~a3~d8~ad~d8~a8",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d9~86~d8~aa-~d9~85~d9~86-~d8~a3~d8~ad~d8~a8",t:"مسلسل أنت من أحب",p:"https://3shq.net/wp-content/uploads/2025/12/598121816_122166181934608682_1887353635369791631_n-240x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d8~a6~d8~b1-~d8~a7~d9~84~d9~85~d8~b8~d9~84~d9~85",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~a8~d8~a6~d8~b1-~d8~a7~d9~84~d9~85~d8~b8~d9~84~d9~85",t:"مسلسل البئر المظلم",p:"https://3shq.net/wp-content/uploads/2026/12/841651333_18174772840454212_1287709308814655308_n-225x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a8~d8~a7~d8~a6~d8~b9~d8~a9-~d8~a7~d9~84~d8~b2~d9~87~d9~88~d8~b1",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a8~d8~a7~d8~a6~d8~b9~d8~a9-~d8~a7~d9~84~d8~b2~d9~87~d9~88~d8~b1",t:"مسلسل بائعة الزهور",p:"https://3shq.net/wp-content/uploads/2026/12/6Xr5GQqwxceVpzpKXC6ZOt42slH-200x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d8~a8~d9~83-~d9~86~d8~a7~d8~b1",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~ad~d8~a8~d9~83-~d9~86~d8~a7~d8~b1",t:"مسلسل حبك نار",p:"https://3shq.net/wp-content/uploads/2026/09/Nar-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~aa~d8~ad~d8~aa-~d8~a7~d9~84~d8~a3~d8~b1~d8~b6",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~aa~d8~ad~d8~aa-~d8~a7~d9~84~d8~a3~d8~b1~d8~b6",t:"مسلسل تحت الأرض",p:"https://3shq.net/wp-content/uploads/2026/10/Taht-ard-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~82~d9~87~d9~88~d8~a9-~d8~a7~d9~84~d9~85~d8~a7~d9~84~d8~ad~d8~a9",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~82~d9~87~d9~88~d8~a9-~d8~a7~d9~84~d9~85~d8~a7~d9~84~d8~ad~d8~a9",t:"مسلسل القهوة المالحة",p:"https://3shq.net/wp-content/uploads/2026/09/images-1-170x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~86~d8~b5~d9~81-~d8~a7~d9~84~d8~a3~d9~85",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~86~d8~b5~d9~81-~d8~a7~d9~84~d8~a3~d9~85",t:"مسلسل نصف الأم",p:"https://3shq.net/wp-content/uploads/2026/09/images-6-239x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b5~d9~8a~d9~81-~d8~ac~d8~a7~d9~81",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~b5~d9~8a~d9~81-~d8~ac~d8~a7~d9~81",t:"مسلسل صيف جاف",p:"https://3shq.net/wp-content/uploads/2026/11/images-224x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~af~d9~8a~d9~86~d8~a9-~d8~a7~d9~84~d8~a8~d8~b9~d9~8a~d8~af~d8~a9",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~af~d9~8a~d9~86~d8~a9-~d8~a7~d9~84~d8~a8~d8~b9~d9~8a~d8~af~d8~a9",t:"مسلسل المدينة البعيدة",p:"https://3shq.net/wp-content/uploads/2026/09/medine-S03-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a5~d8~b3~d8~b7~d9~86~d8~a8~d9~88~d9~84-~d8~b1~d8~a3~d8~b3~d8~a7~d9~8b-~d8~b9~d9~84~d9~89-~d8~b9~d9~82~d8~a8",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a5~d8~b3~d8~b7~d9~86~d8~a8~d9~88~d9~84-~d8~b1~d8~a3~d8~b3~d8~a7~d9~8b-~d8~b9~d9~84~d9~89-~d8~b9~d9~82~d8~a8",t:"مسلسل إسطنبول رأساً على عقب",p:"https://3shq.net/wp-content/uploads/2026/06/Istanbul-long-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d8~b4~d8~b1~d9~81-~d8~aa~d9~8a~d9~83",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a3~d8~b4~d8~b1~d9~81-~d8~aa~d9~8a~d9~83",t:"مسلسل أشرف تيك",p:"https://3shq.net/wp-content/uploads/2026/12/939320643_18444008890181182_7048715262046812955_n-227x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~b2~d9~88~d8~a7~d8~ac-~d8~ac~d9~85~d9~8a~d9~84",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d8~b2~d9~88~d8~a7~d8~ac-~d8~ac~d9~85~d9~8a~d9~84",t:"مسلسل الزواج جميل",p:"https://3shq.net/wp-content/uploads/2026/09/196-143908-series-marriage-beautiful-air-channel-2-225x300.jpeg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~81~d9~8a-~d8~a7~d9~84~d8~b3~d8~a7~d8~a8~d8~b9~d8~a9-~d8~b9~d8~b4~d8~b1",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d9~81~d9~8a-~d8~a7~d9~84~d8~b3~d8~a7~d8~a8~d8~b9~d8~a9-~d8~b9~d8~b4~d8~b1",t:"مسلسل في السابعة عشر",p:"https://3shq.net/wp-content/uploads/2026/05/0f3da6c7-b339-4d53-972d-f79eb8d12b62-or-227x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~b9~d9~84~d9~85-~d8~a3~d9~88~d9~85~d9~88~d8~b1",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d8~b9~d9~84~d9~85-~d8~a3~d9~88~d9~85~d9~88~d8~b1",t:"مسلسل المعلم أومور",p:"https://3shq.net/wp-content/uploads/2026/09/images-7-201x300.jpg"},{id:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d9~86~d8~b8~d9~85~d8~a9",a:"3isk_~d9~85~d8~b3~d9~84~d8~b3~d9~84-~d8~a7~d9~84~d9~85~d9~86~d8~b8~d9~85~d8~a9",t:"مسلسل المنظمة",p:"https://3shq.net/wp-content/uploads/2024/09/GYAg5UIXEAArWo9-213x300.jpg"}],r11:[{id:"tmdb:47215",a:"47215",t:"Güneşe Yolculuk",p:"https://image.tmdb.org/t/p/w300/vxCwZGCg6JR45VXPKFEtOfR4UC0.jpg"},{id:"tmdb:654795",a:"654795",t:"Güzelliğin Portresi",p:"https://image.tmdb.org/t/p/w300/uA31e8p2tZK9qwspeSHnWFf1Oc8.jpg"},{id:"tmdb:1248795",a:"1248795",t:"فن الحب",p:"https://image.tmdb.org/t/p/w300/hjYb3zdvuedWmTH4tSD9UU3VjkZ.jpg"},{id:"tmdb:474698",a:"474698",t:"سِـجّـين 4",p:"https://image.tmdb.org/t/p/w300/hVATg6SJpfW5FC8rYpMxhqUyV7l.jpg"},{id:"tmdb:540841",a:"540841",t:"Deliler",p:"https://image.tmdb.org/t/p/w300/eLxFpYttwHHbvVb1qak2XZ8unMp.jpg"},{id:"tmdb:637920",a:"637920",t:"معجزة في الزنزانة 7",p:"https://image.tmdb.org/t/p/w300/sOfUbzu6OUL5cscGODPdpHn9C1g.jpg"},{id:"tmdb:546507",a:"546507",t:"سجّين 5",p:"https://image.tmdb.org/t/p/w300/n35ni2r90lNB0KUGVAuPeksmlHS.jpg"},{id:"tmdb:1318917",a:"1318917",t:"Rüzgara Bırak",p:"https://image.tmdb.org/t/p/w300/pg6sFi0pv8cPelkJGLZqmUxh24F.jpg"},{id:"tmdb:449546",a:"449546",t:"نيابة عنا",p:"https://image.tmdb.org/t/p/w300/a1bwLkRg8I2p6QVPEhFEhDGb3PB.jpg"},{id:"tmdb:674349",a:"674349",t:"مؤتمر التجّار",p:"https://image.tmdb.org/t/p/w300/1NDdIO4LhCtYgYgF0iEiAwx2vOE.jpg"},{id:"tmdb:1495723",a:"1495723",t:"أملي الأخير",p:"https://image.tmdb.org/t/p/w300/lGaVDZ6kLPqxypkio1fREN3z3Li.jpg"},{id:"tmdb:334175",a:"334175",t:"سِـجّـين",p:"https://image.tmdb.org/t/p/w300/fYbhwSIVl42JA4f6rs3MeE2wR4s.jpg"}],r12:[{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D8~AA~D8~AF~D8~B1~D8~A8",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D8~AA~D8~AF~D8~B1~D8~A8",t:"المتدرب",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/Cirak-2-2026-Cover-title-only-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~B4~D8~B1~D9~81-~D8~AA~D9~8A~D9~83",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~B4~D8~B1~D9~81-~D8~AA~D9~8A~D9~83",t:"أشرف تيك",p:"https://www.shooflive.watch/wp-content/uploads/2026/11/Esref-Tek-2026-Cover-b9965d4ef6a5-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D9~87~D8~AF~D9~8A-~D8~A7~D9~84~D9~85~D9~86~D8~AA~D8~B8~D8~B1",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D9~85~D9~87~D8~AF~D9~8A-~D8~A7~D9~84~D9~85~D9~86~D8~AA~D8~B8~D8~B1",t:"المهدي المنتظر",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/beklenen-mehdi-keyart-en-cover-20261218-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A5~D9~8A~D8~AC~D8~AF~D8~B1~D9~87~D8~A7~D9~86",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A5~D9~8A~D8~AC~D8~AF~D8~B1~D9~87~D8~A7~D9~86",t:"إيجدرهان",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/ejderhan-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AA~D8~AC~D8~B3~D8~B3",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AA~D8~AC~D8~B3~D8~B3",t:"تجسس",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/espiyonaj-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~B9~D9~85~D9~84~D9~8A~D8~A9-~D8~A3~D9~84~D9~8A~D8~B3~D8~AA~D8~A7",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~B9~D9~85~D9~84~D9~8A~D8~A9-~D8~A3~D9~84~D9~8A~D8~B3~D8~AA~D8~A7",t:"عملية أليستا",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/operasyon-alesta-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D8~B3~D8~AA~D9~85~D8~B9",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D8~B3~D8~AA~D9~85~D8~B9",t:"استمع",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/bi-dinle-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D8~A3~D8~AD~D8~AF-~D8~A7~D9~84~D8~B9~D8~A7~D8~B5~D9~81",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A7~D9~84~D8~A3~D8~AD~D8~AF-~D8~A7~D9~84~D8~B9~D8~A7~D8~B5~D9~81",t:"الأحد العاصف",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/ruzgarli-pazar-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A8~D9~8A~D8~B1~D8~A7-~D8~A7~D9~86~D8~B8~D8~B1-~D8~A5~D9~84~D9~8A~D9~91",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A8~D9~8A~D8~B1~D8~A7-~D8~A7~D9~86~D8~B8~D8~B1-~D8~A5~D9~84~D9~8A~D9~91",t:"بيرا: انظر إليّ",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/pera-gor-beni-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~BA~D9~86~D9~8A~D8~A9-~D8~B4~D8~AE~D8~B5-~D8~A2~D8~AE~D8~B1",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D8~BA~D9~86~D9~8A~D8~A9-~D8~B4~D8~AE~D8~B5-~D8~A2~D8~AE~D8~B1",t:"أغنية شخص آخر",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/baskasinin-sarkisi-official-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AC~D9~88~D9~87~D8~B1",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~AC~D9~88~D9~87~D8~B1",t:"جوهر",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/cevher-cover-671x377.webp"},{id:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D9~84~D9~81-~D9~84~D9~8A~D9~84~D8~A9-~D9~88~D9~84~D9~8A~D9~84~D8~A9",a:"shooflive_series__~D9~85~D8~B3~D9~84~D8~B3~D9~84-~D8~A3~D9~84~D9~81-~D9~84~D9~8A~D9~84~D8~A9-~D9~88~D9~84~D9~8A~D9~84~D8~A9",t:"ألف ليلة وليلة",p:"https://www.shooflive.watch/wp-content/uploads/2026/12/binbir-gece-masallari-cover-671x377.webp"}],r13:[{id:"ia:HisNewJobCharlesChaplin-1915",a:"HisNewJobCharlesChaplin-1915",t:"CUKESIM's New Job! ( Charles Chaplin-1915)",p:"https://archive.org/services/img/HisNewJobCharlesChaplin-1915"},{id:"ia:sex_madness",a:"sex_madness",t:"Sex Madness",p:"https://archive.org/services/img/sex_madness"},{id:"ia:charlie_chaplin_film_fest",a:"charlie_chaplin_film_fest",t:"Charlie Chaplin Festival",p:"https://archive.org/services/img/charlie_chaplin_film_fest"},{id:"ia:TheFastandtheFuriousJohnIreland1954goofyrip",a:"TheFastandtheFuriousJohnIreland1954goofyrip",t:"The Fast And The Furious",p:"https://archive.org/services/img/TheFastandtheFuriousJohnIreland1954goofyrip"},{id:"ia:Dr.Sex",a:"Dr.Sex",t:"Dr. Sex.",p:"https://archive.org/services/img/Dr.Sex"},{id:"ia:his_girl_friday",a:"his_girl_friday",t:"His Girl Friday",p:"https://archive.org/services/img/his_girl_friday"},{id:"ia:VoyagetothePlanetofPrehistoricWomen",a:"VoyagetothePlanetofPrehistoricWomen",t:"Voyage to the Planet of Prehistoric Women",p:"https://archive.org/services/img/VoyagetothePlanetofPrehistoricWomen"},{id:"ia:house_on_haunted_hill_ipod",a:"house_on_haunted_hill_ipod",t:"House on Haunted Hill",p:"https://archive.org/services/img/house_on_haunted_hill_ipod"},{id:"ia:JungleBook",a:"JungleBook",t:"Jungle Book",p:"https://archive.org/services/img/JungleBook"},{id:"ia:reefer_madness1938",a:"reefer_madness1938",t:"Reefer Madness",p:"https://archive.org/services/img/reefer_madness1938"},{id:"ia:Sita_Sings_the_Blues",a:"Sita_Sings_the_Blues",t:"Sita Sings the Blues",p:"https://archive.org/services/img/Sita_Sings_the_Blues"},{id:"ia:utopia",a:"utopia",t:"Utopia",p:"https://archive.org/services/img/utopia"}],r14:[{id:"cm:tt33043892",a:"tt33043892",t:"Dexter: Resurrection",p:"https://images.metahub.space/poster/small/tt33043892/img"},{id:"cm:tt31614143",a:"tt31614143",t:"The Murder of JonBenét Ramsey",p:"https://images.metahub.space/poster/small/tt31614143/img"},{id:"cm:tt7441658",a:"tt7441658",t:"Black Clover",p:"https://images.metahub.space/poster/small/tt7441658/img"},{id:"cm:tt37196475",a:"tt37196475",t:"Frisco King",p:"https://images.metahub.space/poster/small/tt37196475/img"},{id:"cm:tt26598805",a:"tt26598805",t:"Nocturne",p:"https://images.metahub.space/poster/small/tt26598805/img"},{id:"cm:tt11691774",a:"tt11691774",t:"Only Murders in the Building",p:"https://images.metahub.space/poster/small/tt11691774/img"},{id:"cm:tt9813792",a:"tt9813792",t:"From",p:"https://images.metahub.space/poster/small/tt9813792/img"},{id:"cm:tt36475261",a:"tt36475261",t:"Pride and Prejudice",p:"https://images.metahub.space/poster/small/tt36475261/img"},{id:"cm:tt16358384",a:"tt16358384",t:"Tulsa King",p:"https://images.metahub.space/poster/small/tt16358384/img"},{id:"cm:tt8014982",a:"tt8014982",t:"The Body",p:"https://images.metahub.space/poster/small/tt8014982/img"},{id:"cm:tt31038430",a:"tt31038430",t:"The Hunting Wives",p:"https://images.metahub.space/poster/small/tt31038430/img"},{id:"cm:tt4406178",a:"tt4406178",t:"The Gilded Age",p:"https://images.metahub.space/poster/small/tt4406178/img"}],r15:[{id:"ia:1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv",a:"1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv",t:"Mujeres Salvajes ( 1984)",p:"https://archive.org/services/img/1091-mujeres-salvajes-1984-tvrip-lat-mx-v.mkv"},{id:"ia:mujeres-salvajes-1984-1080p",a:"mujeres-salvajes-1984-1080p",t:"Mujeres Salvajes ( 1984) 1080p",p:"https://archive.org/services/img/mujeres-salvajes-1984-1080p"},{id:"ia:onibaba.-1964_202511",a:"onibaba.-1964_202511",t:"Onibaba (1964)",p:"https://archive.org/services/img/onibaba.-1964_202511"},{id:"ia:ciclo-n",a:"ciclo-n",t:"CICLÓN(1978)",p:"https://archive.org/services/img/ciclo-n"},{id:"ia:hombre-1967_202511",a:"hombre-1967_202511",t:"Hombre (1967)",p:"https://archive.org/services/img/hombre-1967_202511"},{id:"ia:the.big.house.1930",a:"the.big.house.1930",t:"The Big House (1930)",p:"https://archive.org/services/img/the.big.house.1930"},{id:"ia:the-glass-house-1972_202511",a:"the-glass-house-1972_202511",t:"The Glass House (1972)",p:"https://archive.org/services/img/the-glass-house-1972_202511"},{id:"ia:survival-zone-1983",a:"survival-zone-1983",t:"Survival Zone - Camilla Sparv, Zoli Marki",p:"https://archive.org/services/img/survival-zone-1983"},{id:"ia:high-voltage-1929_202506",a:"high-voltage-1929_202506",t:"High Voltage (1929)",p:"https://archive.org/services/img/high-voltage-1929_202506"},{id:"ia:national-geographic-i-should-be-dead-buried-alive",a:"national-geographic-i-should-be-dead-buried-alive",t:"National Geographic I Should Be Dead Buried Alive",p:"https://archive.org/services/img/national-geographic-i-should-be-dead-buried-alive"}]},c={},m=[],h=!1,u="لم يجرّب بعد";function g(t){m.push(t),m.length>40&&m.shift();try{window.console&&console.log&&console.log("ar_daily: "+t)}catch(t){}}function f(){return m.join("\n")}function v(e,a){try{Lampa.Storage.set(t+"_"+e,a)}catch(t){}}function b(e){try{var a=function(e,a){try{var i=Lampa.Storage.get(t+"_"+e,a);return null==i||"undefined"===i||"null"===i?a:i}catch(t){return a}}("cache_"+e,"");if(!a)return null;var i=JSON.parse(a);return!i||!i.t||Date.now()-i.t>72e5?null:i.v||null}catch(t){return null}}function _(t,e){try{v("cache_"+t,JSON.stringify({t:Date.now(),v:e}))}catch(t){}}function D(t,e,a,i){var d=null,r=!1;function n(t,e){r||(r=!0,t&&t(e))}try{d=new XMLHttpRequest}catch(t){return void n(a,"no xhr")}try{d.open("GET",t,!0)}catch(t){return void n(a,"open")}try{d.timeout=i||12e3}catch(t){}d.onload=function(){if(d.status>=200&&d.status<300){var t=null;try{t=JSON.parse(d.responseText)}catch(t){return void n(a,"json")}n(e,t)}else n(a,"HTTP "+d.status)},d.onerror=function(){n(a,"net")},d.ontimeout=function(){n(a,"timeout")};try{d.send()}catch(t){n(a,"send")}}function y(t,e){if(!t)return"";var a=String(t);return a.indexOf("wsrv.nl")>=0||n.test(a)?a:"https://wsrv.nl/?url="+encodeURIComponent(a.replace(/^https?:\/\//,""))+"&w="+(e||300)+"&output=jpg&q=80"}function w(t,a){return{id:"ch"+a,title:t.name,poster:"",img:"",background_image:"",source:e,method:"movie",ard:{type:"channel",id:"ch"+a,url:t.url,name:t.name,group:t.group||""}}}function k(t,a){if(!t||!t.id)return null;var i=t.poster_path?"https://image.tmdb.org/t/p/w300"+t.poster_path:"",d=t.backdrop_path?"https://image.tmdb.org/t/p/w780"+t.backdrop_path:i,r=t.title||t.name||"",n="series"===a;return{id:"tmdb:"+t.id,title:r,poster:y(i,220),img:y(i,220),background_image:y(d,780),overview:t.overview||"",release_date:t.release_date||t.first_air_date||"",vote_average:t.vote_average||0,source:e,method:n?"tv":"movie",ard:{type:"foreign",id:t.id,name:r,sub:n?"series":"movie"}}}function A(t,e,a,i){var d=z(t),r=d+"_"+e;if(c[r])a(c[r],null);else{if(1===e){var n=b(d);if(n&&n.length)return c[r]=n,void a(n,null)}D(function(t,e){var a=t.path.indexOf("?")>=0?"&":"?";return o+t.path+a+"api_key="+s+"&language=ar&page="+(e||1)}(t,e),function(i){var n,s,o=i&&i.results||[],l=[];for(n=0;n<o.length;n++)(s=k(o[n],t.type))&&l.push(s);c[r]=l,1===e&&l.length&&_(d,l),g("OK "+t.title+" · "+l.length),a(l,o.length)},function(e){g("FAIL "+t.title+" · "+e),i(e)})}}function x(t){var e=String(t||"").toLowerCase();return e=(e=e.replace(/\b(fhd|uhd|4k|hd|sd|1080p?|720p?|480p?|hevc|h\.?26[45])\b/g," ")).replace(/[\(\)\[\]\-_\.\|:]+/g," ").replace(/\s+/g," ").replace(/^\s+|\s+$/g,"")}function L(t){var e=String(t||"").toLowerCase();return/\b(4k|uhd)\b/.test(e)?4:/\b(fhd|1080p?)\b/.test(e)?3:/\b(hd|720p?)\b/.test(e)?2:/\b(sd|480p?)\b/.test(e)?0:1}function B(t,e,a){!function(t,e,a){var i=null,d=!1;function r(t,e){d||(d=!0,t&&t(e))}try{i=new XMLHttpRequest}catch(t){return void r(a,"no xhr")}try{i.open("GET",t,!0)}catch(t){return void r(a,"open")}try{i.timeout=25e3}catch(t){}i.onload=function(){i.status>=200&&i.status<300?r(e,i.responseText):r(a,"HTTP "+i.status)},i.onerror=function(){r(a,"net")},i.ontimeout=function(){r(a,"timeout")};try{i.send()}catch(t){r(a,"send")}}(t,function(t){var i=function(t){var e,a,i,d,r,n,s,o,l=String(t||"").split("\n"),p=[];for(e=0;e<l.length;e++)if(0===(s=l[e].replace(/\r$/,"")).indexOf("#EXTINF")){for(i="",o=e+1;o<l.length&&0===l[o].indexOf("#");)o++;if(o<l.length&&(i=String(l[o]).replace(/\r$/,"").replace(/^\s+|\s+$/g,"")),/^https?:\/\//i.test(i)){var c=(a=s.match(/tvg-logo="([^"]*)"/i))?a[1]:"";if(r=(a=s.match(/group-title="([^"]*)"/i))?a[1]:"",(d=(n=s.lastIndexOf(","))>=0?s.slice(n+1).replace(/^\s+|\s+$/g,""):"")&&(p.push({name:d,logo:c,group:r,url:i}),p.length>=400))break}}return p}(t);i.length?e(function(t){var e,a,i,d=[],r={};for(e=0;e<t.length;e++)(a=t[e])&&a.name&&(void 0!==r[i=x(a.name)||"#"+e]?L(a.name)>L(d[r[i]].name)&&(d[r[i]]=a):(r[i]=d.length,d.push(a)));return d}(i)):a("empty m3u")},a)}var S={},j={};function M(t){return String(t||"").toLowerCase().replace(/^https?:\/\//,"").replace(/\/+$/,"").replace(/\s+/g,"")}function T(t){return String(t||"").toLowerCase().replace(/\s+/g," ").replace(/^\s+|\s+$/g,"")}var N={"4 the music":"فور ذا ميوزك","96.6 sky abc radio":"96.6 سكاي إي بي سي راديو","abdulwali al-arkani":"عبدالولي الأركاني","al arabiya 99 fm":"العربية 99 إف إم","al arabiya fm":"العربية إف إم","al khaleejiya 100.9 fm":"الخليجية 100.9 إف إم","alarabiya fm":"العربية إف إم","alifalif fm":"ألف ألف إف إم","arab mix drama":"عرب ميكس دراما","dubai radio italia":"دبي راديو إيطاليا","elissa fm":"إليسا إف إم","europa plus (uae)":"يوروبا بلس (الإمارات)","mbc mood":"إم بي سي مود","nogoum cairo fm":"نجوم القاهرة إف إم","nogoum fm":"نجوم إف إم","om kalthom":"أم كلثوم","pulse 95":"بلس 95","quran radio from sharjah":"إذاعة القرآن من الشارقة","radio 9090 90.9":"راديو 9090 90.9","radio alrushd":"راديو الرشد","radio hits 88.2 cairo":"راديو هيتس 88.2 القاهرة","remix s-dj":"ريمكس إس دي جي","sba riyadh radio 91.5 fm":"إذاعة الرياض 91.5 إف إم","saudi quran1":"القرآن الكريم السعودية",sharjah:"الشارقة","sky arabia news tv":"سكاي عربية نيوز",_mx2:"إم إكس 2","asmaaxx/ʙʏ _mx2":"أسماء إم إكس 2","sawt el ghad":"صوت الغد","mix fm":"ميكس إف إم","radio masrawy":"راديو مصرواي","nagham fm":"نغم إف إم","mega fm":"ميجا إف إم","radio monte carlo":"راديو مونتي كارلو","bbc arabic":"بي بي سي عربي"};function F(t){var e,a,i,d=String(t||""),r="",n=[["kh","خ"],["sh","ش"],["th","ث"],["ch","تش"],["gh","غ"],["ph","ف"],["oo","و"],["ou","و"],["ee","ي"],["aa","ا"],["ai","اي"],["ay","اي"],["ei","ي"]],s={a:"ا",b:"ب",c:"ك",d:"د",e:"ي",f:"ف",g:"غ",h:"ه",i:"ي",j:"ج",k:"ك",l:"ل",m:"م",n:"ن",o:"و",p:"ب",q:"ق",r:"ر",s:"س",t:"ت",u:"و",v:"ف",w:"و",x:"كس",y:"ي",z:"ز"};for(e=0;e<d.length;e++){var o=d.charAt(e),l=o.toLowerCase();if(/[0-9\s.()+-]/.test(o))r+=o;else{a=l+d.charAt(e+1).toLowerCase();for(var p=null,c=0;c<n.length;c++)if(a===n[c][0]){p=n[c][1];break}p?(r+=p,e++):(i=s[l])&&(r+=i)}}return r.replace(/\s+/g," ").trim()}function C(t){var e=String(t||"");return/[A-Za-z]/.test(e)?(e=e.replace(/[A-Za-z][A-Za-z0-9'\u2019._-]*/g,function(t){return F(t)})).replace(/\s{2,}/g," ").trim():e}function R(t){var e=String(t||"").replace(/\s+/g," ").trim();if(!e)return e;var a=e.toLowerCase();return N[a]?N[a]:/[A-Za-z]/.test(e)?(e=(e=e.replace(/\bMBC\b/gi,"إم بي سي").replace(/\bFM\b/gi,"إف إم").replace(/\bTV\b/gi,"تلفزيون").replace(/\bHD\b/gi,"إتش دي")).replace(/[A-Za-z][A-Za-z0-9'\u2019._-]*/g,function(t){return F(t)})).replace(/\s+/g," ").trim()||String(t||""):e}function O(t){if(!t||!t.identifier)return null;var a=t.title;a&&"object"==typeof a&&(a=a[0]),a=String(a||t.identifier);var i="https://archive.org/services/img/"+t.identifier;return{id:"ia:"+t.identifier,title:a,poster:y(i,300),img:y(i,300),background_image:y(i,600),overview:"",release_date:t.year?String(t.year):"",vote_average:0,source:e,method:"movie",ard:{type:"archive",id:t.identifier,name:a}}}function q(t,e,a,i){var d=z(t),n=d+"_"+e;if(c[n])a(c[n],null);else{if(1===e){var s=b(d);if(s&&s.length)return c[n]=s,void a(s,null)}D(function(t,e){return"https://archive.org/advancedsearch.php?q="+encodeURIComponent(t.query)+"&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows=50&page="+(e||1)+"&output=json&sort%5B%5D=downloads+desc"}(t,e),function(i){var s,o,l=i&&i.response&&i.response.docs||[],p=[];try{r[d]=parseInt(i&&i.response&&i.response.numFound||0,10)||0}catch(t){}for(s=0;s<l.length;s++)(o=O(l[s]))&&p.push(o);c[n]=p,1===e&&p.length&&_(d,p),g("OK "+t.title+" · "+p.length),a(p,l.length)},function(e){g("FAIL "+t.title+" · "+e),i(e)})}}function I(t,a){if(!t||!t.id)return null;var i=t.poster||"";return{id:"cm:"+t.id,title:t.name||"",poster:y(i,220),img:y(i,220),background_image:y(t.background||i,600),overview:t.description||"",release_date:t.releaseInfo||"",vote_average:parseFloat(t.imdbRating)||0,source:e,method:"series"===a?"tv":"movie",ard:{type:"foreign",id:t.id,name:t.name||"",sub:"series"===a?"series":"movie"}}}function E(t){if(!t||!t.id)return null;var a=y(t.poster||t.landscapePoster||"",300),i=y(t.background||t.landscapePoster||t.poster||"",600),d={id:t.id,title:t.name||"",poster:a,img:a,background_image:i,overview:t.description||"",release_date:t.releaseInfo||"",vote_average:parseFloat(t.imdbRating)||0,source:e,method:"series"===t.type?"tv":"movie",ard:{type:t.type||"movie",id:t.id,name:t.name||""}};return"series"===t.type&&(d.name=t.name||"",d.first_air_date=t.releaseInfo||""),t.imdb_id&&(d.imdb_id=t.imdb_id),d}function z(t){return t.cat?t.cat+(t.query?"_"+t.query:""):t.name}function V(t){var e=new Date(t);function a(t){return t<10?"0"+t:""+t}return e.getFullYear()+"-"+a(e.getMonth()+1)+"-"+a(e.getDate())}function H(t,e,d,r){var n,s,o,l,p=z(t);if("archive"!==t.kind)if("cinemeta"!==t.kind)if("tmdb"!==t.kind)if("week"!==t.kind)if("m3u"!==t.kind&&"radio"!==t.kind){var m=p+"_"+e;if(1===e){if(c[m])return void d(c[m],null);var h=b(p);if(h&&h.length)return c[m]=h,void d(h,null)}var f=(e-1)*i,v=0;!function i(){if(v>=a.length)r("all hosts");else{var n=a[v],s=n+function(t,e,a,i){var d="";return i?d="search="+encodeURIComponent(i)+(a?"&skip="+a:""):a&&(d="skip="+a),"/catalog/"+encodeURIComponent(e)+"/"+encodeURIComponent(t)+(d?"/"+d:"")+".json"}(t.cat,t.type,0===v?f:0,t.query);D(s,function(a){var i,r,s=a&&a.metas||[],o=[];for(i=0;i<s.length;i++)(r=E(s[i]))&&o.push(r);c[m]=o,1===e&&o.length&&_(p,o),g("OK "+t.cat+" من "+n.replace(/^https:\/\//,"").split("/")[0]+" · "+o.length),u=t.title+": "+o.length+" عنصر",d(o,s.length)},function(e){g("FAIL "+t.cat+" · "+n.replace(/^https:\/\//,"").split("/")[0]+" · "+e),v+=1,i()},6e3)}}()}else{if(c[p])return void d(c[p],c[p].length);var y=b(p);if(y&&y.length)return c[p]=y,void d(y,y.length);var k=function(e){var a,i=[];for(a=0;a<e.length;a++)i.push(w(e[a],a));c[p]=i,i.length&&_(p,i),g("OK "+t.title+" · "+i.length),d(i,i.length)};"m3u"===t.kind?B(t.m3u,k,function(e){g("FAIL "+t.title+" · "+e),r(e)}):function(t,e,a,i){D(t,function(t){var d,r,n,s,o,l=t||[],p=[],c={},m={};for(d=0;d<l.length&&p.length<400;d++)(n=(r=l[d]||{}).url_resolved||r.url||"")&&/^https?:\/\//i.test(n)&&(s=M(n),o=T(r.name),s&&(c[s]||S[s]&&S[s]!==i)||o&&(m[o]||j[o]&&j[o]!==i)||(s&&(c[s]=1,S[s]=i),o&&(m[o]=1,j[o]=i),p.push({name:R(r.name||"إذاعة "+(d+1)),logo:r.favicon||"",group:"radio",url:n})));p.length?e(p):a("empty radio")},a)}(t.m3u,k,function(e){g("FAIL "+t.title+" · "+e),r(e)},z(t))}else A({name:t.name,index:t.index,title:t.title,type:t.type,kind:"tmdb",path:(n=t.type,s=7,o=Date.now(),l=o-864e5*(s||7),"series"===n?"/discover/tv?first_air_date.gte="+V(l)+"&first_air_date.lte="+V(o)+"&sort_by=popularity.desc&vote_count.gte=3":"/discover/movie?primary_release_date.gte="+V(l)+"&primary_release_date.lte="+V(o)+"&sort_by=popularity.desc&vote_count.gte=3")},e,d,r);else A(t,e,d,r);else!function(t,e,a,d){var r=z(t),n=r+"_"+e;if(c[n])a(c[n],null);else{if(1===e){var s=b(r);if(s&&s.length)return c[n]=s,void a(s,null)}var o=t.m3u;e>1&&(o=o.replace(/\.json$/,"/skip="+(e-1)*i+".json")),D(o,function(e){var i,d,s=e&&e.metas||[],o=[];for(i=0;i<s.length;i++)(d=I(s[i],t.type))&&o.push(d);c[n]=o,o.length&&_(r,o),g("OK "+t.title+" · "+o.length),a(o,s.length)},function(e){g("FAIL "+t.title+" · "+e),d(e)})}}(t,e,d,r);else q(t,e,d,r)}function Y(t,e,a,i){var d=[],r=1;!function n(){if(r>e)return a(d,d.length),void Z(t,r);H(t,r,function(t){t&&t.length&&(d=d.concat(t)),t&&t.length?(r+=1,n()):a(d,d.length)},function(){d.length?a(d,d.length):i("pages")})}()}function Z(t,e){e>4||H(t,e,function(a){a&&a.length&&Z(t,e+1)},function(){})}function U(t,a){return a&&a.length?{title:t.title,results:a.slice(0,15),url:"ard:"+(t.cat||t.name),source:e,total_pages:2}:{title:t.title,results:[],url:"ard:"+(t.cat||t.name),source:e,total_pages:1}}function X(t,e){if(t)if(function(t){var e=String(t&&t.id||"");return!!(function(t){return t&&t.ako&&t.ako.id?t.ako:null}(t)||t&&t.mayt||0===e.indexOf("mayt:")||0===e.indexOf("yt:")||t&&t.ard&&"archive"===t.ard.type||t&&t.ard&&"channel"===t.ard.type)}(t))e(t);else{var a=window.__AKO_RESOLVE;if("function"==typeof a){var i="tv"===t.method||!(!t.ard||"series"!==t.ard.sub),d=String(t.title||"");if(d)try{a(d,i,function(a){a&&a.id?(t.ako={type:"series"===a.type?"series":"movie",id:String(a.id)},t._ako_name=a.name||"",e(t)):e(null)})}catch(t){e(null)}else e(null)}else setTimeout(function(){X(t,e)},400)}else e(null)}var G=0;function P(t,e,a){(e=e||[]).length>=6?a(e):"archive"!==t.kind?a(e):W(t,e,a)}function J(t){return"mediatype:movies AND subject:documentary"+(t?" AND language:(Arabic)":"")}function K(t,e){D("https://archive.org/advancedsearch.php?q="+encodeURIComponent(t)+"&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year&rows=40&page=1&output=json&sort%5B%5D=addeddate+desc",function(t){e(t&&t.response&&t.response.docs||[])},function(){e([])},9e3)}function Q(t,e){var a="docok_"+t,i=null;try{i=Lampa.Storage.get(a,"")}catch(t){}1!==i?0!==i?D("https://archive.org/metadata/"+encodeURIComponent(t),function(t){var i,d,r,n=t&&t.files||[],s=!1;for(i=0;i<n.length;i++)if((d=n[i])&&d.name&&/\.mp4$/i.test(d.name)&&!((r=parseInt(d.size,10)||0)&&r<2e7||r&&r>22e8)){s=!0;break}try{Lampa.Storage.set(a,s?1:0)}catch(t){}e(s)},function(){e(!1)},9e3):e(!1):e(!0)}function W(t,e,a){var i,d=e.slice(),r={};for(i=0;i<d.length;i++)r[String(d[i].id)]=1;function n(t,e){var a=15-d.length,i=0,n=0,s=[],o=!1;if(a<=0)e();else{var l=t.slice(0,Math.min(t.length,2*a+4));!function t(){if(!o)if(d.length>=15)p();else{for(;n<4&&i<l.length;)(function(e){n++,Q(e.identifier,function(a){n--,a&&s.push(e),i>=l.length&&0===n?p():t()})})(l[i++]);0===n&&i>=l.length&&p()}}()}function p(){if(!o){o=!0;for(var t=0;t<s.length&&d.length<15;t++){var a=O(s[t]);a&&!r[String(a.id)]&&(r[String(a.id)]=1,d.push(a))}e()}}}K(J(!0),function(t){n(t,function(){if(d.length>=15)return g("docs ar "+d.length),void a(d);K(J(!1),function(t){n(t,function(){g("docs "+e.length+"->"+d.length),a(d)})})})})}var tt=!1;function et(){if(!tt)try{if(!window.Lampa||!Lampa.Controller||!Lampa.Controller.collectionFocus)return;var t=document.querySelectorAll(".items-line, .row");if(!t.length)return;var e=t[0],a=e.querySelector?e.querySelector(".card"):null;if(!a)return;Lampa.Controller.collectionFocus(a,e),tt=!0,g("focus top")}catch(t){}}function at(t){Lampa.ContentRows.add({name:t.name,title:t.title,index:t.index,screen:["main"],call:function(){return function(e){var a=!1,i=0;function d(i){a||(a=!0,e(U(t,i)))}!function e(){i++;var r=!1;function n(){a||r||(i<4?setTimeout(e,1===i?1200:2===i?4e3:9e3):d(null))}try{Y(t,1,function(e){if(!a&&!r){r=!0;try{!function(t,e,a){var i=[],d=0,r=0,n=!1,s=Date.now()+6e3;function o(){n||(n=!0,a(i))}setTimeout(function(){o()},6500),function a(){if(!n)if(i.length>=e)o();else if(Date.now()>s)o();else if(d>=t.length)0===r&&o();else{for(;r<3&&G<4&&d<t.length&&i.length+r<e;)(function(s){r++,G++,X(s,function(s){r--,G--,s&&i.length<e&&i.push(s),n||(i.length>=e||d>=t.length&&0===r?o():a())})})(t[d++]);0===r&&d>=t.length&&o()}}()}(e||[],15,function(e){P(t,e,d)})}catch(t){d([])}}},n)}catch(t){n()}}()}}})}var it=null,dt=0,rt=!1;function nt(){if(!rt){rt=!0;try{var t,e,a,i,d,r,n,s,o,p,c,m,h=function(){if(it)return it;it={};for(var t=0;t<l.length;t++)it[l[t].title]=1;return it}(),u=document.querySelectorAll(".items-line, .row");for(t=0;t<u.length;t++)if((d=(i=(a=u[t]).querySelector(".items-line__title, .row__title"))?String(i.textContent||"").replace(/\s+/g," ").trim():"")&&h[d])for(r=a.querySelectorAll(".card"),e=0;e<r.length;e++)if(!(n=r[e]).getAttribute("data-ard-band")&&(s=n.querySelector(".card__view"),p=(o=n.querySelector(".card__title"))?String(o.textContent||"").replace(/\s+/g," ").trim():"",s&&p)){var g=(m=n.querySelector(".card__img"))?String(m.getAttribute("src")||""):"";if(!m||!g||!/wsrv\.nl|archive\.org|ytimg|akotv/.test(g)||m.complete&&0===m.naturalWidth)try{n.className+=" card--noposter"}catch(t){}(c=document.createElement("div")).className="ard-band";var f=document.createElement("span");f.appendChild(document.createTextNode(p)),c.appendChild(f),s.appendChild(c);try{n.setAttribute("data-ard-band","1")}catch(t){}}}catch(t){}finally{rt=!1}}}function st(){try{!function(){if(!document.getElementById("ard-band-css")){var t=document.createElement("style");t.id="ard-band-css",t.appendChild(document.createTextNode(".ard-band{position:absolute;left:0;right:0;bottom:0;z-index:6;background:rgba(0,0,0,.88);color:#fff;font-weight:700;font-size:18px;line-height:1.16;padding:5px 6px;text-align:center;direction:rtl;max-height:44%;overflow:hidden;text-shadow:0 1px 3px #000;border-radius:0 0 6px 6px}.ard-band span{display:block;max-height:2.2em;overflow:hidden}.card--noposter .card__view{background:#16202e}.card--noposter .ard-band{top:50%;bottom:auto;transform:translateY(-50%);background:transparent;max-height:84%;font-size:19px;border-radius:0}.card--noposter .card__img{opacity:0}")),(document.head||document.documentElement).appendChild(t)}}()}catch(t){}nt();try{new MutationObserver(function(){dt||(dt=setTimeout(function(){dt=0,nt()},400))}).observe(document.body,{childList:!0,subtree:!0})}catch(a){var t=0,e=setInterval(function(){nt(),++t>40&&clearInterval(e)},1500)}}var ot=[["إذاعات مصر","EG"],["إذاعات السعودية","SA"],["إذاعات الإمارات","AE"],["إذاعات المغرب","MA"]];function lt(t){var e=String(t||"").toLowerCase();return(e=e.replace(/\b(fm|am|radio|live|hd|tv)\b/g,"").replace(/[\u0631\u0627\u062f\u064a\u0648]|\u0625\u0630\u0627\u0639\u0629|\u0627\u0630\u0627\u0639\u0629/g,"")).replace(/[^a-z0-9\u0600-\u06FF]+/g,"")}function pt(t){return String(t||"").toLowerCase().replace(/^https?:\/\//,"").split("?")[0].replace(/\/$/,"")}function ct(t,e){try{Lampa.Noty.show("جاري جلب الإذاعات...")}catch(t){}!function(t,e){D(function(t){return"https://de1.api.radio-browser.info/json/stations/search?countrycode="+t+"&language=arabic&limit=1000&hidebroken=true&order=clickcount&reverse=true"}(t),function(t){var a,i,d,r,n,s,o={},l=[],p={};for(t=t||[],a=0;a<t.length;a++)(d=(i=t[a]||{}).url_resolved||i.url||"")&&/^https?:\/\//i.test(d)&&(r=lt(i.name)||pt(d),n=parseInt(i.bitrate,10)||0,(!(s=o[r])||n>(parseInt(s.bitrate,10)||0))&&(o[r]=i));for(r in o)Object.prototype.hasOwnProperty.call(o,r)&&(p[d=pt((i=o[r]).url_resolved||i.url)]||(p[d]=1,l.push({name:R(i.name||"إذاعة"),logo:i.favicon||"",url:i.url_resolved||i.url,bitrate:parseInt(i.bitrate,10)||0})));e(l)},function(){e([])},2e4)}(e,function(e){var a,i=[];for(a=0;a<e.length;a++)i.push({title:e[a].name,_st:e[a]});if(i.length)try{Lampa.Select.show({title:t+" · "+i.length,items:i,onSelect:function(t){t&&t._st&&function(t){if(t&&t.url)try{Lampa.Player.play({title:t.name||"إذاعة",url:t.url,poster:t.logo||""})}catch(e){try{Lampa.Player.play({url:t.url,title:t.name||"إذاعة"})}catch(t){try{Lampa.Noty.show("تعذر تشغيل الإذاعة")}catch(t){}}}}(t._st)},onBack:function(){mt()}})}catch(t){}else try{Lampa.Noty.show("ما كاين حتى إذاعة")}catch(t){}})}function mt(){var t,e=[];for(t=0;t<ot.length;t++)e.push({title:ot[t][0],_c:ot[t][1]});try{Lampa.Select.show({title:"الإذاعات",items:e,onSelect:function(t){t&&t._c&&ct(t.title,t._c)},onBack:function(){try{Lampa.Controller.toggle("content")}catch(t){}}})}catch(t){}}var ht=!1;function ut(){if(h)return!0;try{if(window.__ARD_ROWS_ADDED)return h=!0,!0;window.__ARD_ROWS_ADDED=1}catch(t){}if(!window.Lampa)return g("Lampa غير موجود"),!1;if(!Lampa.ContentRows||!Lampa.ContentRows.add)return g("ContentRows غير موجود فهاد النسخة"),!1;var t,e,a=0;for(t=0;t<l.length;t++)if((e=l[t]).main)try{at(e),a++}catch(t){g("FAIL register "+e.title+" · "+(t&&t.message))}h=!0;try{st()}catch(t){}try{!function(){if(!ht)try{if(window.__ARD_RADIO_MENU)return void(ht=!0);window.Lampa&&Lampa.Menu&&"function"==typeof Lampa.Menu.addButton&&(Lampa.Menu.addButton("الإذاعات",'<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 110 14 7 7 0 010-14zm0 3.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"/></svg>',function(){mt()}),window.__ARD_RADIO_MENU=1,ht=!0,g("radio menu added"))}catch(t){g("radio menu fail "+(t&&t.message))}}()}catch(t){}return g("تم تسجيل "+a+" صفوف من "+l.length),function(){if(gt)return;gt=!0;var t,e,a=0;for(t=0;t<l.length;t++)(e=l[t]).main&&(St(e)||function(t,e){setTimeout(function(){try{Y(t,1,function(){},function(){})}catch(t){}},e)}(e,40*a++))}(),setTimeout(et,3600),setTimeout(et,6e3),!0}var gt=!1;var ft=!1;function vt(){return!!ft||(window.Lampa&&Lampa.Api&&Lampa.Api.sources?(Lampa.Api.sources[e]={full:function(t,a,i){var d=t&&t.card||{},r=d.ard;if(r){var n={id:d.id,title:d.title||r.name||"",original_title:d.title||r.name||"",source:e,method:"series"===r.type?"tv":"movie",poster:d.poster||"",img:d.img||d.poster||"",background_image:d.background_image||d.poster||"",overview:d.overview||"",release_date:d.release_date||"",vote_average:d.vote_average||0,production_countries:[],production_companies:[],spoken_languages:[],genres:[],keywords:{keywords:[]},credits:{cast:[],crew:[]},videos:{results:[]},images:{backdrops:[],posters:[]},budget:0,revenue:0,vote_count:0,runtime:0,tagline:"",original_language:"",popularity:0,adult:!1,ard:r};"series"===r.type&&(n.name=d.name||d.title||r.name||""),a({movie:n})}else i&&i()},list:function(t,e){var a=String(t&&t.url||""),n=0===a.indexOf("ard:")?a.slice(4):"",s=parseInt(t&&t.page||1,10)||1,o=function(t){for(var e=0;e<l.length;e++)if((l[e].cat||l[e].name)===t)return l[e];return null}(n);if(o){var p=d[n];(!p||s<=1)&&(p={},d[n]=p),"channel"!==o.type?H(o,s,function(t){var a=c(t),i=a.length>0;i||h(),e({results:a,page:s,total_pages:i?m(t):s})},u):H(o,1,function(t){var a=t||[],d=(s-1)*i,r=a.slice(d,d+i),n=a.length>d+i;n||h(),e({results:c(r),page:s,total_pages:n?m(a):s})},u)}else e({results:[],page:s,total_pages:s});function c(t){var e,a,i=[];for(e=0;e<(t||[]).length;e++)(a=t[e])&&a.id&&!p[a.id]&&(p[a.id]=1,i.push(a));return i}function m(t){var e=z(o),a=r[e]||0;return a>0?Math.max(1,Math.ceil(a/i)):(t||[]).length>=10?40:1}function h(){try{t&&(t.page=999999)}catch(t){}}function u(){h(),e({results:[],page:s,total_pages:s})}},category:function(t,e){e({results:[]})},search:function(t,e){var a=String(t&&(t.query||t.q||t.search)||"").replace(/^\s+|\s+$/g,"");if(a){var i,d,r,n,p=[],c={},m=a.toLowerCase();try{for(i=0;i<l.length;i++)if(l[i].main)for(r=Bt(l[i])||[],d=0;d<r.length;d++)(n=r[d])&&n.id&&(String(n.title||"").toLowerCase().indexOf(m)<0||c[n.id]||(c[n.id]=1,p.push(n)))}catch(t){}D(o+"/search/multi?api_key="+s+"&language=ar&include_adult=false&query="+encodeURIComponent(a),function(t){var a,i,d,r=t&&t.results||[];for(a=0;a<r.length&&p.length<40;a++)"person"!==r[a].media_type&&(d="tv"===r[a].media_type?"series":"movie",(i=k(r[a],d))&&!c[i.id]&&(c[i.id]=1,p.push(i)));e({results:p,page:1,total_pages:1})},function(){e({results:p,page:1,total_pages:1})},9e3)}else e({results:[],page:1,total_pages:1})},seasons:function(t,e){e({})},genres:function(t,e){e([])},menu:function(t,e){e([])},main:function(t,e){e({results:[]})},company:function(t,e){e({results:[]})},person:function(t,e){e({results:[]})},favorite:function(t,e){e({results:[]})},clear:function(){}},ft=!0,g("تم تسجيل المصدر"),function(){if(bt||!window.Lampa||!Lampa.Listener||!Lampa.Listener.follow)return;bt=!0,Lampa.Listener.follow("full",function(t){try{!function(t){if(!t||"complite"!==t.type||!t.data||!t.data.movie)return;var e=t.data.movie,a=e.ard||t.object&&t.object.card&&t.object.card.ard;if(!a||"archive"!==a.type||!a.id)return;var i=t.body&&t.body.length?t.body:t.link&&t.link.html?$(t.link.html):null;if(!i)return;var d=i.find(".buttons--container");if(!d.length)return;d.find(".view--archive").remove();var r=$('<div class="full-start__button selector view--archive"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغل</span></div>');r.on("hover:enter",function(){var t,i;t=a,i=e.title||e.name,Lampa.Noty.show("جارٍ جلب الفيلم من الأرشيف…"),D("https://archive.org/metadata/"+encodeURIComponent(t.id),function(e){var a,d,r,n=e&&e.files||[],s=null;for(a=0;a<n.length;a++)(d=n[a])&&d.name&&/\.mp4$/i.test(d.name)&&((r=parseInt(d.size,10)||0)&&r<2e7||r&&r>22e8||(!s||r&&(!s.sz||r<s.sz))&&(s={name:d.name,sz:r}));if(!s)return Lampa.Noty.show("ما لقيتش ملف فيديو فهاد العنصر"),void g("archive: لا mp4 · "+t.id);var o="https://archive.org/download/"+encodeURIComponent(t.id)+"/"+encodeURIComponent(s.name);g("archive OK · "+t.id+" · "+s.sz),function(t,e){var a=t[e]||t[0];if(a){try{t.length>1&&Lampa.Player.playlist&&Lampa.Player.playlist(t),Lampa.Player.play(a)}catch(t){try{Lampa.Player.play(a.url)}catch(t){}}var i,d;i=0,d=setInterval(function(){i++;try{for(var t=document.querySelectorAll("video"),e=0;e<t.length;e++){var a=t[e];if(a.getAttribute&&null!==a.getAttribute("crossorigin")){var r=a.currentSrc||a.src;if(a.removeAttribute("crossorigin"),r){a.src=r;try{a.load()}catch(t){}try{a.play()}catch(t){}}}}}catch(t){}i>25&&clearInterval(d)},400)}}([{title:i||t.name||"",url:o}],0)},function(){Lampa.Noty.show("تعذر الاتصال بأرشيف الإنترنت"),g("archive FAIL · "+t.id)})}),d.append(r);var n=t.link&&t.link.items&&t.link.items[0];if(n&&n.emit)try{n.emit("groupButtons")}catch(t){}}(t)}catch(t){}})}(),!0):(g("Api.sources غير موجود"),!1))}var bt=!1;function _t(){var t=f();try{Lampa.Modal.open({title:"تشخيص الإضافة",size:"medium",html:$('<div style="white-space:pre-wrap;direction:ltr;text-align:left;font-size:0.9em;line-height:1.5"></div>').text(t||"لا شيء"),onBack:function(){Lampa.Modal.close(),Lampa.Controller.toggle("settings_component")}})}catch(e){Lampa.Noty.show(t.slice(0,200))}}function Dt(e){Lampa.SettingsApi.addParam({component:t,param:{name:t+"_"+e.name,type:e.type,values:e.values||"",placeholder:e.placeholder||"",default:void 0===e.default?"":e.default},field:{name:e.title,description:e.description||""},onChange:e.onChange||function(){},onRender:e.onRender||function(){}})}function yt(){Lampa.SettingsApi.addComponent({component:t,name:"أفلام عربية يومية",icon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v10h16V7H4zm2 2h4.5v4.5H6V9zm6 0h6v2h-6V9zm0 3h6v1.5h-6V12z"/></svg>'}),Dt({name:"info",type:"static",title:"المصدر",description:"سيرفر عمومي للأفلام و المسلسلات العربية كيتحدث بوحدو كل نهار. ما كيحتاجش حساب و لا مفتاح."}),Dt({name:"status",type:"static",title:"الحالة",description:"",onRender:function(t){try{var e=t.find(".settings-param__descr");e.length&&e.text(u+" — "+(f()||"بلا معلومات").slice(-300))}catch(t){}}}),Dt({name:"allsources",type:"static",title:"كل المصادر",description:"كيفتح لائحة فيها كل الكتالوغات و القنوات و الإذاعات",onRender:function(t){t.on("hover:enter",function(){!function(){var t,a,i=[];for(t=0;t<l.length;t++)(a=l[t]).main||i.push({title:a.title,_cat:a.cat||a.name});i.length?Lampa.Select.show({title:"مصادر أخرى ("+i.length+")",items:i,onSelect:function(t){if(t&&t._cat)try{Lampa.Activity.push({url:"ard:"+t._cat,title:t.title,component:"category_full",source:e,page:1})}catch(t){Lampa.Noty.show("تعذر فتح المصدر")}},onBack:function(){try{Lampa.Controller.toggle("content")}catch(t){}}}):Lampa.Noty.show("ما كاين حتى مصدر زايد")}()})}}),Dt({name:"diag",type:"static",title:"تشخيص",description:"كيشوف واش كل شي خدام و كيبين النتيجة",onRender:function(t){t.on("hover:enter",function(){m=[],g("Lampa: "+(window.Lampa?"OK":"NONE")),g("ContentRows: "+(window.Lampa&&Lampa.ContentRows?String(typeof Lampa.ContentRows.add):"NONE")),g("Api.sources: "+(window.Lampa&&Lampa.Api&&Lampa.Api.sources?"OK":"NONE")),g("rows registered: "+(h?"yes":"no")),g("UA: "+String(navigator.userAgent).slice(0,70)),D(a[0]+"/catalog/movie/arabic_latest_movies.json",function(t){g("worker: OK · "+(t&&t.metas||[]).length+" items"),D(a[1]+"/catalog/movie/arabic_latest_movies.json",function(t){g("github: OK · "+(t&&t.metas||[]).length+" items"),_t()},function(t){g("github: FAIL "+t),_t()})},function(t){g("worker: FAIL "+t),D(a[1]+"/catalog/movie/arabic_latest_movies.json",function(t){g("github: OK · "+(t&&t.metas||[]).length+" items"),_t()},function(t){g("github: FAIL "+t),_t()})})})}}),Dt({name:"errlog",type:"static",title:"سجل الأخطاء",description:"آخر الأخطاء من كل أجزاء الإضافة فبلاصة واحدة. اضغط عليه باش تمسحو.",onRender:function(t){try{var e=t.find(".settings-param__descr");e.length&&e.text(function(){try{var t=Lampa.Storage.get("ar_log",""),e="string"==typeof t&&t?JSON.parse(t):t||[];if(!e||!e.length)return"ما كاين حتى خطأ";var a,i,d=[];for(a=Math.max(0,e.length-3);a<e.length;a++)i=e[a]||{},d.push(new Date(i.t).toLocaleTimeString()+" "+(i.k||"")+": "+(i.m||""));return d.join(" | ")}catch(t){return"خطأ ف السجل"}}()),t.on("hover:enter",function(){try{Lampa.Storage.set("ar_log","[]")}catch(t){}Lampa.Noty.show("تمسح السجل")})}catch(t){}}}),Dt({name:"backup",type:"static",title:"نسخة احتياطية",description:"كيحفظ لائحة الإضافات و الإعدادات. اضغط عليه باش ترجع للنسخة.",onRender:function(t){try{var e=t.find(".settings-param__descr");e.length&&e.text(function(){try{var t=Lampa.Storage.get("ar_backup",""),e="string"==typeof t?JSON.parse(t):t;if(!e)return"ما كايناش نسخة احتياطية";var a,i,d=e.plugins||[],r=[];for(a=0;a<d.length&&a<12;a++){i=String(d[a]&&d[a].url||d[a]||"");try{i=i.split("/")[2]||i}catch(t){}r.push(i)}return"نسخة "+new Date(e.t).toLocaleDateString()+" · إضافات "+d.length+": "+r.join(" , ")}catch(t){return"خطأ ف النسخة"}}()),t.on("hover:enter",function(){var t=function(){try{var t,e=Lampa.Storage.get("ar_backup",""),a="string"==typeof e?JSON.parse(e):e;if(!a)return!1;for(t in a.plugins&&Lampa.Storage.set("plugins",a.plugins),a.items)if(Object.prototype.hasOwnProperty.call(a.items,t))try{Lampa.Storage.set(t,a.items[t])}catch(t){}return!0}catch(t){return!1}}();Lampa.Noty.show(t?"رجعت النسخة. عاود حل لامبا.":"ما كايناش نسخة")})}catch(t){}}}),Dt({name:"backup_now",type:"static",title:"خذ نسخة دابا",description:"كيسجل لائحة الإضافات و الإعدادات الحالية",onRender:function(t){t.on("hover:enter",function(){var t=wt();Lampa.Noty.show(t?"تاخدات النسخة":"ما قدرتش")})}}),Dt({name:"refresh",type:"static",title:"تحديث دابا",description:"كيمسح الكاش و كيجيب أحدث الأفلام من جديد",onRender:function(t){t.on("hover:enter",function(){!function(){for(var t=0;t<l.length;t++)v("cache_"+(l[t].cat||l[t].name),"");c={},u="تم مسح الكاش"}(),Lampa.Noty.show("تم المسح. سد لامبا و عاود حلها باش تجيب الجديد.")})}})}function wt(){try{if(!window.Lampa||!Lampa.Storage)return!1;var t,e,a={t:Date.now(),plugins:Lampa.Storage.get("plugins",[]),items:{}},i=["start_page","source","language","interface_size","card_interface","player","plugins_use","animation","effects","screensaver","timecode"];for(t=0;t<i.length;t++)try{null!==(e=Lampa.Storage.get(i[t],null))&&""!==e&&(a.items[i[t]]=e)}catch(t){}return Lampa.Storage.set("ar_backup",JSON.stringify(a)),!0}catch(t){return!1}}function kt(t){var e=String(t||"").toLowerCase();return e=e.replace(/^https?:\/\//,"").replace(/\?.*$/,"").replace(/\/$/,"")}function At(t){var e=kt(t);return 0===e.indexOf("shachmaoui.github.io")||e.indexOf("cub.best")>=0||0===e.indexOf("yumata.github.io")||0===e.indexOf("localhost")}function xt(t,e,a){try{var i=Lampa.Storage.get("ar_log",""),d="string"==typeof i&&i?JSON.parse(i):i||[];for(d&&"number"==typeof d.length||(d=[]),d.push({t:Date.now(),k:t,m:String(e||"").slice(0,200),x:String(a||"").slice(0,120)});d.length>40;)d.shift();Lampa.Storage.set("ar_log",JSON.stringify(d))}catch(t){}}var Lt=!1;function Bt(t){if("history"===t.kind){var a=[];try{!function(t,a,i){var d=[];try{d=Lampa.Storage.get("history",[])||[]}catch(t){d=[]}var r,n,s,o,l=[];for(r=0;r<d.length&&l.length<40;r++)(s=(n=d[r]||{}).title||n.name||"")&&(o=n.poster||n.img||"",l.push({id:"hist"+r,title:s,poster:y(o,220),img:y(o,220),background_image:y(o,600),overview:n.overview||"",release_date:n.release_date||"",vote_average:n.vote_average||0,source:e,method:"tv"===n.method?"tv":"movie",ard:{type:"foreign",id:"hist"+r,name:s,sub:"tv"===n.method?"series":"movie"}}));l.length?a(l):i&&i("empty history")}(0,function(t){a=t},function(){})}catch(t){a=[]}return a}var i=null;try{i=b(z(t))}catch(t){i=null}return i&&i.length?i:function(t){var a,i,d,r=p[t.name]||[],n=[];for(a=0;a<r.length;a++)(i=r[a])&&i.id&&(d=0===String(i.id).indexOf("ia:"),n.push({id:i.id,title:i.t,poster:y(i.p,220),img:y(i.p,220),background_image:y(i.p,600),overview:"",release_date:"",vote_average:0,source:e,method:"series"===t.type?"tv":"movie",ard:{type:d?"archive":"foreign",id:i.a,name:i.t,sub:"series"===t.type?"series":"movie"}}));return n}(t)}function St(t){try{var a,i,d,r,n,s,o=window.__AR_SNAPSHOT;if(!o||!o.rows)return null;for(a=0;a<o.rows.length;a++)if((d=o.rows[a])&&d.title===t.title&&d.cards&&d.cards.length){for(r=d.cards,n=[],i=0;i<r.length;i++)(s=r[i])&&s.id&&n.push({id:s.id,title:"radio"===t.kind?R(s.title):C(s.title||""),poster:s.poster||"",img:s.poster||"",background_image:s.bg||s.poster||"",overview:"",release_date:s.rd||"",vote_average:s.va||0,source:s.src||e,method:s.m||"movie",ard:s.ard,ako:s.ako,mayt:s.mayt});return n.length?n:null}}catch(t){}return null}function jt(){var t,e,a=[],i=[];for(t=0;t<l.length;t++)l[t].main&&a.push(l[t]);for(t=0;t<a.length;t++)try{e=St(a[t]),i.push(U(a[t],e||Bt(a[t])))}catch(t){}return function(t){var e,a,i,d,r,n,s,o={},l=[];for(e=0;e<t.length;e++)if((i=t[e])&&i.results){if(s=String(i.title||"")){if(o[s])continue;o[s]=1}d=i.results,r=[];var p={};for(a=0;a<d.length;a++)(n=String(d[a]&&d[a].id||""))?p[n]||(p[n]=1,r.push(d[a])):r.push(d[a]);i.results=r,l.push(i)}else l.push(i);return l}(i)}function Mt(t){var e=String(t&&t.url||""),a=String(t&&t.row_name||"");return 0===e.indexOf("ard:")||(!!/^(discover\/|trending\/|movie\/|tv\/|person\/|company\/|collection\/)/.test(e)||!!/^tmdb_/.test(a))}var Tt=!1;function Nt(){var t=window.Lampa&&Lampa.Api?Lampa.Api:null;if(t&&"function"==typeof t.partNext&&!Tt){var e=t.partNext;t.partNext=function(a,i,d,r){try{if(a&&a.length){var n,s,o,l=[];for(n=0;n<a.length;n++)(s=a[n])&&((o=s.row_name)&&/^(tmdb_|cub_)/.test(o)||(o||"function"!=typeof s)&&l.push(s));if(l.length)for(a.length=0,n=0;n<l.length;n++)a.push(l[n])}}catch(t){}return e.call(t,a,100,d,r)},Tt=!0}}var Ft=!1;function Ct(){var t=window.Lampa&&Lampa.Api?Lampa.Api:null;if(!t||"function"!=typeof t.main)return!1;if(Ft)return!0;var e=t.main;return t.main=function(a,i,d){var r=!1;try{return e.call(t,a,function(t){if(!r){r=!0;var e,a,d=[],n=[];try{var s=t&&"number"==typeof t.length?t:t&&t.results||[];for(e=0;e<s.length;e++)(a=s[e])&&a.results&&a.results.length&&(Mt(a)||d.push(a))}catch(t){}if((n=jt().concat(d))&&n.length){try{n.results=n.slice(0)}catch(t){}i&&i(n)}else i&&i(t)}},d)}catch(t){d&&d()}},Ft=!0,!0}var Rt=!1;function Ot(){if(Lt)return!0;if(!window.Lampa||!Lampa.Storage)return!1;!function(){try{if(window.__AR_ERRLOG)return;window.__AR_ERRLOG=!0,window.addEventListener("error",function(t){try{xt("error",t&&t.message,(t&&t.filename?String(t.filename).split("/").pop():"")+":"+(t&&t.lineno))}catch(t){}}),window.addEventListener("unhandledrejection",function(t){try{xt("promise",t&&t.reason&&(t.reason.message||t.reason)||"")}catch(t){}})}catch(t){}}();try{Lampa.Storage.get("ar_backup","")||wt()}catch(t){}try{D(BASE+"ar_remove.json",function(t){var e,a,i,d,r,n,s=t&&t.urls||[],o=[];if(s.length){try{i=Lampa.Storage.get("plugins",[])||[]}catch(t){i=[]}if(i.length){for(n=[],e=0;e<i.length;e++){r=kt(d=String(i[e]&&i[e].url||i[e]||""));var l=!1;if(!At(d))for(a=0;a<s.length;a++)if(r===kt(s[a])){l=!0;break}l?o.push(d):n.push(i[e])}if(o.length){wt();try{Lampa.Storage.set("plugins",n)}catch(t){}try{Lampa.Storage.set("ar_removed",JSON.stringify({t:Date.now(),urls:o}))}catch(t){}g("removed "+o.length+" plugin(s)")}}}},function(){},6e3)}catch(t){}return vt(),Nt(),Ct(),!!ut()&&(function(){if(!Rt){Rt=!0;try{var t=parseInt(Lampa.Storage.get("ar_refresh_at",0),10)||0;if(t&&Date.now()-t<864e5)return;Lampa.Storage.set("ar_refresh_at",Date.now())}catch(t){}var e,a=[],i=0;for(e=0;e<l.length;e++)l[e].main&&a.push(l[e]);setTimeout(function t(){if(!(i>=a.length)){var e=a[i++];try{H(e,1,function(){setTimeout(t,300)},function(){setTimeout(t,300)})}catch(e){setTimeout(t,300)}}},2500)}}(),Lt=!0,!0)}if(!Ot())var qt=0,It=setInterval(function(){qt++,(Ot()||qt>300)&&clearInterval(It)},200);var Et=0,zt=setInterval(function(){if(Et++,Ft&&Tt||Et>100)clearInterval(zt);else try{Nt(),Ct()}catch(t){}},200);window.appready?yt():Lampa.Listener.follow("app",function(t){t&&"ready"===t.type&&yt()})}();

/*=p:yt=*/
/*!
 * Lampa: يوتيوب مغربي — أفلام مغربية، مسرحيات، سكيتشات (ES5)
 * صفوف عادية فLampa (ContentRows + مصدر mayt). ما كيمسّش Api.main وما كيستناش.
 * الكتالوغ كيتقرا من GitHub Pages ويتحدث كل يوم بوحدو.
 * كيخدم بلا headers (YouTube player المدمج ف Lampa).
 */
(function () {
    'use strict';
    if (window.__MAYT_PLUGIN) return;
    window.__MAYT_PLUGIN = true;

    var ID = 'ma_yt';
    var SRC = 'mayt';
    var NAME = 'يوتيوب مغربي';
    var BASE = 'https://shachmaoui.github.io/clients-data/lampa/';
    var CAT_URL = 'https://raw.githubusercontent.com/shachmaoui/clients-data/main/lampa/ma_yt_catalog.json';
    var CAT_URL2 = 'https://cdn.jsdelivr.net/gh/shachmaoui/clients-data@main/lampa/ma_yt_catalog.json';
    var CACHE_KEY = ID + '_catalog_v1';
    var CACHE_TTL = 6 * 3600 * 1000;
    var ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 4.8 12 4.8 12 4.8s-7 0-8.9.6A3 3 0 0 0 1 7.5 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.5 31 31 0 0 0-.5-4.5zM9.8 15.3V8.7L15.5 12z"/></svg>';

    var CATS = [
        { k: 'ma', t: 'يوتيوب مغربي', test: function (it) { return it._kind === 'films' || it._kind === 'plays' || it._kind === 'sketches'; } },
        { k: 'ramadan', t: 'مسلسلات رمضان مغربية', test: function (it) { return it._kind === 'ramadan'; } },
        { k: 'oldtheatre', t: 'مسرحيات و سكيتشات قديمة نادرة', test: function (it) { return it._kind === 'oldtheatre'; } }
    ];
    var TITLES = {}, KINDS = [], i0;
    for (i0 = 0; i0 < CATS.length; i0++) { TITLES[CATS[i0].k] = CATS[i0].t; KINDS.push(CATS[i0].k); }

    function allItems() {
        var out = [], k, arr, i, it;
        for (k in catalog) {
            if (!Object.prototype.hasOwnProperty.call(catalog, k)) continue;
            arr = catalog[k];
            if (!arr || typeof arr.length !== 'number') continue;
            for (i = 0; i < arr.length; i++) {
                it = arr[i];
                if (!it || !it.id) continue;
                it._kind = k;
                out.push(it);
            }
        }
        return out;
    }
    function catOf(k) {
        for (var i = 0; i < CATS.length; i++) if (CATS[i].k === k) return CATS[i];
        return null;
    }
    function pref(k, d) {
        try {
            var v = Lampa.Storage.get(ID + '_' + k, d);
            return (v === undefined || v === null) ? d : v;
        } catch (e) { return d; }
    }
    function isOn(k) {
        var v = pref(k, true);
        return !(v === false || v === 'false' || v === 0 || v === '0');
    }
    function minViews() { return parseInt(pref('min_views', '0'), 10) || 0; }
    function hdOnly() { var v = pref('hd_only', false); return v === true || v === 'true' || v === 1 || v === '1'; }
    function kindOrder() {
        var raw = String(pref('order', 'ma,ramadan,oldtheatre'));
        var parts = raw.split(','), out = [], i, k, full = [];
        for (i = 0; i < parts.length; i++) {
            k = String(parts[i]).replace(/^\s+|\s+$/g, '');
            if (TITLES[k] && out.indexOf(k) < 0) out.push(k);
        }
        for (i = 0; i < KINDS.length; i++) if (out.indexOf(KINDS[i]) < 0) out.push(KINDS[i]);
        for (i = 0; i < out.length; i++) if (isOn('show_' + out[i])) full.push(out[i]);
        return full;
    }
    function filtered(kind) {
        var cat = catOf(kind), src = allItems(), out = [], i, it, mv = minViews(), hd = hdOnly();
        if (!cat) return out;
        for (i = 0; i < src.length; i++) {
            it = src[i];
            if (!it) continue;
            if ((it.v || 0) < mv) continue;
            if (hd && !it.hd) continue;
            try { if (!cat.test(it)) continue; } catch (e) { continue; }
            out.push(it);
        }
        return out;
    }

    var BAKED = {"updated":"2026-12-26","source":"YouTube","films":[{"id":"WZfTUIJzEZg","t":"Said Naciri: NAYDA [Film Complet] فيلم سعيد الناصري : نايضة","c":"Said Naciri l سعيد الناصري","v":28608405,"s":6403,"d":2024,"hd":0},{"id":"I0ssPzP2rj4","t":"khnifist R'mad de sana akroud خنفيسة الرماد لسناء عكرود","c":"sana akroud سناء عكرود","v":19273389,"s":7820,"d":2020,"hd":1},{"id":"rdmuUm8wp_g","t":"Moroccan film Aisha Doibh HD فيلم مغربي عويشة الدويبة","c":"DiMA DRAMA MCN","v":18539527,"s":5644,"d":2017,"hd":0},{"id":"HlIHYc0Oy5A","t":"الفيلم التلفزي - العام زين","c":"2MTV","v":16893101,"s":5882,"d":2024,"hd":1},{"id":"gaJWLt7622w","t":"فيلم تلفزي راجل المرأة - HD بطولة أسامة البسطاوي وكريمة غيث","c":"2MTV","v":16381304,"s":5707,"d":2020,"hd":1},{"id":"cEnPfILH0Ek","t":"film L'orange amère HD فيلم الدراما المغربي (البرتقالة المرة)","c":"DiMA DRAMA MCN","v":14041355,"s":5301,"d":2018,"hd":0}],"plays":[{"id":"cZA-LM9gu90","t":"مسرحية مدرسة طيور جهنم.. كاملة","c":"Télé Maroc","v":5285098,"s":6683,"d":2019,"hd":0},{"id":"xLdkgxZ5P5A","t":"Comedyshow Quartier Cuba - درب كارتي كوبا مسرحية كاملة","c":"Télé Maroc","v":4391963,"s":5824,"d":2018,"hd":0},{"id":"u-TucEksGc8","t":"قهوة الترسي المسرحية كاملة - Comedyshow Cafe tirssi","c":"Télé Maroc","v":4587635,"s":6956,"d":2019,"hd":0},{"id":"oXkl5-QHHYM","t":"مسرحية: ها كيفاش كيتعالجو المرضى في سبيطار سانك إيطوال","c":"Télé Maroc","v":3073919,"s":5957,"d":2019,"hd":0},{"id":"gTxMWseo0RA","t":"مسرحية المزرعة السعيدة كاملة","c":"L3alwa family - لعلوة فاميلي","v":4831578,"s":8997,"d":2019,"hd":1},{"id":"7C1fW2IHxS4","t":"الكوميدي شو | مسرحية السيلون كاملة (منعت من البث)","c":"RA Production","v":4838754,"s":5302,"d":2018,"hd":0}],"sketches":[{"id":"49SkI8HdNUw","t":"سكيتش \"رجاء لطفين\": \"قتلت سبعة رجال\" في Big UP","c":"MEDI1 TV","v":29003896,"s":603,"d":2014,"hd":0},{"id":"3G9oH0jxmKA","t":"مهرجان مراكش للضحك: سكيتش باسو","c":"2MTV","v":26024204,"s":604,"d":2016,"hd":0},{"id":"k8Spa_dYlx4","t":"مشاكل الأزواج في قالب طريف للثنائي \"الكرام\" - مهرجان مراكش للضحك","c":"2MTV","v":15545702,"s":592,"d":2018,"hd":0},{"id":"jhG2y1Q2xns","t":"\"أحبك\" بالطريقة المغربية والجزائرية والتونسية - لطفي العبدلي","c":"MEDI1 TV","v":14813628,"s":198,"d":2014,"hd":0},{"id":"BGYQnXPDZo0","t":"الخياطي الحلقة 3: سحور مع عبد الفتاح جوادي","c":"CHACHA+","v":14312058,"s":710,"d":2015,"hd":1},{"id":"vMqdgCdci-8","t":"#BB | الموسم 3 الحلقة 1 - صلاح وفاتي","c":"Taliss | طاليس","v":12971407,"s":696,"d":2021,"hd":1}],"ramadan":[{"id":"grad8pcJLtM","t":"برامج رمضان - الدم المشروك - الحلقة 1","c":"2MTV","v":8292502,"s":1796,"d":0,"hd":0},{"id":"6DCifc_DwO4","t":"برامج رمضان : حكايات شامة - الحلقة 1","c":"2MTV","v":2214486,"s":1788,"d":0,"hd":0},{"id":"Eu4f4DQyFUc","t":"برامج رمضان : 2 وجوه - الحلقة 01","c":"2MTV","v":6540912,"s":1825,"d":0,"hd":0},{"id":"cHeoyn6J8D4","t":"برامج رمضان - الشرقي والغربي - الحلقة 1","c":"2MTV","v":3002160,"s":1802,"d":0,"hd":0},{"id":"XOSf_-zWQ9Q","t":"برامج رمضان : جيب داركم - الحلقة 01","c":"2MTV","v":3050014,"s":1698,"d":0,"hd":0},{"id":"ftSO3U6TFXc","t":"برامج رمضان : بنات لحديد - الحلقة 01","c":"2MTV","v":2793987,"s":2634,"d":0,"hd":0}],"oldtheatre":[{"id":"yLl4TY2wpto","t":"#محمد_الجم#مسرحية البيضة فالطاس","c":"مزج و تلاقح","v":164604,"s":6361,"d":0,"hd":0},{"id":"8Yco6kKp05s","t":"Hada Anta مسرحية   هذا أنت   محمد الجم","c":"Ramdom man","v":1152429,"s":12125,"d":0,"hd":0},{"id":"PIRSVfGVBUY","t":"المسرحية المغربية الرائعة  حب وتبن كاملة  مسرح الحي","c":"SOMOS MARROQUIES حنا المغاربة ","v":33260,"s":7749,"d":0,"hd":0},{"id":"zs_vLk77lu0","t":"مسرحية برق ما تقشع","c":"Ramdom man","v":153637,"s":10879,"d":0,"hd":0},{"id":"rMWX68FkUoo","t":"المسرحية المغربية العقل والسبورة كاملة","c":"abdelali el karkouri","v":84091,"s":12071,"d":0,"hd":0},{"id":"gVEs03ots04","t":"حسي مسي - مسرحية مغربية","c":"Youness El ouardi","v":336144,"s":12702,"d":0,"hd":0}]};

    var DIAG = [];
    function diag(m) {
        DIAG.push(String(m));
        if (DIAG.length > 30) DIAG.shift();
        try { if (window.console && console.log) console.log('ma_yt: ' + m); } catch (e) { }
    }
    function diagText() { return DIAG.join(' | '); }

    function valid(d) {
        return !!(d && d.films && d.plays && d.sketches && d.films.length && d.plays.length && d.sketches.length);
    }

    function storeGet(k) {
        try {
            var v = Lampa.Storage.get(k, '');
            if (typeof v === 'string' && v) { try { return JSON.parse(v); } catch (e) { return null; } }
            return v || null;
        } catch (e) { return null; }
    }
    function storeSet(k, v) {
        try { Lampa.Storage.set(k, JSON.stringify(v)); } catch (e) { }
    }

    var catalog = BAKED;
    function startCatalog() {
        var cached = storeGet(CACHE_KEY);
        if (cached && valid(cached)) {
            catalog = cached;
            if (cached.t && (Date.now() - cached.t) < CACHE_TTL) return;
        }
        var urls = [CAT_URL, CAT_URL2, BASE + 'ma_yt_catalog.json'];
        var idx = 0;
        function attempt() {
            if (idx >= urls.length) return;
            var u = urls[idx++];
            var x = null;
            var step = false;
            function next(ok) {
                if (step) return;
                step = true;
                if (!ok) attempt();
            }
            try { x = new XMLHttpRequest(); } catch (e) { next(false); return; }
            try { x.open('GET', u + (u.indexOf('?') >= 0 ? '&' : '?') + 'v=' + Math.floor(Date.now() / 3600000), true); } catch (e2) { next(false); return; }
            try { x.timeout = 6000; } catch (e3) { }
            x.onload = function () {
                if (x.status >= 200 && x.status < 300) {
                    try {
                        var d = JSON.parse(x.responseText);
                        if (valid(d)) { d.t = Date.now(); catalog = d; storeSet(CACHE_KEY, d); diag('catalog ok ' + (d.updated || '') + ' ' + idx); try { registerRows(); } catch (e0) { } next(true); return; }
                        diag('catalog bad shape');
                    } catch (e4) { diag('catalog json fail'); }
                } else diag('catalog http ' + x.status);
                next(false);
            };
            x.onerror = function () { diag('catalog net fail'); next(false); };
            x.ontimeout = function () { diag('catalog timeout'); next(false); };
            try { x.send(); } catch (e5) { next(false); return; }
        }
        attempt();
    }

    function fmtNum(n) {
        n = parseInt(n, 10) || 0;
        if (n >= 1000000) return (Math.round(n / 100000) / 10) + 'M';
        if (n >= 1000) return (Math.round(n / 100) / 10) + 'K';
        return String(n);
    }
    function fmtDur(s) {
        s = parseInt(s, 10) || 0;
        var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
        if (h) return h + ':' + (m < 10 ? '0' : '') + m;
        return m + ' د';
    }

    /* one image domain: YouTube thumbnails go through the same jpg proxy as the rest */
    function ytImg(id, w) {
        return 'https://wsrv.nl/?url=' + encodeURIComponent('https://i.ytimg.com/vi/' + id + '/mqdefault.jpg')
            + '&w=' + (w || 220) + '&output=jpg&q=80';
    }

    function cardOf(it, kind) {
        if (!it || !it.id) return null;
        var id = String(it.id);
        var poster = ytImg(id, 220);
        var bg = it.hd ? ('https://wsrv.nl/?url=' + encodeURIComponent('https://i.ytimg.com/vi/' + id + '/hq720.jpg') + '&w=600&output=jpg&q=80') : poster;
        var meta = [];
        if (it.c) meta.push(it.c);
        if (it.v) meta.push(fmtNum(it.v) + ' مشاهدة');
        if (it.s) meta.push(fmtDur(it.s));
        if (it.hd) meta.push('HD');
        return {
            id: 'yt:' + id,
            title: it.t || 'فيديو',
            poster: poster,
            img: poster,
            background_image: bg,
            overview: meta.join(' · '),
            release_date: it.d ? String(it.d) : '',
            vote_average: 0,
            source: SRC,
            method: 'movie',
            mayt: { id: id, t: it.t || '', c: it.c || '', v: it.v || 0, s: it.s || 0, d: it.d || 0, k: kind || '' }
        };
    }

    function lineFor(kind) {
        var src = filtered(kind);
        var results = [], i, c;
        for (i = 0; i < src.length; i++) {
            c = cardOf(src[i], kind);
            if (c) results.push(c);
        }
        return { title: TITLES[kind], results: results.slice(0, 15), url: 'mayt:' + kind, source: SRC, total_pages: results.length > 15 ? 2 : 1 };
    }

    var rowsDone = false, regKinds = {};
    function registerRows() {
        /* the core owns the three YouTube rows now; registering here would duplicate them */
        rowsDone = true;
        return true;
        if (rowsDone) return true;
        if (!window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return false;
        var ord = kindOrder(), i, kind, idx = 0.4;   /* top of the home, in order */
        for (i = 0; i < ord.length; i++) {
            kind = ord[i];
            if (!filtered(kind).length) continue;
            if (regKinds[kind]) continue;
            regKinds[kind] = true;
            (function (k, n) {
                Lampa.ContentRows.add({
                    name: 'mayt_' + k,
                    title: TITLES[k],
                    index: n,
                    screen: ['main'],
                    call: function () {
                        if (!isOn('show_' + k)) return [];
                        var line = lineFor(k);
                        if (!line || !line.results || !line.results.length) return [];
                        line.row_name = 'mayt_' + k;
                        line.row_title = TITLES[k];
                        return line;
                    }
                });
            })(kind, idx);
            idx = Math.round((idx + 0.05) * 100) / 100;
        }
        var allReg = true, j0;
        for (j0 = 0; j0 < ord.length; j0++) if (!regKinds[ord[j0]]) allReg = false;
        rowsDone = allReg;
        try {
            window.__MAYT_LINE = function (k) {
                try {
                    var l = lineFor(k);
                    return (l && l.results && l.results.length) ? l : null;
                } catch (e) { return null; }
            };
            window.__MAYT_LINES = function () {
                var out = [], i, k, line;
                for (i = 0; i < KINDS.length; i++) {
                    k = KINDS[i];
                    try {
                        line = lineFor(k);
                        if (line && line.results && line.results.length) out.push(line);
                    } catch (e) { }
                }
                return out;
            };
        } catch (e2) { }
        rowsDone = true;
        diag('rows registered ' + idx);
        return true;
    }

    var sourceReady = false;
    function registerSource() {
        if (sourceReady) return true;
        if (!window.Lampa || !Lampa.Api) return false;
        if (!Lampa.Api.sources) Lampa.Api.sources = {};
        if (Lampa.Api.sources[SRC]) { sourceReady = true; installFullHook(); return true; }
        Lampa.Api.sources[SRC] = {
            full: function (params, done, fail) {
                var card = (params && params.card) || {};
                var a = card.mayt || (params && params.mayt) || {};
                if (!a || !a.id) { if (fail) fail(); return; }
                var movie = {
                    id: card.id || ('yt:' + a.id),
                    title: card.title || a.t || '',
                    original_title: card.title || a.t || '',
                    source: SRC,
                    method: 'movie',
                    poster: card.poster || (ytImg(a.id, 220)),
                    img: card.img || card.poster || (ytImg(a.id, 220)),
                    background_image: card.background_image || card.poster || (ytImg(a.id, 220)),
                    overview: card.overview || '',
                    release_date: card.release_date || (a.d ? String(a.d) : ''),
                    vote_average: 0,
                    production_countries: [],
                    production_companies: [],
                    spoken_languages: [],
                    genres: [],
                    keywords: { keywords: [] },
                    credits: { cast: [], crew: [] },
                    videos: { results: [] },
                    images: { backdrops: [], posters: [] },
                    budget: 0,
                    revenue: 0,
                    vote_count: 0,
                    runtime: 0,
                    tagline: '',
                    original_language: '',
                    popularity: 0,
                    adult: false,
                    mayt: a
                };
                done({ movie: movie });
            },
            list: function (params, done) {
                var url = String((params && params.url) || '');
                var kind = url.indexOf('mayt:') === 0 ? url.slice(5) : '';
                var page = parseInt((params && params.page) || 1, 10) || 1;
                if (!TITLES[kind]) { done({ results: [], page: page, total_pages: 1 }); return; }
                if (page > 1) { try { params.page = 999999; } catch (e) { } done({ results: [], page: page, total_pages: page }); return; }
                var line = lineFor(kind);
                done({ results: line.results, page: 1, total_pages: line.results.length > 15 ? 2 : 1 });
            },
            search: function (p, done) {
                var q = String((p && (p.query || p.q || p.search)) || '').replace(/^\s+|\s+$/g, '').toLowerCase();
                var out = [], i, k, arr, it;
                if (q) {
                    for (k = 0; k < KINDS.length; k++) {
                        arr = (catalog && catalog[KINDS[k]]) || [];
                        for (i = 0; i < arr.length; i++) {
                            it = arr[i];
                            if ((String(it.t || '') + ' ' + String(it.c || '')).toLowerCase().indexOf(q) >= 0) {
                                var c = cardOf(it, KINDS[k]);
                                if (c) out.push(c);
                            }
                        }
                    }
                }
                done({ results: out, page: 1, total_pages: 1 });
            },
            category: function (p, done) {
                try {
                    var k = String((p && p.url) || '').replace(/^mayt:/, '');
                    var ln = lineFor(k);
                    if (ln && ln.results && ln.results.length) { done(ln); return; }
                } catch (e5) { }
                done({ results: [] });
            },
            seasons: function (p, done) { done({}); },
            genres: function (p, done) { done([]); },
            menu: function (p, done) { done([]); },
            main: function (p, done) { done({ results: [] }); },
            company: function (p, done) { done({ results: [] }); },
            person: function (p, done) { done({ results: [] }); },
            favorite: function (p, done) { done({ results: [] }); },
            clear: function () { }
        };
        sourceReady = true;
        diag('source registered');
        installFullHook();
        return true;
    }

    var hookReady = false;
    function installFullHook() {
        if (hookReady || !window.Lampa || !Lampa.Listener || !Lampa.Listener.follow) return;
        hookReady = true;
        Lampa.Listener.follow('full', function (e) {
            try { onFull(e); } catch (err) { diag('full err ' + (err && err.message)); }
        });
    }

    function onFull(e) {
        if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
        var movie = e.data.movie;
        var a = movie.mayt || (e.object && e.object.card && e.object.card.mayt);
        if (!a || !a.id) return;
        var body = (e.body && e.body.length) ? e.body : (e.link && e.link.html ? $(e.link.html) : null);
        if (!body) return;
        var container = body.find('.buttons--container');
        if (!container.length) return;
        container.find('.view--mayt').remove();
        var btn = $('<div class="full-start__button selector view--mayt"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغّل</span></div>');
        btn.on('hover:enter', function () { playItem(a); });
        btn.on('click', function () { playItem(a); });
        container.append(btn);
        var st = e.link && e.link.items && e.link.items[0];
        if (st && st.emit) { try { st.emit('groupButtons'); } catch (err) { } }
    }

    function playItem(a) {
        if (!a || !a.id) return;
        var url = 'https://www.youtube.com/watch?v=' + a.id;
        var item = {
            title: a.t || 'فيديو',
            url: url,
            poster: 'https://i.ytimg.com/vi/' + a.id + '/hqdefault.jpg'
        };
        diag('play ' + a.id);
        try { Lampa.Player.play(item); }
        catch (e) {
            try { Lampa.Player.play({ url: url, title: item.title }); }
            catch (e2) { try { Lampa.Player.play(url); } catch (e3) { } }
        }
    }

    function addParam(o) {
        Lampa.SettingsApi.addParam({
            component: ID,
            param: { name: ID + '_' + o.name, type: o.type || 'static', values: o.values || '', placeholder: o.placeholder || '', default: o.default === undefined ? '' : o.default },
            field: { name: o.title, description: o.description || '' },
            onChange: o.onChange || function () { },
            onRender: o.onRender || function () { }
        });
    }

    function init() {
        try {
            Lampa.SettingsApi.addComponent({ component: ID, name: NAME, icon: ICON });
            addParam({ name: 'info', type: 'static', title: 'المصدر', description: 'أفلام و مسرحيات و سكيتشات مغربية من يوتيوب — الصف الأول فالرئيسية. الكتالوغ كيتحدث كل يوم.' });
            addParam({ name: 'show_films', type: 'trigger', title: 'أفلام مغربية', description: 'كيبين صف الأفلام', default: true });
            addParam({ name: 'show_plays', type: 'trigger', title: 'مسرحيات مغربية', description: 'كيبين صف المسرحيات', default: true });
            addParam({ name: 'show_sketches', type: 'trigger', title: 'سكيتشات مغربية', description: 'كيبين صف السكيتشات', default: true });
            addParam({ name: 'hd_only', type: 'trigger', title: 'HD فقط', description: 'غير الفيديوهات اللي عندها HD', default: false });
            addParam({ name: 'min_views', type: 'select', title: 'أقل عدد مشاهدات', description: 'كيفلتر العناصر حسب المشاهدات', values: { '0': 'كل المشاهدات', '500000': '+500 ألف', '1000000': '+مليون', '2000000': '+2 مليون', '5000000': '+5 مليون' }, default: '0' });
            addParam({ name: 'order', type: 'select', title: 'ترتيب الأقسام', description: 'أي صف يجي أول', values: { 'films,plays,sketches': 'أفلام ← مسرحيات ← سكيتشات', 'plays,films,sketches': 'مسرحيات ← أفلام ← سكيتشات', 'sketches,plays,films': 'سكيتشات ← مسرحيات ← أفلام' }, default: 'films,plays,sketches' });
            addParam({
                name: 'status', type: 'static', title: 'الحالة', description: '',
                onRender: function (row) {
                    try {
                        var d = row.find('.settings-param__descr');
                        var n = catalog ? (catalog.films.length + '/' + catalog.plays.length + '/' + catalog.sketches.length) : '0';
                        if (d.length) d.text('الكتالوغ: ' + n + ' · ' + (catalog && catalog.updated ? catalog.updated : '') + ' · ' + diagText().slice(-160));
                    } catch (e) { }
                }
            });
            addParam({
                name: 'refresh', type: 'static', title: 'تحديث دابا', description: 'كيمسح الكاش ويجيب الكتالوغ الجديد',
                onRender: function (row) {
                    row.on('hover:enter', function () {
                        try { Lampa.Storage.set(CACHE_KEY, ''); } catch (e) { }
                        Lampa.Noty.show('تم المسح. سد Lampa وحلها من جديد.');
                    });
                }
            });
        } catch (e) { diag('settings err'); }
    }

    startCatalog();

    function boot() {
        if (!window.Lampa || !Lampa.Api) return false;
        registerSource();
        /* rows are registered by the core now, so the three YouTube rows keep their place on the home */
        return true;
    }
    if (!boot()) {
        var tries = 0;
        var timer = setInterval(function () {
            tries++;
            if (boot() || tries > 300) clearInterval(timer);
        }, 200);
    }
    var rowsTries = 0;
    var rowsTimer = setInterval(function () {
        rowsTries++;
        if (rowsDone || rowsTries > 300) { clearInterval(rowsTimer); return; }
        try { registerRows(); } catch (e) { }
    }, 250);

    if (window.appready) init();
    else if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
    }
})();

/*=p:ako=*/
/*!
 * Lampa: AKO sources — أفلام و مسلسلات عربية عبر إضافة AKO (ES5)
 * Additive only: registers a source (ako), four home rows and a «شغّل» button
 * on the film page. It never touches Api.main, the player or any existing row.
 * Streams are filtered to the providers that play on Tizen 3.0 with no Referer.
 */
(function () {
    'use strict';
    if (window.__AKO_PLUGIN) return;
    window.__AKO_PLUGIN = true;

    var ID = 'ako';
    var SRC = 'ako';
    var NAME = 'مصادر AKO';
    var BASE = 'https://akotv.sweenyxq.me';
    var CACHE = 'ako_cat_';
    var TTL = 6 * 3600 * 1000;
    var PAGE = 20;

    /* providers verified full-length, headerless, Tizen-safe */
    var PROV = ['ShoofVod', 'ShoofLive', 'TXCima', 'TopCinema', 'Esheeeq', 'Esheeg', 'Krmzy', 'DimaToon'];
    /* hosts that serve HLS without a Referer */
    var HLS_HOSTS = ['cloudcdn.casa', 'brqz.online', 'artrk.online', '1vid.online', 'cdnz.quest', 'vdesk.live'];

    var ROWS = [
        { k: 'ako_ar_movies', t: 'أفلام عربية جديدة', type: 'movie', cat: 'shoofvod-movies', idx: 16 },
        { k: 'ako_ar_series', t: 'مسلسلات عربية', type: 'series', cat: 'shoofvod-series', idx: 17 },
        { k: 'ako_tr_movies', t: 'أفلام تركية مترجمة', type: 'movie', cat: 'esheeeq-movies', idx: 18 },
        { k: 'ako_tr_series', t: 'مسلسلات تركية مترجمة', type: 'series', cat: 'esheeeq-series', idx: 19 }
    ];

    var DIAG = [];
    function diag(m) {
        DIAG.push(String(m));
        if (DIAG.length > 40) DIAG.shift();
        try { if (window.console && console.log) console.log('ako: ' + m); } catch (e) { }
    }

    function storeGet(k) {
        try {
            var v = Lampa.Storage.get(k, '');
            if (typeof v === 'string' && v) { try { return JSON.parse(v); } catch (e) { return null; } }
            return v || null;
        } catch (e) { return null; }
    }
    function storeSet(k, v) {
        try { Lampa.Storage.set(k, JSON.stringify(v)); } catch (e) { }
    }

    function getJSON(url, ok, fail, ms) {
        var x = null, done = false;
        function fin(okFlag, data) {
            if (done) return;
            done = true;
            if (okFlag) { if (ok) ok(data); }
            else if (fail) fail('http');
        }
        try { x = new XMLHttpRequest(); } catch (e) { fin(false); return; }
        try { x.open('GET', url, true); } catch (e2) { fin(false); return; }
        try { x.timeout = ms || 8000; } catch (e3) { }
        x.onload = function () {
            if (x.status >= 200 && x.status < 300) {
                try { fin(true, JSON.parse(x.responseText)); } catch (e4) { fin(false); }
            } else fin(false);
        };
        x.onerror = function () { fin(false); };
        x.ontimeout = function () { fin(false); };
        try { x.send(); } catch (e5) { fin(false); }
    }

    /* posters go through the jpg proxy: Tizen 3.0 cannot decode WebP */
    function img(url, w) {
        if (!url) return '';
        if (url.indexOf('wsrv.nl') >= 0) return url;
        return 'https://wsrv.nl/?url=' + encodeURIComponent(url) + '&w=' + (w || 300) + '&output=jpg';
    }

    function cardOf(m, type) {
        if (!m || !m.id) return null;
        return {
            id: m.id,
            title: m.name || '',
            poster: img(m.poster || m.landscapePoster, 300),
            img: img(m.poster || m.landscapePoster, 300),
            background_image: img(m.background || m.poster || m.landscapePoster, 600),
            overview: m.description || '',
            release_date: String(m.releaseInfo || m.year || ''),
            vote_average: m.imdbRating ? parseFloat(m.imdbRating) || 0 : 0,
            source: SRC,
            method: type === 'series' ? 'tv' : 'movie',
            ako: { id: m.id, type: type, name: m.name || '', poster: m.poster || '' }
        };
    }

    var CATS = {};   /* k -> {t:ms, metas:[]} */
    var I = 0;

    function catUrl(row, skip, query) {
        var q = '/' + row.type + '/' + row.cat;
        if (query) q += '/search=' + encodeURIComponent(query);
        else q += '/skip=' + (skip || 0);
        return BASE + '/catalog' + q + '.json';
    }

    function cacheKey(row, query) { return CACHE + row.k + (query ? '_s' : ''); }

    function cardsFor(row, metas) {
        var out = [], i, c;
        for (i = 0; i < (metas || []).length; i++) {
            c = cardOf(metas[i], row.type);
            if (c) out.push(c);
        }
        return out;
    }

    function loadCat(row, ok, fail) {
        var cached = CATS[row.k];
        if (cached && cached.metas && cached.metas.length) { ok(cached.metas); return; }
        var st = storeGet(cacheKey(row));
        if (st && st.metas && st.metas.length) {
            CATS[row.k] = st;
            ok(st.metas);
            if (st.t && (Date.now() - st.t) < TTL) return;
        }
        getJSON(catUrl(row, 0), function (d) {
            var metas = (d && d.metas) || [];
            if (!metas.length) { if (fail && !(st && st.metas)) fail('empty'); return; }
            CATS[row.k] = { t: Date.now(), metas: metas };
            storeSet(cacheKey(row), CATS[row.k]);
            diag(row.k + ' ' + metas.length);
            ok(metas);
        }, function (e) { if (fail && !(st && st.metas)) fail(e); }, 9000);
    }

    function lineFor(row) {
        var metas = (CATS[row.k] && CATS[row.k].metas) || (function () {
            var st = storeGet(cacheKey(row));
            if (st && st.metas) { CATS[row.k] = st; return st.metas; }
            return [];
        })();
        var cards = cardsFor(row, metas);
        if (!cards.length) return null;
        return {
            title: row.t,
            results: cards,
            url: 'ako:' + row.k,
            source: SRC,
            row_name: row.k,
            row_title: row.t,
            total_pages: cards.length >= PAGE ? 2 : 1
        };
    }

    /* ---------- source ---------- */
    function rowByKey(k) {
        for (var i = 0; i < ROWS.length; i++) if (ROWS[i].k === k) return ROWS[i];
        return null;
    }

    var sourceReady = false;
    function registerSource() {
        if (sourceReady) return true;
        if (!window.Lampa || !Lampa.Api) return false;
        if (!Lampa.Api.sources) Lampa.Api.sources = {};
        Lampa.Api.sources[SRC] = {
            full: function (params, done, fail) {
                var card = (params && params.card) || {};
                var a = card.ako;
                if (!a || !a.id) { if (fail) fail(); return; }
                var movie = {
                    id: card.id, title: card.title || a.name || '', original_title: card.title || a.name || '',
                    source: SRC, method: a.type === 'series' ? 'tv' : 'movie',
                    poster: card.poster || '', img: card.img || card.poster || '',
                    background_image: card.background_image || card.poster || '',
                    overview: card.overview || '', release_date: card.release_date || '',
                    vote_average: card.vote_average || 0,
                    production_countries: [], production_companies: [], spoken_languages: [], genres: [],
                    keywords: { keywords: [] }, credits: { cast: [], crew: [] }, videos: { results: [] },
                    images: { backdrops: [], posters: [] }, budget: 0, revenue: 0, vote_count: 0,
                    runtime: 0, tagline: '', original_language: '', popularity: 0, adult: false, ako: a
                };
                if (a.type === 'series') movie.name = card.title || a.name || '';
                done({ movie: movie });
            },
            list: function (params, done) {
                var url = String((params && params.url) || '');
                var k = url.indexOf('ako:') === 0 ? url.slice(4) : '';
                var page = parseInt((params && params.page) || 1, 10) || 1;
                var row = rowByKey(k);
                if (!row) { done({ results: [], page: page, total_pages: page }); return; }
                getJSON(catUrl(row, (page - 1) * PAGE), function (d) {
                    var cards = cardsFor(row, (d && d.metas) || []);
                    if (cards.length < PAGE) { try { params.page = 999999; } catch (e) { } }
                    done({ results: cards, page: page, total_pages: cards.length >= PAGE ? page + 1 : page });
                }, function () {
                    try { params.page = 999999; } catch (e2) { }
                    done({ results: [], page: page, total_pages: page });
                });
            },
            search: function (p, done) {
                var q = String((p && (p.query || p.q || p.search)) || '').replace(/^\s+|\s+$/g, '');
                if (!q) { done({ results: [], page: 1, total_pages: 1 }); return; }
                var left = ROWS.length, out = [];
                for (var i = 0; i < ROWS.length; i++) {
                    (function (row) {
                        getJSON(catUrl(row, 0, q), function (d) {
                            var c = cardsFor(row, (d && d.metas) || []), j;
                            for (j = 0; j < c.length; j++) out.push(c[j]);
                            if (--left === 0) done({ results: out, page: 1, total_pages: 1 });
                        }, function () {
                            if (--left === 0) done({ results: out, page: 1, total_pages: 1 });
                        }, 9000);
                    })(ROWS[i]);
                }
            },
            category: function (p, done) { done({ results: [] }); },
            seasons: function (p, done) { done({}); },
            genres: function (p, done) { done([]); },
            menu: function (p, done) { done([]); },
            main: function (p, done) { done({ results: [] }); },
            company: function (p, done) { done({ results: [] }); },
            person: function (p, done) { done({ results: [] }); },
            favorite: function (p, done) { done({ results: [] }); },
            clear: function () { }
        };
        sourceReady = true;
        diag('source');
        return true;
    }

    /* ---------- rows ---------- */
    var rowsReady = false;
    function registerRows() {
        /* the core owns every row on the home now; registering here too is what put the same
           catalogue on the screen twice. Keep the source and the play path, drop the rows. */
        rowsReady = true;
        return true;
        if (rowsReady) return true;
        if (!window.Lampa || !Lampa.ContentRows || typeof Lampa.ContentRows.add !== 'function') return false;
        for (var i = 0; i < ROWS.length; i++) {
            (function (row) {
                Lampa.ContentRows.add({
                    name: row.k,
                    title: row.t,
                    index: row.idx,
                    screen: ['main'],
                    call: function () { return lineFor(row); }
                });
            })(ROWS[i]);
        }
        rowsReady = true;
        diag('rows');
        return true;
    }

    function allLines() {
        var out = [], i, l;
        for (i = 0; i < ROWS.length; i++) {
            try { l = lineFor(ROWS[i]); if (l && l.results && l.results.length) out.push(l); } catch (e) { }
        }
        return out;
    }

    /* keep the YouTube strip last: our lines go in front of it */
    function chainLines() {
        var prev = window.__MAYT_LINES;
        window.__MAYT_LINES = function () {
            var yt = [];
            try { if (typeof prev === 'function') yt = prev() || []; } catch (e) { yt = []; }
            return allLines().concat(yt);
        };
    }

    /* ---------- streams ---------- */
    function hostOf(u) {
        var m = String(u).match(/^[a-z]+:\/\/([^\/:]+)/i);
        return m ? m[1].toLowerCase() : '';
    }

    function usable(s) {
        var u = String((s && s.url) || '');
        if (!u) return false;
        var name = String(s.name || '');
        var keep = false, i;
        for (i = 0; i < PROV.length; i++) {
            if (name.toLowerCase().indexOf(PROV[i].toLowerCase()) >= 0) { keep = true; break; }
        }
        if (!keep) return false;
        if (/\.mp4(\?|$)/i.test(u)) return true;
        if (/\.m3u8(\?|$)/i.test(u)) {
            var h = hostOf(u);
            for (i = 0; i < HLS_HOSTS.length; i++) {
                if (h === HLS_HOSTS[i] || h.slice(-(HLS_HOSTS[i].length + 1)) === '.' + HLS_HOSTS[i]) return true;
            }
        }
        return false;
    }

    function labelOf(s) {
        var name = String(s.name || '').replace(/\[|\]/g, '').replace(/\s+/g, ' ');
        var t = String(s.title || '');
        var bits = [name];
        var q = t.match(/\b(4K|2160p|1080p|720p|480p|HD)\b/i);
        if (q) bits.push(q[1]);
        if (/مترجم|مترجمة/.test(t)) bits.push('مترجم');
        if (/مدبلج|مدبلجة|دبلجة/.test(t)) bits.push('مدبلج');
        if (/HLS/i.test(t)) bits.push('HLS');
        return bits.join(' · ').slice(0, 90);
    }

    function resolveId(movie, card) {
        var a = (movie && movie.ako) || (card && card.ako) || null;
        if (a && a.id) return { type: a.type === 'series' ? 'series' : 'movie', id: String(a.id) };
        var imdb = String((movie && (movie.imdb_id || movie.imdbid)) || '');
        if (!imdb && /^tt\d+/.test(String((movie && movie.id) || ''))) imdb = String(movie.id);
        if (imdb) return { type: movie.number_of_seasons ? 'series' : 'movie', id: imdb.split(':')[0] };
        var tid = String((movie && movie.id) || '');
        if (/^\d+$/.test(tid)) return { type: movie.number_of_seasons ? 'series' : 'movie', id: 'tmdb:' + tid };
        return null;
    }

    function playStream(item) {
        if (!item || !item.url) return;
        var payload = { title: item.title || '', url: item.url };
        try { Lampa.Player.play(payload); } catch (e) {
            try { Lampa.Player.play(item.url); } catch (e2) { diag('play fail'); }
        }
    }

    /* ---- title resolution: when a card has no AKO id, find it by name ----
       Strict by design: every meaningful word of the card title must be present in the
       catalogue title, the catalogue title may add only a few words, an episode is never
       accepted for a film card, and a year that contradicts the card kills the match.
       A wrong film with a play button is worse than no button. */
    var NOISE = {};
    (function () {
        var w = ('فيلم مسلسل الجزء الحلقة حلقة حلقات مترجم مترجمة مدبلج كامل كاملة جميع افلام مسلسلات ' +
            'the a an of and in on to for with part hd sd 720p 1080p 4k جديد').split(' ');
        for (var i = 0; i < w.length; i++) NOISE[w[i]] = 1;
    })();
    function nrm(s) {
        var v = String(s || '').toLowerCase();
        v = v.replace(/[\u064B-\u0652]/g, '');
        v = v.replace(/[^0-9a-z\u0600-\u06FF]+/g, ' ');
        return v.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
    }
    function twords(s) {
        var p = nrm(s).split(' '), out = [], i;
        for (i = 0; i < p.length; i++) if (p[i].length > 1 && !NOISE[p[i]]) out.push(p[i]);
        return out;
    }
    function yr(s) {
        var m = String(s || '').match(/(19|20)\d{2}/);
        return m ? parseInt(m[0], 10) : 0;
    }
    function matchScore(title, cand) {
        var cid = String((cand && cand.id) || '');
        var ct = twords(title), nw = nrm(cand && cand.name).split(' '), i;
        if (!ct.length || !nw.length) return null;
        for (i = 0; i < ct.length; i++) if (nw.indexOf(ct[i]) < 0) return null;
        if (nw.length > ct.length + 4) return null;
        var cy = yr(title), ny = yr((cand && cand.releaseInfo) || (cand && cand.name));
        if (cy && ny && Math.abs(cy - ny) > 1) return null;
        return [(cid.indexOf(':ep~') >= 0 ? 1 : 0), (nrm(cand.name) === nrm(title) ? 0 : 1), nw.length];
    }
    function pickBest(title, cands) {
        var i, sc, best = null, bestSc = null;
        for (i = 0; i < (cands || []).length; i++) {
            sc = matchScore(title, cands[i]);
            if (!sc) continue;
            if (!bestSc || sc[0] < bestSc[0] || (sc[0] === bestSc[0] && (sc[1] < bestSc[1] || (sc[1] === bestSc[1] && sc[2] < bestSc[2])))) {
                best = cands[i]; bestSc = sc;
            }
        }
        return best;
    }
    function searchCat(typ, cat, q, cb) {
        getJSON(BASE + '/catalog/' + typ + '/' + cat + '/search=' + encodeURIComponent(q) + '.json', function (d) {
            cb((d && d.metas) || []);
        }, function () { cb([]); }, 8000);
    }
    function scanCat(typ, cat, skip, cb) {
        getJSON(BASE + '/catalog/' + typ + '/' + cat + '/skip=' + (skip || 0) + '.json', function (d) {
            cb((d && d.metas) || []);
        }, function () { cb([]); }, 8000);
    }
    function resolveByTitle(title, isSeries, cb) {
        var q = String(title || '');
        if (!q) { cb(null); return; }
        var ck = 'ako_res_' + nrm(q).slice(0, 60);
        var memo = storeGet(ck);
        if (memo && memo.t && (Date.now() - memo.t) < 604800000) {
            if (!memo.id) { cb(null); return; }
            cb({ id: memo.id, name: memo.n || '', type: memo.ty || (isSeries ? 'series' : 'movie') });
            return;
        }
        var cats = isSeries ? [['series', 'esheeeq-series'], ['series', 'shoofvod-series']]
            : [['movie', 'esheeeq-movies'], ['movie', 'shoofvod-movies']];
        var all = [], left = cats.length, done = false;
        function finish() {
            if (done) return;
            done = true;
            var hit = pickBest(q, all), epHit = null;
            if (hit && isSeries && String(hit.id).indexOf(':ep~') >= 0) { epHit = hit; hit = null; }
            if (hit) { diag('title hit ' + hit.id); storeSet(ck, { t: Date.now(), id: hit.id, n: hit.name || '', ty: hit.type || '' }); cb(hit); return; }
            if (!isSeries) { diag('title miss ' + q); storeSet(ck, { t: Date.now(), id: '' }); cb(null); return; }
            /* series: the search ranks episodes first, so scan the series catalogues for the series itself */
            var scan = [['series', 'esheeeq-series'], ['series', 'shoofvod-series']], got = [], pend = 6, idx = 0;
            function push(list) {
                got = got.concat(list); pend--;
                if (pend > 0) return;
                var h2 = pickBest(q, got);
                if (h2 && String(h2.id).indexOf(':ep~') >= 0) h2 = null;
                diag('series scan ' + (h2 ? h2.id : (epHit ? 'episode only' : 'miss')));
                var out2 = h2 || epHit || null;
                storeSet(ck, { t: Date.now(), id: out2 ? out2.id : '', n: out2 ? (out2.name || '') : '', ty: out2 ? (out2.type || '') : '' });
                cb(out2);
            }
            for (var i = 0; i < scan.length; i++) for (var k = 0; k < 3; k++) scanCat(scan[i][0], scan[i][1], k * 24, push);
        }
        for (var i = 0; i < cats.length; i++) {
            (function (typ, cat) {
                searchCat(typ, cat, q, function (list) { all = all.concat(list); left--; if (left <= 0) finish(); });
            })(cats[i][0], cats[i][1]);
        }
    }
    try {
        window.__AKO_RESOLVE = resolveByTitle;
        window.__AKO_CAT = function (type, cat, skip, cb) {
            scanCat(type, cat, skip || 0, function (metas) {
                var out = [], i, c;
                for (i = 0; i < metas.length; i++) {
                    c = cardOf(metas[i], type);
                    if (c) out.push(c);
                }
                cb(out);
            });
        };
    } catch (e0) { }

    function openStreams(movie, card) {
        var target = resolveId(movie, card);
        var title = (movie && (movie.title || movie.name)) || (card && card.title) || '';
        var isSeries = !!(movie && movie.number_of_seasons) || !!(target && target.type === 'series');
        if (!target) {
            /* no id at all: go straight to the title search */
            resolveByTitle(title, isSeries, function (hit) {
                if (!hit) { Lampa.Noty.show('ما لقيتش مصدر خدام لهاد الفيلم'); diag('no id, no title hit'); return; }
                openStreamsAt({ type: (hit.type === 'series' ? 'series' : 'movie'), id: String(hit.id) }, hit.name || title, movie, card, false);
            });
            return;
        }
        openStreamsAt(target, title, movie, card, true);
    }
    function openStreamsAt(target, title, movie, card, allowFallback) {
        diag('resolve ' + target.id);
        Lampa.Noty.show('كنقلب على المصادر...');
        getJSON(BASE + '/stream/' + target.type + '/' + encodeURIComponent(target.id) + '.json', function (d) {
            var ss = (d && d.streams) || [], good = [], i, s;
            for (i = 0; i < ss.length; i++) {
                s = ss[i];
                if (usable(s)) good.push({ title: labelOf(s), url: s.url, _s: s });
            }
            if (!good.length) {
                diag('none for ' + target.id);
                if (allowFallback) {
                    /* the id does not play: try to find the same title in the catalogues */
                    resolveByTitle(title, target.type === 'series', function (hit) {
                        if (!hit || String(hit.id) === String(target.id)) {
                            Lampa.Noty.show('ما لقيتش مصدر خدام لهاد الفيلم');
                            return;
                        }
                        Lampa.Noty.show('لقيت نسخة خدامة');
                        openStreamsAt({ type: (hit.type === 'series' ? 'series' : 'movie'), id: String(hit.id) }, hit.name || title, movie, card, false);
                    });
                    return;
                }
                Lampa.Noty.show('ما لقيتش مصدر خدام لهاد الفيلم');
                return;
            }
            var items = [], j;
            for (j = 0; j < good.length; j++) items.push({ title: good[j].title, _i: good[j] });
            Lampa.Select.show({
                title: 'المصادر (' + items.length + ')',
                items: items,
                onSelect: function (a) {
                    if (!a || !a._i) return;
                    playStream({ title: (movie && (movie.title || movie.name)) || a.title, url: a._i.url });
                },
                onBack: function () { try { Lampa.Controller.toggle('content'); } catch (e) { } }
            });
        }, function () {
            Lampa.Noty.show('ما قدرتش نوصل للمصادر');
        }, 12000);
    }

    /* ---------- full page button ---------- */
    var hookReady = false;
    function installFullHook() {
        if (hookReady || !window.Lampa || !Lampa.Listener || !Lampa.Listener.follow) return;
        hookReady = true;
        Lampa.Listener.follow('full', function (e) {
            try { onFull(e); } catch (err) { diag('full err ' + (err && err.message)); }
        });
    }

    function onFull(e) {
        if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
        var movie = e.data.movie;
        var card = e.object && e.object.card;
        var target = resolveId(movie, card);
        if (!target) return;
        var body = (e.body && e.body.length) ? e.body : (e.link && e.link.html ? $(e.link.html) : null);
        if (!body) return;
        var container = body.find('.buttons--container');
        if (!container.length) return;
        container.find('.view--ako').remove();
        var btn = $('<div class="full-start__button selector view--ako"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg><span>شغّل · AKO</span></div>');
        btn.on('hover:enter', function () { openStreams(movie, card); });
        btn.on('click', function () { openStreams(movie, card); });
        container.append(btn);
        var st = e.link && e.link.items && e.link.items[0];
        if (st && st.emit) { try { st.emit('groupButtons'); } catch (err) { } }
    }

    /* ---------- settings ---------- */
    function addParam(o) {
        try {
            Lampa.SettingsApi.addParam({
                component: ID,
                param: { name: ID + '_' + o.name, type: o.type || 'static', values: o.values || '', placeholder: o.placeholder || '', default: o.default === undefined ? '' : o.default },
                field: { name: o.title, description: o.description || '' },
                onChange: o.onChange || function () { },
                onRender: o.onRender || function () { }
            });
        } catch (e) { }
    }

    function init() {
        try {
            Lampa.SettingsApi.addComponent({ component: ID, name: NAME, icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>' });
            addParam({ name: 'info', type: 'static', title: 'المصادر', description: 'أفلام و مسلسلات من إضافة AKO: ShoofVod، ShoofLive، TXCima، TopCinema، Esheeeq، Krmzy، DimaToon. كتخدم بلا headers.' });
            addParam({
                name: 'status', type: 'static', title: 'الحالة', description: '',
                onRender: function (row) {
                    try {
                        var d = row.find('.settings-param__descr');
                        var n = 0, i;
                        for (i = 0; i < ROWS.length; i++) n += ((CATS[ROWS[i].k] && CATS[ROWS[i].k].metas) || []).length;
                        if (d.length) d.text('كتالوغ: ' + n + ' · ' + (diagText() || '').slice(-200));
                    } catch (e) { }
                }
            });
        } catch (e) { }
    }
    function diagText() { return DIAG.join(' | '); }

    /* ---------- boot ---------- */
    function boot() {
        if (!window.Lampa || !Lampa.Api) return false;
        registerSource();
        registerRows();
        installFullHook();
        return true;
    }
    if (!boot()) {
        var tries = 0;
        var t = setInterval(function () {
            tries++;
            if (boot() || tries > 300) clearInterval(t);
        }, 200);
    }
    var rt = 0;
    var rtimer = setInterval(function () {
        rt++;
        if (rowsReady || rt > 300) { clearInterval(rtimer); return; }
        try { registerRows(); } catch (e) { }
    }, 250);

    chainLines();

    /* fill the four rows in the background, one at a time */
    var warm = 0;
    function warmNext() {
        if (warm >= ROWS.length) return;
        var row = ROWS[warm++];
        loadCat(row, function () { setTimeout(warmNext, 250); }, function () { setTimeout(warmNext, 250); });
    }
    setTimeout(warmNext, 400);

    if (window.appready) init();
    else if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') init(); });
    }
})();

/*=p:lang=*/
!function(){"use strict";if("undefined"!=typeof window&&window.Lampa&&Lampa.Lang){var e={lang_choice_title:"مرحباً",lang_choice_subtitle:"اختر لغتك",more:"المزيد",show_more:"عرض المزيد",more_results:"عرض نتائج أكثر",loading:"جار التحميل",nofind_movie:"لم يتم العثور على الفيلم.",noname:"بلا عنوان",nochoice:"غير محدد",cancel:"إلغاء",confirm:"تأكيد",sure:"هل أنت متأكد؟",nodata:"لا توجد بيانات",back:"رجوع",ready:"تم",close_app_modal:"هل تريد فعلاً الخروج من التطبيق؟",connected_seeds:"متصل",search:"بحث",search_input:"أدخل النص",search_empty:"سجل البحث فارغ.",search_delete:"يسار - حذف",search_start_typing:"ابدأ بكتابة نص للبحث.",search_searching:"جار البحث...",search_start:"بدء البحث",search_nofound:"لا نتائج تطابق بحثك.",global_search:"بحث شامل",full_genre:"النوع",full_production:"الإنتاج",full_date_of_release:"تاريخ الإصدار",full_budget:"الميزانية",full_countries:"الدول",full_like:"المفضلة",full_torrents:"التورنت",full_trailers:"المقاطع الدعائية",full_detail:"التفاصيل",full_notext:"بدون وصف.",full_series_release:"صدور الحلقات",full_next_episode:"التالية",full_episode_days_left:"الأيام المتبقية",full_trailer_official:"رسمي",full_trailer_no_official:"غير رسمي",full_season:"الموسم",full_episode:"الحلقة",full_directing:"الإخراج",full_writing:"السيناريو",full_keywords:"الكلمات المفتاحية",full_crew:"الطاقم",full_editing:"المونتاج",full_creator:"المنشئ",settings_cub_sync:"المزامنة",settings_cub_sync_descr:"المزامنة مع خدمة CUB: مزامنة المفضلة وسجل المشاهدة والعلامات والأوقات.",settings_cub_account:"الحساب",settings_cub_logged_in_as:"متصل باسم",settings_cub_profile:"الملف الشخصي",settings_cub_sync_btn:"مزامنة",settings_cub_sync_btn_descr:"حفظ المفضلة المحلية في حساب CUB",settings_cub_backup:"نسخ احتياطي",settings_cub_backup_descr:"حفظ نسخة من البيانات أو تحميلها",settings_cub_logout:"تسجيل الخروج",settings_cub_signin:"تسجيل الدخول",settings_cub_not_specified:"غير محدد",settings_cub_password:"كلمة المرور",settings_cub_status:"الحالة",settings_cub_backup_import:"استيراد",settings_cub_backup_export:"تصدير",settings_cub_backup_export_descr:"حفظ الإعدادات في السحابة",settings_cub_backup_import_descr:"استعادة الإعدادات من السحابة",settings_cub_sync_filters:"مزامنة الفلاتر",settings_cub_sync_calendar:"مزامنة التقويم",settings_cub_sync_quality:"مزامنة علامات الجودة",settings_cub_sync_search:"مزامنة سجل البحث",settings_cub_sync_recomends:"مزامنة التوصيات",settings_cub_sync_timecodes:"مزامنة أوقات المشاهدة",settings_cub_signin_button:"تسجيل الدخول",settings_cub_domain:"النطاق الرئيسي",settings_input_links:"المفضلة",settings_interface_type:"النسخة الخفيفة",settings_interface_size:"حجم الواجهة",settings_interface_menu_always:"إظهار القائمة الجانبية دائماً",settings_interface_background:"الخلفية",settings_interface_background_use:"إظهار الخلفية",settings_interface_background_type:"نوع الخلفية",settings_interface_performance:"الأداء",settings_interface_animation:"الحركة",settings_interface_advanced_animation:"حركات متقدمة",settings_interface_animation_descr:"حركة البطاقات والمحتوى",settings_interface_attenuation:"التلاشي",settings_interface_attenuation_descr:"تلاشي تدريجي للبطاقات من الأعلى والأسفل",settings_interface_scroll:"نوع التمرير",settings_interface_view_card:"عرض البطاقات",settings_interface_view_card_descr:"تحميل البطاقات تدريجياً أثناء التمرير أو تحميلها كلها",settings_interface_lang:"لغة الواجهة",settings_interface_lang_reload:"يجب إعادة تشغيل التطبيق، اضغط «موافق» لإعادة التشغيل",settings_interface_card_interfice:"واجهة البطاقات",settings_interface_card_poster:"إظهار الملصق",settings_interface_card_cover:"إظهار الغلاف",settings_interface_card_reactions:"إظهار التفاعلات",settings_interface_glass:"الزجاج",settings_interface_glass_descr:"إظهار الواجهة بأسلوب زجاجي",settings_interface_glass_opacity:"شفافية الزجاج",settings_interface_black_style:"النمط الأسود",settings_interface_hide_outside_the_screen:"إخفاء البطاقات خارج الشاشة",settings_interface_hide_outside_the_screen_descr:"يسرّع عرض الواجهة ويحسّن الأداء",settings_interface_sound:"أصوات النظام",settings_interface_sound_play:"الانتقالات",settings_interface_sound_level:"مستوى الصوت",settings_main_account:"الحساب",settings_main_interface:"الواجهة",settings_main_player:"المشغل",settings_main_parser:"المحلل",settings_main_torrserver:"TorrServer",settings_main_plugins:"الملحقات",settings_main_rest:"أخرى",settings_rest_start:"صفحة البداية",settings_rest_start_descr:"الصفحة التي تظهر عند التشغيل",settings_rest_source:"المصدر",settings_rest_source_use:"المصدر الرئيسي",settings_rest_source_descr:"من أين تُؤخذ معلومات الأفلام",settings_rest_tmdb_lang:"لغة بيانات TMDB",settings_rest_tmdb_prox:"بروكسي TMDB",settings_rest_tmdb_prox_auto:"تفعيل البروكسي تلقائياً",settings_rest_tmdb_only_released:"إظهار الإصدارات فقط",settings_rest_tmdb_only_released_descr:"إخفاء الأفلام التي لا تزال في الصالات والمسلسلات قبل عرضها الأول",settings_rest_tmdb_posters:"دقة ملصقات TMDB",settings_rest_screensaver:"شاشة التوقف",settings_rest_screensaver_use:"إظهار شاشة التوقف عند الخمول",settings_rest_screensaver_type:"نوع شاشة التوقف",settings_rest_screensaver_time:"دقائق قبل تشغيل شاشة التوقف",settings_rest_helper:"التلميحات",settings_rest_helper_use:"إظهار التلميحات",settings_rest_helper_reset:"إظهار التلميحات من جديد",settings_rest_pages:"عدد الصفحات المحفوظة",settings_rest_pages_descr:"يحفظ الصفحات كما تركتها.",settings_rest_time:"إزاحة الوقت",settings_rest_navigation:"نوع التنقل",settings_rest_keyboard:"نوع لوحة المفاتيح",settings_rest_device:"اسم الجهاز",settings_rest_device_placeholder:"مثال: Lampa الخاصة بي",settings_rest_cache:"تفريغ الذاكرة المؤقتة",settings_rest_tmdb_example:"مثال:",settings_rest_tmdb_api_descr:"للحصول على البيانات",settings_rest_tmdb_image_descr:"للحصول على الصور",settings_rest_card_quality:"علامات الجودة",settings_rest_card_quality_descr:"إظهار علامات الجودة على البطاقات",settings_rest_card_episodes:"علامات الحلقات",settings_rest_card_episodes_descr:"إظهار علامات الحلقات على البطاقات",settings_rest_cache_images:"ذاكرة الصور",settings_rest_cache_images_descr:"تخزين الملصقات والخلفيات محلياً",settings_rest_protocol_use:"اتصال آمن",settings_rest_protocol_descr:"استخدام HTTPS",settings_rest_cache_only:"الذاكرة المؤقتة فقط",settings_rest_cache_only_descr:"ستُحفظ الإعدادات الأساسية",settings_rest_cache_all:"الذاكرة والبيانات",settings_rest_cache_all_descr:"ستُحذف كل الإعدادات والبيانات",settings_rest_cache_calculate:"المساحة المتبقية",settings_request_caching_use:"تخزين الطلبات مؤقتاً",settings_request_caching_descr:"حفظ ردود الخوادم مؤقتاً لتسريع التطبيق",settings_parser_use:"استخدام المحلل",settings_parser_use_descr:"بتفعيل هذا الخيار توافق على تحمل كامل المسؤولية عن استخدام روابط عامة لمشاهدة محتوى التورنت والإنترنت.",settings_parser_type:"نوع محلل التورنت",settings_parser_jackett_placeholder:"مثال: 192.168.x",settings_parser_jackett_link:"الرابط",settings_parser_jackett_link_descr:"رابط سكربت Jackett",settings_parser_prowlarr_link_descr:"رابط خادم Prowlarr",settings_parser_jackett_key_placeholder:"مثال: sa0sk83d..",settings_parser_jackett_key:"مفتاح API",settings_parser_jackett_key_descr:"موجود في Jackett",settings_parser_prowlarr_key_descr:"موجود في إعدادات Prowlarr ضمن القسم الرئيسي",settings_parser_torlook_type:"طريقة تحليل موقع TorLook",settings_parser_scraperapi_placeholder:"مثال: scraperapi.com",settings_parser_scraperapi_link:"رابط محلل المواقع",settings_parser_scraperapi_descr:"سجّل في scraperapi.com وأدخل الرابط api.scraperapi.com?api_key=...&url={q}<br>سيُرسل الموقع w41.torlook.info في {q}",settings_parser_search:"البحث",settings_parser_search_descr:"بأي لغة يتم البحث؟",settings_parser_in_search:"المحلل في البحث",settings_parser_in_search_descr:"إظهار النتائج في البحث؟",settings_parser_timeout_title:"مهلة المحلل",settings_parser_timeout_descr:"مدة الانتظار بالثواني لرد الخادم",settings_player_type:"نوع المشغل",settings_player_type_descr:"المشغل المستخدم لتشغيل الفيديو",settings_infuse_launch_mode:"التشغيل في Infuse",settings_infuse_launch_mode_descr:"ما يحدث عند فتح فيديو في Infuse. التورنت يُشغّل دائماً مباشرة",settings_infuse_launch_ask:"السؤال عند التشغيل",settings_infuse_launch_play:"تشغيل",settings_infuse_launch_save_and_play:"حفظ وتشغيل",settings_player_iptv_type:"مشغل IPTV",settings_player_iptv_type_descr:"المشغل المستخدم لقنوات IPTV",settings_player_torrent_type:"مشغل التورنت",settings_player_torrent_type_descr:"المشغل المستخدم لملفات التورنت",settings_player_torrent_gst_warning:"تنبيه المشغل بدون تحويل",settings_player_torrent_gst_warning_descr:"إظهار تنبيه عند تشغيل تورنت في المشغل المدمج إذا كان التحويل معطلاً أو غير متاح",settings_player_reset:"إعادة تعيين المشغل",settings_player_reset_descr:"يعيد ضبط مشغل أندرويد المحدد في التطبيق",settings_player_path:"مسار المشغل",settings_player_path_descr:"حدد مسار ملف المشغل التنفيذي",settings_player_external_header:"مشغل خارجي",settings_player_external_fullscreen:"التشغيل بملء الشاشة",settings_player_normalization:"تطبيع الصوت",settings_player_normalization_descr:"يوحّد مستوى الصوت: يخفض العالي ويرفع المنخفض.",settings_player_next_episode:"الحلقة التالية",settings_player_next_episode_descr:"الانتقال تلقائياً إلى الحلقة التالية عند انتهاء الحالية",settings_player_timecode:"استئناف المشاهدة",settings_player_timecode_descr:"المتابعة من آخر موضع مشاهدة",settings_player_scale:"طريقة التحجيم",settings_player_scale_descr:"كيفية حساب تحجيم الفيديو",settings_player_subs:"الترجمة",settings_player_subs_use:"تفعيل",settings_player_subs_use_descr:"تفعيل الترجمة دائماً بعد بدء الفيديو",settings_player_subs_lang:"لغة الترجمة",settings_player_subs_lang_descr:"أي ترجمة تُفعّل تلقائياً عند توفر عدة لغات",settings_param_subtitles_lang_auto:"لغة الواجهة",settings_player_subs_ass_mode:"تنسيق ASS",settings_player_subs_ass_mode_descr:"كيف تُعرض ترجمة ASS: بالتنسيق والمواضع أو كنص عادي",settings_param_subtitles_ass_mode_auto:"تلقائي",settings_param_subtitles_ass_mode_full:"كامل (libass)",settings_param_subtitles_ass_mode_simple:"مبسّط",settings_param_subtitles_ass_mode_text:"نص عادي",settings_player_subs_ass_fonts:"خطوط التورنت",settings_player_subs_ass_fonts_descr:"تحميل الخطوط من التورنت لترجمة ASS ليظهر النص كما أراده المؤلف",settings_player_subs_source:"مصدر ترجمة التورنت",settings_player_subs_source_descr:"من أين تُؤخذ الترجمة الخارجية من التورنت. وضع TorrServer يتطلب إصدار MatriX.147 أو أحدث. «مدمج» هي طريقة Lampa القديمة (مهجورة، بدون تنسيق ASS)",settings_param_subtitles_source_torserver:"TorrServer",settings_param_subtitles_source_legacy:"مدمج (مهجور)",settings_player_subs_torserver_version:"تعذّر الحصول على الترجمة من TorrServer. يتطلب إصدار MatriX.147 أو أحدث. تُستخدم الطريقة المدمجة",settings_player_subs_ass_readable:"وضوح حوارات ASS",settings_player_subs_ass_readable_descr:"تطبيق إعدادات ترجمة Lampa على الحوارات الرئيسية: الحجم والإطار والخلفية. لا تتغير اللوحات والأغاني والنصوص الموضّعة",settings_player_subs_size:"الحجم",settings_player_subs_size_descr:"حجم الترجمة على الشاشة",settings_player_subs_stroke_use:"استخدام الإطار",settings_player_subs_stroke_use_descr:"تُحاط الترجمة بإطار أسود لتحسين القراءة",settings_player_subs_backdrop_use:"استخدام الخلفية",settings_player_subs_backdrop_use_descr:"تظهر الترجمة على خلفية شبه شفافة لتحسين القراءة",settings_player_quality:"جودة الفيديو الافتراضية",settings_player_quality_descr:"الجودة المفضلة للمشاهدة",settings_player_hls_title:"معالجة بث .m3u8",settings_player_hls_descr:"لا تغيّر هذا الإعداد إن لم تكن تعرف الغرض منه.",settings_player_rewind_title:"القفز",settings_player_rewind_descr:"فترة القفز بالثواني",settings_player_launch_trailers:"مشغل المقاطع الدعائية",settings_plugins_notice:"يجب إعادة تشغيل التطبيق لتطبيق تغييرات الملحقات",settings_plugins_add:"إضافة ملحق",settings_plugins_add_descr:"لحذف ملحق مضاف اضغط مطولاً أو مرتين على زر (OK) عليه",settings_plugins_install:"تثبيت ملحق",settings_plugins_install_descr:"التثبيت من قائمة الملحقات المتاحة",settings_server_link:"استخدام الرابط",settings_server_links:"الروابط",settings_server_placeholder:"مثال: 192.168.x",settings_server_link_one:"الرابط الرئيسي",settings_server_link_one_descr:"الرابط الرئيسي لسكربت TorrServer",settings_server_link_two:"رابط إضافي",settings_server_link_two_descr:"رابط إضافي لسكربت TorrServer",settings_server_additionally:"إضافي",settings_server_client:"العميل المدمج",settings_server_client_descr:"استخدام عميل JS المدمج لـ TorrServer، وإلا يُشغّل عميل النظام.",settings_server_base:"الحفظ في قاعدة البيانات",settings_server_base_descr:"سيُضاف التورنت إلى قاعدة بيانات TorrServer",settings_server_preload:"استخدام ذاكرة التحميل المسبق",settings_server_preload_descr:"انتظار امتلاء ذاكرة التحميل المسبق في TorrServer قبل التشغيل",torrent_preload_seeds:"المصادر",torrent_preload_sec:"ث",settings_server_auth:"المصادقة",settings_server_password_use:"الدخول بكلمة المرور",settings_server_login:"اسم المستخدم",settings_server_password:"كلمة المرور",settings_server_not_specified:"غير محدد",settings_server_search_type:"نوع البحث",settings_server_search_type_descr:"أين يُبحث عن التورنت: rutor المدمج، أو فهارس Torznab في TorrServer، أو الاثنان.",settings_param_torrserver_search_rutor:"Rutor",settings_param_torrserver_search_torznab:"Torznab",settings_param_torrserver_search_both:"Rutor + Torznab",settings_server_gts:"التحويل",settings_server_gts_descr:"تحويل الفيديو تلقائياً إلى صيغة متوافقة عند الحاجة.",settings_server_tracktimecode:"تفعيل TrackTimecode",settings_server_tracktimecode_descr:"يحفظ تقدم مشاهدة الأفلام والمسلسلات على خادم TorrServer. يجب تفعيل هذا الخيار أيضاً في TorrServer.",settings_webos_launcher:"تشغيل التطبيق",settings_webos_launcher_add_device:"التثبيت كتطبيق بدء",settings_webos_launcher_remove_device:"الإزالة من تطبيقات البدء",settings_parental_control_param_time_always:"دائماً",settings_parental_control_param_time_once:"مرة واحدة",settings_parental_control_param_time_10:"بعد 10 دقائق",settings_parental_control_param_time_20:"بعد 20 دقيقة",settings_parental_control_param_time_30:"بعد 30 دقيقة",settings_parental_control_param_time_60:"بعد ساعة",settings_parental_control_param_time_120:"بعد ساعتين",settings_parental_control_change_pin:"تغيير رمز PIN",settings_parental_control_demand_title:"متى يُطلب",settings_parental_control_demand_descr:"المدة قبل طلب رمز PIN",settings_parental_control_enabled:"مفعّل",settings_parental_control_disabled:"معطّل",settings_parental_control_where:"أين يُطلب رمز PIN",settings_lgbt_content_block:"حجب محتوى LGBT",parental_control_input_new_code:"أدخل رمز PIN الجديد",parental_control_confirm_new_code:"أعد إدخال رمز PIN",parental_control_no_match_code:"رمز PIN لا يطابق السابق",parental_control_input_code:"أدخل رمز PIN",parental_control_input_error:"أدخلت رمز PIN خاطئاً",torent_nohash_reasons:"الأسباب",torent_nohash_reason_one:"لم يتمكن TorrServer من تحميل ملف التورنت",torent_nohash_reason_two:"رد TorrServer",torent_nohash_reason_three:"الرابط",torent_nohash_do:"ما العمل؟",torent_nohash_do_one:"تحقق من صحة إعداد Jackett",torent_nohash_do_two:"قد لا توفر المصادر الخاصة رابطاً مباشراً للملف",torent_nohash_do_three:"تأكد أن Jackett يستطيع تحميل الملف أيضاً",torent_nohash_do_four:"راسل مجموعة تلغرام: @lampa_group",torent_nohash_do_five:"حدد الفيلم والتورنت وأرفق صورة له إن أمكن",torrent_error_text:"تعذّر الاتصال بـ TorrServer. لنمر سريعاً على الأسباب المحتملة ونتحقق من كل شيء.",torrent_error_step_1:"هل TorrServer يعمل",torrent_error_step_2:"عنوان IP متغير",torrent_error_step_3:"البروتوكول والمنفذ",torrent_error_step_4:"الحجب بمضاد الفيروسات",torrent_error_step_5:"تحقق من التوفر",torrent_error_step_6:"لا يزال لا يعمل",torrent_error_info_1:"تأكد من تشغيل TorrServer على الجهاز المثبت عليه.",torrent_error_info_2:"خطأ شائع: تغيّر عنوان IP لجهاز TorrServer. تأكد أن العنوان الذي أدخلته - {ip} - يطابق عنوان الجهاز المثبت عليه TorrServer.",torrent_error_info_3:"للاتصال بـ TorrServer يجب إدخال البروتوكول http:// في البداية والمنفذ :8090 في النهاية. تأكد من ذكر المنفذ بعد عنوان IP، عنوانك الحالي - {ip}",torrent_error_info_4:"أمر شائع: قد يحجب مضاد الفيروسات أو الجدار الناري الوصول عبر IP، جرّب تعطيلهما.",torrent_error_info_5:"على أي جهاز آخر في نفس الشبكة، افتح العنوان {ip} في المتصفح وتحقق من توفر واجهة TorrServer.",torrent_error_info_6:"إذا استمر خطأ الاتصال بعد كل الفحوصات، أعد تشغيل TorrServer ومحول الإنترنت.",torrent_error_info_7:"إن لم تُحل المشكلة، راسل مجموعة تلغرام @lampa_group بالنص (Lampa لا يتصل بـ TorrServer بعد كل الفحوصات، العنوان الحالي {ip})",torrent_error_start:"بدء الفحص",torrent_error_nomatrix:"تعذّر تأكيد إصدار Matrix",torrent_error_made:"تم",torrent_error_from:"من",torrent_error_next:"التالي",torrent_error_complite:"إنهاء",torrent_error_connect:"خطأ الاتصال",torrent_error_check_no_auth:"استجاب الخادم للطلب لكن تعذّر اجتياز المصادقة",torrent_install_need:"TorrServer مطلوب",torrent_install_text:"TorrServer تطبيق يتيح مشاهدة محتوى ملفات التورنت مباشرة.<br><br>ستجد معلومات أوفى عن التثبيت في مجموعات تلغرام المذكورة أدناه.",torrent_install_contact:"مجموعات تلغرام",torrent_item_bitrate:"معدل البت",torrent_item_seeds:"المصادر",torrent_item_grabs:"الأقران",torrent_item_mb:"ميغابت/ث",torrent_serial_episode:"الحلقة",torrent_serial_season:"الموسم",torrent_serial_date:"الصدور",torrent_get_magnet:"جار جلب رابط magnet",torrent_remove_title:"حذف",torrent_remove_descr:"سيُحذف التورنت من قائمتك",torrent_parser_any_one:"الكل",torrent_parser_any_two:"الكل",torrent_parser_no_choice:"غير محدد",torrent_parser_yes:"نعم",torrent_parser_no:"لا",torrent_parser_quality:"الجودة",torrent_parser_subs:"الترجمة",torrent_parser_voice:"الدبلجة",torrent_parser_tracker:"المتتبع",torrent_parser_year:"السنة",torrent_parser_season:"الموسم",torrent_parser_sort_by_seeders:"حسب المصادر",torrent_parser_sort_by_size:"حسب الحجم",torrent_parser_sort_by_name:"حسب الاسم",torrent_parser_sort_by_tracker:"حسب المصدر",torrent_parser_sort_by_date:"حسب التاريخ",torrent_parser_sort_by_viewed:"المشاهد",torrent_parser_voice_dubbing:"دبلجة",torrent_parser_voice_polyphonic:"متعدد الأصوات",torrent_parser_voice_two:"صوتان",torrent_parser_voice_amateur:"هاوٍ",torrent_parser_reset:"إعادة ضبط الفلتر",torrent_parser_empty:"لم يتم الحصول على نتائج",torrent_parser_no_hash:"تعذّر الحصول على HASH، جرّب إعادة تحميل TorrServer",torrent_parser_added_to_mytorrents:"أضيف إلى «تورنتاتي»",torrent_parser_add_to_mytorrents:"إضافة إلى «تورنتاتي»",torrent_parser_label_title:"وضع علامة",torrent_parser_label_descr:"وضع علامة (تمت المشاهدة) على التورنت",torrent_parser_label_cancel_title:"إزالة العلامة",torrent_parser_label_cancel_descr:"إزالة علامة (تمت المشاهدة)",torrent_parser_timeout:"انتهت مدة الانتظار",torrent_parser_nofiles:"تعذّر استخراج ملفات مناسبة",torrent_parser_set_link:"حدد رابطاً للتحليل",torrent_parser_request_error:"خطأ في الطلب",torrent_parser_magnet_error:"تعذّر الحصول على رابط magnet",torrent_parser_no_responce:"المحلل لا يستجيب للطلب",torrent_parser_torlook_fallback_search_notification:"محلل Jackett غير متاح أو إعدادات الاتصال غير صحيحة. جار البحث في Torlook...",about_text:"التطبيق مجاني بالكامل ويستخدم روابط عامة للحصول على معلومات الفيديو والجديد والأفلام الشائعة وغيرها. كل المعلومات المتاحة تُستخدم لأغراض معرفية فقط، والتطبيق لا يستخدم خوادمه الخاصة لنشر المعلومات.",about_channel:"قناتنا",about_group:"المجموعة",about_version:"الإصدار",about_donate:"تبرع",title_watched:"شوهد",title_settings:"الإعدادات",title_collections:"مجموعات",title_company:"الشركة",title_actors:"الممثلون",title_actor:"ممثل",title_actress:"ممثلة",title_person:"شخص",title_persons:"الأشخاص",title_person_about:"عن الشخص",title_comments:"التعليقات",title_torrents:"التورنت",title_trailers:"المقاطع الدعائية",title_watch:"مشاهدة",title_error:"خطأ",title_links:"الروابط",title_choice:"اختيار",title_main:"الرئيسية",title_book:"المفضلة",title_like:"يعجبني",title_wath:"لاحقاً",title_look:"أشاهده",title_scheduled:"مجدول",episode_mark_watched:"وضع علامة كمشاهدة",episode_mark_unwatched:"إزالة علامة المشاهدة",title_viewed:"تمت المشاهدة",title_thrown:"متروك",title_continued:"يتبع",title_history:"سجل المشاهدة",title_mytorrents:"تورنتاتي",title_last:"الأخير",title_action:"إجراء",title_action_infuse:"إجراء Infuse",title_producer:"المخرج",title_collection:"المجموعة",title_recomendations:"التوصيات",title_similar:"مشابه",title_about:"عن التطبيق",title_timetable:"الجدول",title_relises:"الإصدارات الرقمية",title_catalog:"الكتالوج",title_category:"الفئة",title_parser:"المحلل",title_type:"النوع",title_menu:"القائمة",title_rating:"التقييم",title_country:"البلد",title_year:"السنة",title_genre:"النوع",title_filter:"فلتر",title_notice:"الإشعارات",title_files:"الملفات",title_now_watch:"يُشاهد الآن",title_latest:"أحدث الإضافات",title_continue:"متابعة المشاهدة",title_recomend_watch:"ننصح بالمشاهدة",title_new_episodes:"حلقات جديدة",title_popular:"الرائج",title_popular_movie:"أفلام رائجة",title_popular_tv:"مسلسلات رائجة",title_new_this_year:"جديد هذه السنة",title_hight_voite:"الأعلى تقييماً",title_new:"الجديد",title_trend_day:"رائج اليوم",title_trend_week:"رائج هذا الأسبوع",title_upcoming:"قريباً في الصالات",title_top_movie:"أفضل الأفلام",title_top_tv:"أفضل المسلسلات",title_tv_today:"اليوم على التلفاز",title_this_week:"هذا الأسبوع",title_in_top:"في المقدمة",title_out:"خروج",title_out_confirm:"نعم، خروج",title_continue_two:"متابعة",title_choice_language:"اختيار اللغة",title_subscribe:"اشتراك",title_subscribes:"الاشتراكات",title_unsubscribe:"إلغاء الاشتراك",title_language:"اللغة الأصلية",title_language_short:"اللغة",title_ongoing:"مستمر",title_pgrating:"تحديد العمر",title_card:"البطاقة",title_seasons:"المواسم",title_episodes:"الحلقات",title_rewiews:"المراجعات",title_channel:"القناة",title_in_high_quality:"بجودة عالية",title_author:"المؤلف",title_buffer:"المخزن المؤقت",title_upcoming_episodes:"أقرب الحلقات القادمة",title_recent_episodes:"الحلقات الصادرة حديثاً",title_reactions:"التفاعلات",title_last_year:"السنة الماضية",title_reset:"إعادة التشغيل",title_left:"المتبقي",title_parental_control:"الرقابة الأبوية",title_worth_rewatch:"يستحق إعادة المشاهدة",title_fire:"نار!",title_top_100:"أفضل 100",title_ai_assistant:"مساعد AI",title_facts:"حقائق طريفة",title_anons:"إعلان",title_developer:"المطوّر",title_navigation:"التنقل",title_page:"الصفحة",title_channels:"القنوات",title_best_of_2000:"ذهبيات 2000",title_best_of_2010:"نجاحات 2010",title_best_of_2015:"كلاسيكيات حديثة",title_comedy_of_2000:"ضحك 2000",title_comedy_of_2010:"فكاهة 2010",title_comedy_of_2015:"كوميديا حديثة",title_metadata:"البيانات الوصفية",title_moods:"الأمزجة",title_meta_violence:"العنف",title_meta_fear:"الخوف",title_meta_profanity:"اللغة",title_meta_sadness:"الحزن",title_meta_sex:"الجنس",title_meta_humor:"الفكاهة",title_meta_tension:"التوتر",title_meta_romance:"الرومانسية",title_meta_pace:"الإيقاع",title_meta_importance:"مشاهد مهمة",title_meta_action:"أكشن",reactions_none:"لا تفاعلات",reactions_fire:"ممتاز",reactions_nice:"جيد",reactions_think:"مقبول",reactions_bore:"ممل",reactions_shit:"سيئ",reactions_ready:"لقد أضفت تفاعلك بالفعل",reactions_ask_movie:"ما رأيك في الفيلم الذي شاهدته؟",reactions_ask_tv:"ما رأيك في المسلسل الذي شاهدته؟",subscribe_success:"تم الاشتراك بنجاح",subscribe_error:"حدث خطأ أثناء الاشتراك، جرّب لاحقاً",subscribe_noinfo:"تعذّر الحصول على المعلومات، جرّب لاحقاً",subscribe_info:"في قسم (الاشتراكات) ستظهر كل اشتراكاتك في الدبلجات. عند صدور حلقة جديدة بالدبلجة المختارة ستصلك إشعارات.",company_headquarters:"المقر",company_homepage:"الموقع",company_country:"البلد",country_ad:"أندورا",country_ae:"الإمارات",country_af:"أفغانستان",country_al:"ألبانيا",country_am:"أرمينيا",country_ao:"أنغولا",country_ar:"الأرجنتين",country_at:"النمسا",country_au:"أستراليا",country_aw:"أروبا",country_az:"أذربيجان","country_bа":"البوسنة والهرسك",country_bd:"بنغلاديش",country_be:"بلجيكا",country_bg:"بلغاريا",country_bh:"البحرين",country_bi:"بوروندي",country_bj:"بنين",country_bo:"بوليفيا",country_br:"البرازيل",country_bs:"جزر البهاما",country_bt:"بوتان",country_bw:"بوتسوانا",country_by:"بيلاروسيا",country_ca:"كندا",country_ch:"سويسرا",country_cl:"تشيلي",country_cm:"الكاميرون",country_cn:"الصين",country_co:"كولومبيا",country_cr:"كوستاريكا",country_cu:"كوبا",country_cv:"الرأس الأخضر",country_cy:"قبرص",country_cz:"التشيك",country_de:"ألمانيا",country_dj:"جيبوتي",country_dk:"الدنمارك",country_do:"الدومينيكان",country_dz:"الجزائر",country_ec:"الإكوادور",country_ee:"إستونيا",country_eg:"مصر",country_es:"إسبانيا",country_et:"إثيوبيا",country_fi:"فنلندا",country_fo:"جزر فارو",country_fr:"فرنسا",country_ga:"الغابون",country_gb:"المملكة المتحدة",country_ge:"جورجيا",country_gh:"غانا",country_gl:"غرينلاند",country_gp:"غوادلوب",country_gr:"اليونان",country_gt:"غواتيمالا",country_hk:"هونغ كونغ",country_hr:"كرواتيا",country_ht:"هايتي",country_hu:"هنغاريا",country_id:"إندونيسيا",country_ie:"أيرلندا",country_il:"إسرائيل",country_in:"الهند",country_iq:"العراق",country_ir:"إيران",country_is:"آيسلندا",country_it:"إيطاليا",country_jm:"جامايكا",country_jo:"الأردن",country_jp:"اليابان",country_ke:"كينيا",country_kg:"قيرغيزستان",country_kh:"كمبوديا",country_kp:"كوريا الشمالية",country_kr:"كوريا الجنوبية",country_kz:"كازاخستان",country_kw:"الكويت",country_la:"لاوس",country_lb:"لبنان",country_li:"ليختنشتاين",country_lk:"سريلانكا",country_lr:"ليبيريا",country_lt:"ليتوانيا",country_lu:"لوكسمبورغ",country_lv:"لاتفيا",country_ly:"ليبيا",country_ma:"المغرب",country_mc:"موناكو",country_md:"مولدوفا",country_me:"الجبل الأسود",country_mk:"مقدونيا",country_mm:"ميانمار",country_mn:"منغوليا",country_mo:"ماكاو",country_mt:"مالطا",country_mu:"موريشيوس",country_mv:"المالديف",country_mw:"مالاوي",country_mx:"المكسيك",country_my:"ماليزيا",country_mz:"موزمبيق",country_na:"ناميبيا",country_ne:"النيجر",country_ng:"نيجيريا",country_ni:"نيكاراغوا",country_nl:"هولندا",country_no:"النرويج",country_np:"نيبال",country_nz:"نيوزيلندا",country_om:"عُمان",country_pa:"بنما",country_pe:"بيرو",country_pg:"بابوا غينيا الجديدة",country_ph:"الفلبين",country_pk:"باكستان",country_pl:"بولندا",country_pr:"بورتوريكو",country_ps:"فلسطين",country_pt:"البرتغال",country_py:"باراغواي",country_qa:"قطر",country_ro:"رومانيا",country_rs:"صربيا",country_ru:"روسيا",country_rw:"رواندا",country_sa:"السعودية",country_sd:"السودان",country_se:"السويد",country_sg:"سنغافورة",country_si:"سلوفينيا",country_sk:"سلوفاكيا",country_sn:"السنغال",country_su:"الاتحاد السوفيتي",country_sv:"السلفادور",country_sy:"سوريا",country_th:"تايلاند",country_tj:"طاجيكستان",country_tm:"تركمانستان",country_tn:"تونس",country_tr:"تركيا",country_tw:"تايوان",country_tz:"تنزانيا",country_ua:"أوكرانيا",country_ug:"أوغندا",country_us:"الولايات المتحدة",country_uy:"أوروغواي",country_uz:"أوزبكستان",country_ve:"فنزويلا",country_vn:"فيتنام",country_ws:"ساموا",country_xk:"كوسوفو",country_ye:"اليمن",country_yu:"يوغوسلافيا",country_za:"جنوب أفريقيا",country_zm:"زامبيا",country_zw:"زيمبابوي",filter_clarify:"تحديد",filter_clarify_two:"تحديد البحث",filter_set_name:"تحديد العنوان",filter_sorted:"ترتيب",filter_filtred:"تصفية",filter_any:"الكل",filter_combinations:"التوليفات",filter_alt_names:"أسماء أخرى",filter_rating_from:"من",filter_rating_to:"إلى",filter_lang_af:"الأفريكانية",filter_lang_ar:"العربية",filter_lang_az:"الأذربيجانية",filter_lang_ba:"الباشكيرية",filter_lang_be:"البيلاروسية",filter_lang_bg:"البلغارية",filter_lang_bn:"البنغالية",filter_lang_bs:"البوسنية",filter_lang_ca:"الكتالانية",filter_lang_ce:"الشيشانية",filter_lang_cs:"التشيكية",filter_lang_da:"الدنماركية",filter_lang_de:"الألمانية",filter_lang_el:"اليونانية",filter_lang_en:"الإنجليزية",filter_lang_es:"الإسبانية",filter_lang_et:"الإستونية",filter_lang_fa:"الفارسية",filter_lang_fi:"الفنلندية",filter_lang_fr:"الفرنسية",filter_lang_ga:"الأيرلندية",filter_lang_gl:"الغاليسية",filter_lang_gn:"الغوارانية",filter_lang_he:"العبرية",filter_lang_hi:"الهندية",filter_lang_hr:"الكرواتية",filter_lang_hu:"الهنغارية",filter_lang_hy:"الأرمينية",filter_lang_id:"الإندونيسية",filter_lang_is:"الآيسلندية",filter_lang_it:"الإيطالية",filter_lang_ja:"اليابانية",filter_lang_ka:"الجورجية",filter_lang_kk:"الكازاخية",filter_lang_ko:"الكورية",filter_lang_ks:"الكشميرية",filter_lang_ku:"الكردية",filter_lang_ky:"القيرغيزية",filter_lang_lt:"الليتوانية",filter_lang_lv:"اللاتفية",filter_lang_mi:"الماورية",filter_lang_mk:"المقدونية",filter_lang_mn:"المنغولية",filter_lang_mt:"المالطية",filter_lang_ne:"النيبالية",filter_lang_nl:"الهولندية",filter_lang_no:"النرويجية",filter_lang_pa:"البنجابية",filter_lang_pl:"البولندية",filter_lang_ps:"البشتوية",filter_lang_pt:"البرتغالية",filter_lang_ro:"الرومانية",filter_lang_ru:"الروسية",filter_lang_si:"السنهالية",filter_lang_sk:"السلوفاكية",filter_lang_sl:"السلوفينية",filter_lang_sm:"الساموية",filter_lang_so:"الصومالية",filter_lang_sq:"الألبانية",filter_lang_sr:"الصربية",filter_lang_sv:"السويدية",filter_lang_sw:"السواحيلية",filter_lang_ta:"التاميلية",filter_lang_tg:"الطاجيكية",filter_lang_th:"التايلاندية",filter_lang_tk:"التركمانية",filter_lang_tr:"التركية",filter_lang_tt:"التتارية",filter_lang_ur:"الأردية",filter_lang_uk:"الأوكرانية",filter_lang_uz:"الأوزبكية",filter_lang_vi:"الفيتنامية",filter_lang_yi:"اليديشية",filter_lang_zh:"الصينية",filter_genre_ac:"أكشن",filter_genre_ad:"مغامرات",filter_genre_mv:"رسوم متحركة",filter_genre_cm:"كوميديا",filter_genre_cr:"جريمة",filter_genre_dc:"وثائقي",filter_genre_dr:"دراما",filter_genre_fm:"عائلي",filter_genre_fe:"فانتازيا",filter_genre_hi:"تاريخي",filter_genre_ho:"رعب",filter_genre_mu:"موسيقى",filter_genre_de:"غموض",filter_genre_md:"ميلودراما",filter_genre_fa:"خيال علمي",filter_genre_tv:"فيلم تلفزيوني",filter_genre_tr:"إثارة",filter_genre_mi:"حربي",filter_genre_ve:"ويسترن",filter_genre_aa:"أكشن ومغامرات",filter_genre_ch:"أطفال",filter_genre_nw:"أخبار",filter_genre_rs:"تلفزيون الواقع",filter_genre_hf:"خيال علمي وفانتازيا",filter_genre_op:"مسلسل درامي طويل",filter_genre_tc:"برنامج حواري",filter_genre_mp:"حرب وسياسة",filter_keyword_sequel:"جزء ثانٍ",filter_keyword_based_comic:"مقتبس من قصص مصورة",filter_keyword_space:"الفضاء",filter_keyword_survival:"البقاء",filter_keyword_zombie:"زومبي",filter_keyword_school:"مدرسة",filter_keyword_revenge:"انتقام",filter_keyword_detective:"محقق",filter_keyword_robots:"روبوتات",filter_keyword_vampires:"مصاصو دماء",filter_keyword_aliens:"كائنات فضائية",filter_keyword_police:"شرطة",filter_keyword_reincarnation:"تقمص",filter_keyword_spy:"تجسس",filter_keyword_disaster:"كارثة",filter_keyword_christmas:"عيد الميلاد",empty_title:"فارغ",empty_text:"لا نتائج لهذا الفلتر، حدّده أكثر.",empty_title_two:"فارغ هنا",empty_text_two:"القائمة فارغة حالياً.",empty_subscribes_title:"اشتراكاتك في الدبلجات",empty_subscribes_text:"اشترك في الدبلجة المفضلة وسنخبرك عند صدور حلقة جديدة.",empty_history_title:"سجل مشاهدتك",empty_history_text:"سيظهر سجل مشاهدتك هنا.",empty_bookmark_title:"مفضلتك",empty_bookmark_text:"أضف الأفلام والمسلسلات التي تعجبك إلى المفضلة لتجدها هنا بسرعة.",empty_mytorrents_title:"تورنتاتك",empty_mytorrents_text:"ستظهر هنا التورنتات التي حمّلتها عبر TorrServer.",back_to_card:"رجوع إلى البطاقة",menu_main:"الرئيسية",menu_movies:"أفلام",menu_tv:"مسلسلات",menu_catalog:"الكتالوج",menu_filter:"فلتر",menu_collections:"مجموعات",menu_relises:"الإصدارات",menu_anime:"أنيمي",menu_bookmark:"المفضلة",menu_like:"يعجبني",menu_time:"لاحقاً",menu_history:"السجل",menu_timeline:"الجدول",menu_torrents:"التورنت",menu_settings:"الإعدادات",menu_about:"معلومات",menu_console:"الكونسول",console_subtitle:"سجل عمل التطبيق",console_all:"كل الأحداث",console_errors:"الأخطاء",console_warnings:"التحذيرات",console_total:"مجموع السجلات",console_send:"إرسال إلى المطورين",console_clear:"مسح",console_close:"إغلاق",console_new_records:"سجلات جديدة",console_new_back:"ارجع إلى أعلى القائمة",console_hint:"يسار-يمين للتنقل بين القوائم، «OK» لفتح السجل كاملاً، «رجوع» للخروج",console_empty:"لا سجلات",console_open_url:"فتح الرابط",menu_multmovie:"رسوم متحركة",menu_multtv:"مسلسلات رسوم متحركة",menu_feed:"الموجز",lampa_movie_title:"سينما Lampa",lampa_movie_descr:"تابع الجديد على هاتفك. <br>تلغرام: <b>@lampa_movie</b>",plugins_catalog_work:"ملحقات تعمل",plugins_catalog_work_descr:"ملحقات تعمل فعلاً في Lampa.",plugins_catalog_popular:"ملحقات شائعة بين المستخدمين",plugins_catalog_popular_descr:"التثبيت من مصادر مجهولة قد يسبب خللاً في التطبيق.",plugins_online:"المشاهدة عبر الإنترنت",plugins_check_fail:"تعذّر التحقق من عمل الملحق. هذا لا يعني أنه لا يعمل. أعد تشغيل التطبيق لمعرفة إن كان يُحمّل.",plugins_need_reload:"يجب إعادة تشغيل التطبيق لتطبيق الملحق.",plugins_install:"تثبيت",plugins_install_ready:"هذا الملحق مثبّت بالفعل.",plugins_installed:"التثبيتات",plugins_load_from:"محمّل من CUB",plugins_ok_for_check:"اضغط (OK) لفحص الملحق",plugins_no_loaded:"عند تشغيل التطبيق تعذّر تحميل بعض الملحقات",plugins_remove:"حذف الملحقات",plugins_add_success:"تم ربط الملحق بنجاح",time_viewed:"شوهد",time_from:"من",time_reset:"إعادة ضبط وقت المشاهدة",settings_clear_cache:"تم مسح الذاكرة والبيانات",settings_clear_cache_only:"تم مسح الذاكرة المؤقتة",settings_user_links:"رابط مخصص",settings_for_local:"لـ TorrServer المحلي",settings_add:"إضافة",settings_remove:"حذف",settings_this_value:"القيمة الحالية",settings_added:"أضيف",settings_removed:"حُذف",settings_reset:"إعادة ضبط الإعدادات",settings_param_player_inner:"مدمج",settings_param_player_outside:"خارجي",settings_param_player_inner_tvos:"مدمج",settings_param_yes:"نعم",settings_param_no:"لا",settings_param_interface_size_small:"أصغر",settings_param_interface_size_normal:"عادي",settings_param_interface_size_bigger:"أكبر",settings_param_poster_quality_low:"منخفضة",settings_param_poster_quality_average:"متوسطة",settings_param_poster_quality_high:"عالية",settings_param_parse_directly:"مباشرة",settings_param_parse_api:"عبر API الموقع",settings_param_background_complex:"معقّدة",settings_param_background_simple:"بسيطة",settings_param_background_image:"صورة",settings_param_link_use_one:"الرئيسي",settings_param_link_use_two:"الإضافي",settings_param_link_use_both:"الاثنان",settings_param_subtitles_size_small:"صغير",settings_param_subtitles_size_normal:"عادي",settings_param_subtitles_size_bigger:"كبير",settings_param_screensaver_nature:"الطبيعة",settings_param_torrent_lang_orig:"الأصل",settings_param_player_timecode_again:"البدء من البداية",settings_param_player_timecode_continue:"المتابعة",settings_param_player_timecode_ask:"السؤال",settings_param_player_scale_method:"الحساب",settings_param_player_hls_app:"النظام",settings_param_player_hls_js:"البرنامج",settings_param_card_view_load:"التحميل التدريجي",settings_param_card_view_all:"عرض الكل",settings_param_navigation_remote:"الريموت",settings_param_navigation_mouse:"ريموت بفأرة",settings_param_navigation_touch:"اللمس",settings_param_keyboard_lampa:"مدمجة",settings_param_keyboard_system:"النظام",settings_param_card_interface_old:"القديم",settings_param_card_interface_new:"الجديد",settings_param_glass_easy:"شفاف",settings_param_glass_medium:"شبه شفاف",settings_param_glass_blacked:"معتم",settings_param_jackett_interview_all:"الكل",settings_param_jackett_interview_healthy:"المتاح فقط",settings_parser_jackett_interview:"استعلام المتتبعات",helper_keyboard:"بعد إدخال القيمة اضغط «رجوع» للحفظ",helper_torrents:"اضغط مطولاً على (OK) لإظهار قائمة الخيارات",helper_cleared:"تم، ستظهر التلميحات من جديد.",helper_torrents_view:"لإعادة ضبط وقت المشاهدة وإظهار القائمة اضغط مطولاً على (OK)",fav_sync_title:"مزامنة المفضلة",fav_sync_text:"مفضلتك معك دائماً. فعّل المزامنة وشاهدها على أي جهاز. <br><br>سجّل في موقع {site}، أنشئ ملفاً شخصياً ثم سجّل الدخول في التطبيق.",fav_sync_site:"الموقع",fav_remove_title:"حذف من السجل",fav_remove_descr:"حذف البطاقة المحددة",fav_clear_title:"مسح السجل",fav_clear_confirm:"سيُمسح سجل المشاهدة. هل تريد مسحه؟",fav_clear_descr:"حذف كل البطاقات من السجل",fav_clear_restore:"يمكنك استعادة السجل خلال {days} يوماً.",fav_restore_title:"استعادة السجل",fav_restore_descr:"إرجاع السجل الممسوح في آخر {days} يوماً",fav_restore_confirm:"إرجاع سجل المشاهدة الممسوح؟ الاستعادة متاحة حتى {date}.",fav_restore_done:"تمت استعادة السجل",fav_restore_empty:"لا سجل ممسوح في آخر {days} يوماً",fav_restore_account:"استعادة السجل متاحة مع حساب CUB",fav_restore_error:"تعذّرت استعادة السجل. جرّب لاحقاً",fav_clear_label_title:"مسح العلامات",fav_clear_label_descr:"مسح علامات المشاهدة",fav_clear_time_title:"مسح أوقات المشاهدة",fav_clear_time_descr:"مسح كل أوقات المشاهدة",fav_label_cleared:"تم مسح العلامات",fav_time_cleared:"تم مسح أوقات المشاهدة",timetable_empty:"سيظهر هنا موعد صدور الحلقات الجديدة",player_quality:"الجودة",player_flow:"البث",player_tracks:"المسارات الصوتية",player_audio_original:"الأصل",player_audio_external_error:"تعذّر تشغيل المسار الصوتي الخارجي: الجهاز لا يدعم صيغته",player_playback_info:"معلومات التشغيل",playback_info_stream:"بث TorrServer",playback_info_transcode:"التحويل",playback_info_direct:"عادي",playback_info_output:"بث HLS",playback_info_file:"ملف",playback_info_container:"الحاوية",playback_info_duration:"المدة",playback_info_video:"فيديو",playback_info_audio:"صوت",playback_info_subs:"الترجمة",playback_info_codec:"الترميز",playback_info_resolution:"الدقة",playback_info_color:"اللون",playback_info_average:"متوسط الملف",playback_info_kbps:"كيلوبت/ث",playback_info_track:"المسار",playback_info_embedded:"مدمجة (في ملف الفيديو)",playback_info_external_api:"خارجية (TorrServer /subs)",playback_info_external_name:"خارجية (ملفات التورنت، حسب الاسم)",playback_info_hint:"أعلى/أسفل للتمرير، رجوع للإغلاق",playback_info_nodata:"لا بيانات عن التشغيل",playback_info_noprobe:"معلومات المسارات غير متاحة: الخادم لا يحتوي ffprobe أو gstreamer",playback_info_speed:"سرعة التحميل",playback_info_avg:"متوسطة",playback_info_max:"قصوى",player_disabled:"معطّل",player_unknown:"غير معروف",player_subs:"الترجمة",player_size_default_title:"الافتراضي",player_size_default_descr:"حجم الفيديو الافتراضي",player_size_cover_title:"توسيع",player_size_cover_descr:"يوسّع الفيديو إلى ملء الشاشة",player_size_fill_title:"ملء",player_size_fill_descr:"ملاءمة الفيديو للشاشة",player_size_s115_title:"تكبير 115%",player_size_s115_descr:"تكبير الفيديو 115%",player_size_s130_title:"تكبير 130%",player_size_s130_descr:"تكبير الفيديو 130%",player_size_v115_title:"عمودي 115%",player_size_v115_descr:"تكبير الفيديو عمودياً 115%",player_size_v130_title:"عمودي 130%",player_size_v130_descr:"تكبير الفيديو عمودياً 130%",player_video_size:"حجم الفيديو",player_playlist:"قائمة التشغيل",player_error_one:"تعذّر فك ترميز الفيديو",player_error_two:"الفيديو غير موجود أو تالف",player_start_from:"متابعة المشاهدة من",player_not_found:"المشغل غير موجود",player_lauch:"تشغيل المشغل",player_speed_default_title:"عادي",player_speed_two_descr:"التشغيل بدون صوت",player_video_speed:"سرعة التشغيل",player_share_title:"مشاركة",player_share_descr:"تشغيل هذا الفيديو على جهاز آخر",player_normalization_power_title:"قوة التطبيع",player_normalization_smooth_title:"سرعة التطبيع",player_normalization_step_none:"معدومة",player_normalization_step_low:"منخفضة",player_normalization_step_medium:"متوسطة",player_normalization_step_hight:"عالية",player_normalization:"التطبيع",player_normalization_type_title:"نوع التطبيع",player_normalization_type_all:"الكل",player_normalization_type_up:"الرفع فقط",player_normalization_type_down:"الخفض فقط",player_normalization_preset_title:"الوضع",player_normalization_preset_normal:"عادي",player_normalization_preset_normal_descr:"يوازن الصوت: يخفض العالي ويرفع المنخفض",player_normalization_preset_voice:"خفض الأصوات",player_normalization_preset_voice_descr:"الأصوات والدبلجة أخفض، والموسيقى والمحيط أعلى. يعمل على الستيريو إذا كان الصوت في الوسط",player_normalization_voice_title:"قوة خفض الصوت",player_normalization_preset_loud:"خفض الأصوات العالية",player_normalization_preset_loud_descr:"الانفجارات والموسيقى العالية أخفض، والحوار كما هو، للمشاهدة ليلاً",player_normalization_loud_title:"قوة خفض الأصوات العالية",player_youtube_no_played:"للأسف هذا الفيديو غير متاح في منطقتك، ربما حُجب أو حُذف.",player_youtube_start_play:'لبدء تشغيل الفيديو اضغط زر "تشغيل"',player_youtube_no_support:"جهازك لا يدعم تشغيل فيديو YouTube، تحقق من اتصال الإنترنت.",player_segments_title:"المقاطع",player_segments_descr:"تخطي المقدمة وأجزاء أخرى من الفيديو",player_segments_ad_title:"الإعلانات المدرجة",player_segments_skip_title:"المقدمة وغيرها",player_segments_value_none:"بدون تخطي",player_segments_value_auto:"تخطي تلقائي",player_segments_value_user:"مخصص",player_segments_skiped:"تم تخطي المقطع",player_segments_skip_now:"تخطي",player_segments_skip_in:"التخطي بعد",player_segments_skip_intro:"تخطي المقدمة",player_segments_next:"الحلقة التالية",player_segments_next_in:"الحلقة التالية بعد",player_pip:"تصغير",player_volume:"الصوت",player_time_end:"ينتهي في",broadcast_open:"فتح البطاقة على جهاز آخر",broadcast_play:"اختر جهاز العرض",card_new_episode:"حلقة جديدة",card_book_remove:"إزالة من المفضلة",card_book_add:"إلى المفضلة",card_book_descr:"شاهدها في قائمة (المفضلة)",card_like_remove:"إزالة من يعجبني",card_like_add:"يعجبني",card_like_descr:"شاهدها في قائمة (يعجبني)",card_wath_remove:"إزالة من لاحقاً",card_wath_add:"مشاهدة لاحقاً",card_wath_descr:"شاهدها في قائمة (لاحقاً)",card_history_remove:"إزالة من السجل",card_history_add:"إلى السجل",card_history_descr:"شاهدها في قائمة (السجل)",keyboard_listen:"تكلّم، أنا أسمع...",keyboard_nomic:"لا وصول إلى الميكروفون",notice_new_quality:"جودة جديدة متاحة",notice_quality:"الجودة",notice_new_episode:"حلقة جديدة",notice_none:"ليس لديك إشعارات بعد، سجّل في موقع <b>{site}</b> لمتابعة الحلقات والإصدارات الجديدة.",notice_in_quality:"بجودة",notice_none_account:"ليس لديك إشعارات بعد، أضف المسلسلات إلى المفضلة وانتظر إشعارات الحلقات الجديدة.",notice_none_system:"حالياً لا توجد لديك إشعارات. سنخبرك بالتأكيد عند وصول إشعارات جديدة.",notice_discuss_reply:"رد على تعليقك",notice_socket_reply:"ردّ على تعليقك في «{title}»",notice_friend_recommend:"توصية صديق",notice_friend_recommend_text:"ينصح بمشاهدة",watch_history_all:"الكل",watch_history_of_total:"{watched} من {total} {episodes}",watch_history_episodes:"حلقة",watch_history_episodes_of:"حلقة",watch_history_seasons:"موسم",watch_history_views:"مشاهدة",watch_history_days:"يوم",watch_history_today:"اليوم",watch_history_yesterday:"أمس",watch_history_season_n:"الموسم {n}",watch_history_seasons_range:"المواسم {from}–{to}",watch_history_episode_n:"الحلقة {n}",watch_history_episodes_range:"الحلقات {from}–{to}",watch_history_open:"فتح",watch_history_done:"مكتملة",watch_history_done_one:"مكتملة",watch_history_now:"الآن",watch_history_ahead:"قادمة",watch_history_finished:"كل الحلقات مشاهدة",watch_history_last_episode:"آخر ما شوهد",watch_history_by_days:"السجل حسب الأيام",watch_history_watched_since:"شوهدت {days}، من {date}",watch_history_view:"مشاهدة",empty_watch_history_title:"لا مشاهدات بعد",empty_watch_history_text:"يُحفظ هنا كل مشاهدة بتاريخها، والمشاهدات المتكررة والحلقات منفصلة. يمكنك إضافة مشاهدة أو تعديلها في موقع CUB في قسم «السجل».",copy_link:"نسخ رابط الفيديو",copy_secuses:"تم نسخ الرابط إلى الحافظة",copy_error:"خطأ أثناء نسخ الرابط",copy_link_buffer:"نسخ الرابط",account_sync_to_profile:"ستُنقل كل المفضلة إلى الملف الشخصي",account_sync_secuses:"تم نقل كل المفضلة بنجاح",settings_cub_sync_timeline_btn:"مزامنة أوقات المشاهدة",settings_cub_sync_timeline_btn_descr:"نقل أوقات المشاهدة إلى حساب CUB",account_sync_timeline_to_profile:"ستُنقل أوقات المشاهدة من هذا الجهاز إلى الملف الشخصي",account_sync_timeline_secuses:"تم نقل أوقات المشاهدة",account_sync_timeline_empty:"لا أوقات مشاهدة على هذا الجهاز",account_profiles:"الملفات الشخصية",account_profiles_empty:"تعذّر الحصول على قائمة الملفات",account_authorized:"مصرّح",account_logged_in:"أنت مسجل الدخول بالحساب",account_login_failed:"لم يتم الدخول",account_login_wait:"في انتظار تسجيل الدخول",account_profile_main:"عام",account_profile_child:"أطفال",account_profile_add:"إضافة ملف شخصي",account_profile_name:"اسم الملف",account_profile_created:"تم إنشاء الملف الشخصي بنجاح",account_profile_limited:"تم بلوغ الحد الأقصى للملفات: {count}",account_profile_info:'يمكنك إدارة الملفات في إعدادات الحساب، انتقل إلى الموقع <span class="account-modal__site">{site}/profiles</span>',account_export_secuses:"تم التصدير بنجاح",account_export_fail:"خطأ أثناء التصدير",account_export_fail_500:"خطأ غير معروف",account_export_fail_610:"استنفدت حد اليوم",account_export_fail_200:"خطأ في قاعدة البيانات، جرّب لاحقاً",account_export_fail_600:"خطأ، تعذّر تحميل الملف",account_export_fail_620:"خطأ، لم يُرسل الملف",account_import_secuses:"تم الاستيراد بنجاح",account_import_fail:"خطأ أثناء الاستيراد",account_imported:"مستورد",account_reload_after:"إعادة التشغيل خلال 5 ثوان",account_create:'افتح إمكانات أكثر مع حساب CUB. سجّل في الموقع <span class="account-modal__site">{site}</span> واحصل على مزامنة المفضلة وأوقات المشاهدة وغيرها من ميزات حساب CUB.',account_premium:'اكتشف آفاقاً جديدة مع حساب CUB Premium! استمتع بحدود أعلى وميزات أغنى. انتقل إلى <span class="account-modal__site">{site}/premium</span> واعرف المزيد عن مزايا الحساب المميز.',account_premium_more:"المزيد عن CUB Premium",account_limited:'بلغت الحد الأقصى. ارفع الحد مع حساب CUB Premium. التفاصيل على <span class="account-modal__site">{site}/premium</span>',account_premium_include_1:"زيادة عدد المفضلة",account_premium_include_2:"توسيع سجل المشاهدة",account_premium_include_3:"زيادة أوقات المشاهدة",account_premium_include_4:"عدد الملفات الشخصية للحساب",account_premium_include_5:"الإشعارات",account_premium_include_6:"مزامنة البيانات",account_premium_include_text_1:"مفضلة أكبر تعني إمكانات أكثر! احفظ أفلامك ومسلسلاتك المفضلة، وأنشئ قوائم مشاهدة، واستمتع في أي وقت.",account_premium_include_text_2:"وسّع سجل المشاهدة في التطبيق وتابع ما شاهدته. اعثر على أفلامك ومسلسلاتك المفضلة وأعد مشاهدتها بسهولة.",account_premium_include_text_3:"لا تخشَ فقدان أي مشهد مهم! زد عدد أوقات المشاهدة في التطبيق وتابع بسهولة موضع توقفك في أفلامك ومسلسلاتك المفضلة.",account_premium_include_text_4:"احصل على حرية أكبر مع الوصول المميز! زد عدد الملفات الشخصية في حسابك واسمح لأصدقائك وأقاربك بمشاركة الأفلام والمسلسلات معك. بلا قيود، استمتع بالمشاهدة مع من تحب.",account_premium_include_text_5:"لا تفوّت أي حلقة أو دبلجة جديدة! تصلك الإشعارات في وقتها وكن على علم بكل الجديد. زد متعة السينما معنا واستقبل إشعارات الحلقات والدبلجات الجديدة على هاتفك.",account_premium_include_text_6:"زامن بياناتك بين أجهزتك مع الوصول المميز! لا حاجة للبحث عن آخر حلقة توقفت عندها. مع حسابنا المميز يمكنك مزامنة بياناتك بين الأجهزة ومتابعة المشاهدة من حيث توقفت على أي جهاز فيه التطبيق.",account_code_enter:"أدخل الرمز المكوّن من ستة أرقام",account_code_error:"ربما أدخلت رمزاً خاطئاً أو منتهي الصلاحية",account_code_wrong:"ربما الصيغة غير صحيحة",account_code_where:'انتقل إلى الموقع <span class="account-add-device__site">{site}/add</span> وأدخل الرمز الظاهر هناك.',account_code_input:"إدخال الرمز",account_qr_premium:"امسح رمز QR لمعرفة المزيد عن CUB Premium",account_qr_code:"امسح رمز QR للحصول على رمز إضافة الجهاز",account_qr_create:"امسح رمز QR لإنشاء حساب",account_add_device_title:"إضافة جهاز",account_add_device_text:'انتقل إلى الرابط <span class="account-modal__site">{site}/add</span> للحصول على رمز إضافة الجهاز.',account_device_code_text:'افتح على هاتفك أو حاسوبك <span class="account-modal__site">{site}/activate</span> وأدخل الرمز:',account_device_code_qr:"أو امسح رمز QR وسيُملأ الرمز تلقائياً",account_device_code_wait:"في انتظار التأكيد على الموقع…",account_device_code_denied:"رُفض الدخول على الموقع، ويظهر رمز جديد",account_device_code_open:"فتح الموقع",account_device_code_manual:"إدخال الرمز من الموقع",account_none_title:"ليس لديك حساب بعد؟",account_none_include_1:"المفضلة وسجل المشاهدة في السحابة",account_none_include_2:"مزامنة بين الأجهزة",account_none_include_3:"إشعارات الحلقات والإصدارات الجديدة",account_none_include_4:"إنشاء عدة ملفات شخصية في حساب واحد",account_discuss_add_qr:"امسح رمز QR",account_discuss_add_title:"تريد ترك تعليق؟",account_discuss_add_text:"امسح رمز QR للانتقال إلى التطبيق وإضافة تعليق على هذا الفيلم أو المسلسل. <br><br> - خذ هاتفك أو جهازك اللوحي <br> - افتح الكاميرا <br> - وجّهها إلى رمز QR <br> - اتبع الرابط الذي سيظهر على الشاشة",account_discuss_added:"شكراً على تعليقك!",account_discuss_added_ready:"لقد تركت تعليقاً على هذا المحتوى بالفعل.",network_noconnect:"لا اتصال بالشبكة",network_404:"الصفحة المطلوبة غير موجودة. [404]",network_401:"فشلت المصادقة",network_500:"خطأ داخلي في الخادم. [500]",network_parsererror:"فشل تحليل JSON المطلوب.",network_timeout:"انتهت مهلة الطلب.",network_abort:"تم إلغاء الطلب.",network_error:"خطأ غير معروف",size_zero:"0 بايت",size_byte:"بايت",size_kb:"ك.ب",size_mb:"م.ب",size_gb:"غ.ب",size_tb:"ت.ب",size_pp:"ب.ب",speed_bit:"بت/ث",speed_kb:"كيلوبت/ث",speed_mb:"ميغابت/ث",speed_gb:"غيغابت/ث",speed_tb:"تيرابت/ث",speed_pp:"بيتابت/ث",month_1:"يناير",month_2:"فبراير",month_3:"مارس",month_4:"أبريل",month_5:"مايو",month_6:"يونيو",month_7:"يوليو",month_8:"أغسطس",month_9:"سبتمبر",month_10:"أكتوبر",month_11:"نوفمبر",month_12:"ديسمبر",day_1:"الاثنين",day_2:"الثلاثاء",day_3:"الأربعاء",day_4:"الخميس",day_5:"الجمعة",day_6:"السبت",day_7:"الأحد",month_1_e:"يناير",month_2_e:"فبراير",month_3_e:"مارس",month_4_e:"أبريل",month_5_e:"مايو",month_6_e:"يونيو",month_7_e:"يوليو",month_8_e:"أغسطس",month_9_e:"سبتمبر",month_10_e:"أكتوبر",month_11_e:"نوفمبر",month_12_e:"ديسمبر",week_1:"اثن",week_2:"ثلا",week_3:"أرب",week_4:"خمي",week_5:"جمع",week_6:"سبت",week_7:"أحد",time_h:"س",time_m:"د",time_s:"ث",extensions_enable:"تفعيل",extensions_disable:"تعطيل",extensions_check:"فحص الحالة",extensions_install:"تثبيت",extensions_info:"معلومات",extensions_edit:"تعديل",extensions_change_name:"تغيير الاسم",extensions_change_link:"تغيير الرابط",extensions_remove:"حذف",extensions_set_name:"أدخل اسم الملحق",extensions_set_url:"أدخل عنوان الملحق",extensions_ready:"هذا الملحق مثبّت بالفعل",extensions_no_info:"بلا معلومات",extensions_no_name:"بلا اسم",extensions_worked:"يعمل",extensions_no_plugin:"غير مؤكد",extensions_add:"إضافة ملحق",extensions_from_memory:"المثبتة في الذاكرة",extensions_from_cub:"المثبتة من CUB",extensions_from_popular:"ملحقات شائعة",extensions_from_lib:"مكتبة الملحقات",extensions_from_connected:"الملحقات المتصلة",extensions_hpu_best:"الشائعة",extensions_hpu_recomend:"ننصح بها",extensions_hpu_theme:"السمات",extensions_hpu_screensaver:"شاشة التوقف",extensions_hpu_video:"فيديو",extensions_hpu_control:"التحكم",extensions_hpu_other:"متنوع",extensions_price_free:"مجاني",extensions_price_shareware:"مجاني جزئياً",extensions_price_paid:"مدفوع",full_add_source:"إضافة مصدر",full_watch_kinopoisk:"المشاهدة على Kinopoisk",extensions_hpu_:"أخرى",speedtest_connect:"الاتصال",speedtest_test:"جار الاختبار",speedtest_ready:"جاهز",speedtest_button:"اختبار السرعة",change_source_on_cub:"تغيير المصدر إلى CUB",tv_status_returning_series:"مستمر",tv_status_planned:"مخطط",tv_status_in_production:"قيد الإنتاج",tv_status_ended:"منتهي",tv_status_canceled:"ملغى",tv_status_pilot:"حلقة تجريبية",tv_status_released:"صادر",tv_status_rumored:"شائعات",tv_status_post_production:"قريباً",input_detection_touch:"تريد التبديل إلى التحكم باللمس؟",input_detection_mouse:"تريد التبديل إلى التحكم بالفأرة؟",input_detection_remote:"تريد التبديل إلى التحكم بالريموت؟",https_text:"تستخدم بروتوكول HTTPS، وLampa لا يعمل معه بشكل صحيح. ليعمل التطبيق بشكل سليم استخدم عنواناً ببروتوكول HTTP",premiere_author_recomend_1:"اطلب بيتزا واستعد للحماس.",premiere_author_recomend_2:"الحفلة بدأت للتو.",premiere_author_recomend_3:"استعد للأدرينالين.",premiere_author_recomend_4:"مستعد لأمسية لا تُنسى؟",premiere_author_recomend_5:"أنصح بمشاهدته.",premiere_title:"العرض الأول",termsofuse_t_01:"قواعد الاستخدام",termsofuse_t_02:"Lampa أداة مريحة للتعرف على جديد السينما، من أفلام ومسلسلات ورسوم متحركة وغيرها. تُؤخذ معلومات الأفلام من مصدر مفتوح هو موقع themoviedb.org",termsofuse_t_03:"المحتوى",termsofuse_t_04:"يستخدم Lampa واجهة API من كتالوج themoviedb.org للحصول على معلومات الأفلام والمسلسلات، ولمشاهدة الملفات المرتبطة بها كالملصقات والمقاطع الدعائية وغيرها.",termsofuse_t_05:"تتيح واجهة API من themoviedb.org للتطبيق الوصول إلى قاعدة بيانات الأفلام والمسلسلات، مع إمكانية البحث في الملفات وعرض معلوماتها.",termsofuse_t_06:"يتم التفاعل بين Lampa وthemoviedb.org عبر طلبات API تُرسل من التطبيق إلى خوادم themoviedb.org لجلب المعلومات والملفات. يعالج themoviedb.org الطلبات ويعيد البيانات المطلوبة إلى التطبيق.",termsofuse_t_07:"وهكذا، وبفضل واجهة API من themoviedb.org، يتيح Lampa للمستخدمين الوصول إلى قاعدة بيانات واسعة من الأفلام والمسلسلات، مع احترام شروط الاستخدام والقيود التي يفرضها صاحب الحقوق.",termsofuse_t_08:"الملحقات",termsofuse_t_09:"الملحقات أداة قوية توفرها Lampa، تتيح للمستخدمين توسيع إمكاناته وإضافة وظائف وتغيير المحتوى حسب حاجاتهم.",termsofuse_t_10:"لكن يجب التنبيه إلى أن المستخدمين يثبتون الملحقات على مسؤوليتهم. كل النتائج الناشئة عن استخدام الملحقات تقع على المستخدم. ننصح بالحذر عند تثبيت الملحقات واستخدامها، وتقييم موثوقيتها وسلامتها بعناية.",termsofuse_t_11:"انتهاكات حقوق النشر",termsofuse_t_12:"إذا وجدت انتهاكاً لحقوق النشر في Lampa فتواصل مع المطورين عبر قسم الاتصال في التطبيق. لكن يجب الانتباه إلى أن Lampa يستخدم واجهة API من كتالوج themoviedb.org الذي يوفر وصولاً مفتوحاً لمعلومات الأفلام والمسلسلات. هذا يعني أن المعلومات المعروضة في Lampa متاحة للعموم ولا تنتهك حقوق النشر.",termsofuse_t_13:"إن كنت ترى أن في Lampa محتوى ينتهك حقوق النشر فتواصل مع صاحب حقوق ذلك المحتوى لطلب حذفه من صفحات themoviedb.org. ومن جهتها يمكن Lampa حذف المحتوى عند تلقي إشعار مناسب بانتهاك حقوق النشر.",install_app_apk_title:"كيف تثبت Lampa على أندرويد",install_app_apk_text:'لاحظنا أنك تستخدم MediaStationX لتشغيل Lampa على أندرويد. ننصحك بتثبيت Lampa كتطبيق APK. هذا يضمن عملاً أكثر استقراراً ووصولاً إلى كل ميزات التطبيق. <br><br>انتقل إلى مجموعة <span class="account-modal__site">@lampa_group</span> في تلغرام لتحميل أحدث نسخة APK وتعليمات التثبيت.',install_app_apk_qr:"امسح رمز QR لتحميل Lampa APK",ad:"إعلان",ad_disable:"بالاشتراك في CUB Premium ستنسى الإعلانات.",ad_plugin:"إعلان من الملحق",ad_after:"إعلان بعد",ad_skip:"تخطي",ad_continue_after:"سيبدأ العرض بعد",discuss_rules_title:"اتبع القواعد واحترم الآخرين، نصنع الراحة معاً!",discuss_rules_rule_1:"لا تستخدم كلمات مكوّنة من أرقام فقط.",discuss_rules_rule_2:"اكتب بلغة واحدة، واستخدم كلمات من 5 أحرف أو أكثر.",discuss_rules_rule_3:"استخدم علامات الترقيم وأنهِ الجمل بنقاط.",discuss_rules_rule_4:"تجنب الرموز غير المفهومة !?#%",discuss_rules_rule_5:"اكتب جملاً كاملة، واستخدم جملة من 5 كلمات أو أكثر.",discuss_rules_rule_6:"لا تستخدم كلمات طويلة جداً.",discuss_rules_rule_7:"حاول ألا تتجاوز 300 حرف.",discuss_voited:"شكراً على تقييمك! صوتك يساعد في تحسين المحتوى.",confirm_open_player:"جهاز آخر يطلب الوصول إلى المشغل. تريد تشغيل الفيديو؟",pincode_use_remote:"استخدم الريموت لإدخال الرمز، بالضغط على الأسهم لاختيار الرقم.",pincode_use_toggle:"اضغط مطولاً على زر OK لتغيير التخطيط.",storage_quota_exceeded:"تم تجاوز حد التخزين. امسح الذاكرة المؤقتة وأعد المحاولة.",ai_search_start_typing:'اسأل مساعد AI عن الأفلام التي تريدها. مثلاً: "أفلام عن الفضاء"',ai_search_limit:"تم تجاوز حد الطلبات. جرّب إعادة الطلب لاحقاً. مع اشتراك CUB Premium ترتفع الحدود ولن تحتاج إلى الانتظار!",ai_subscribe_title:"افتح إمكانات أكثر مع AI",ai_subscribe_descr:"اشترك في CUB Premium وزد عدد طلبات AI. مع AI سنختار لك أفضل الأفلام الممكنة.",dmca_title:"المحتوى محجوب",dmca_descr:"هذه المادة غير متاحة للمشاهدة. حُجبت بطلب من صاحب الحقوق وفق قوانين حقوق النشر.",dmca_title_lgbt:"المحتوى محدود",dmca_descr_lgbt:"المشاهدة غير متاحة في منطقتك لأن المحتوى قد يحتوي مواد LGBT. في بعض الدول قد تكون هذه المواد محظورة أو محدودة.",loading_progress_step_0:"التحضير",loading_progress_step_1:"تحميل اللغات",loading_progress_step_2:"البحث عن مرايا",loading_progress_step_3:"تحضير الملحقات",loading_progress_step_4:"بقي القليل",loading_progress_step_5:"بعد قليل",install_extension_rule_1:"تثبيت ملحق من طرف ثالث",install_extension_rule_2:"الملحقات يصنعها مطورون مستقلون، وLAMPA لا تفحص محتواها. بتثبيتها توافق على ما يلي:",install_extension_rule_3:"- بعض الملحقات قد تطلب الوصول إلى بياناتك أو تتعامل مع مصادر غير موثوقة.",install_extension_rule_4:"- إذا كان الملحق الذي تثبته ينتهك حقوق النشر أو قوانين أخرى فالمسؤولية الكاملة عن استخدامه عليك.",install_extension_rule_5:"- ثبّت الملحقات من مصادر موثوقة فقط. إن شككت في سلامة الملحق أو قانونيته فالأفضل ألا تثبته.",install_extension_rule_6:"LAMPA لا تدعم الملحقات المرتبطة بمحتوى القرصنة ولا توافق عليها.",install_extension_rule_7:"بالمتابعة أنت تؤكد أنك تفهم هذه المخاطر.",terminal_title:"الطرفية",terminal_no_access:"بلا وصول",terminal_confirm:"السماح",terminal_deny:"منع",terminal_update:"تحديث",terminal_code:"رمز الوصول",terminal_text:'أنت تطلب الوصول إلى الطرفية. يمكن للمطورين الوصول إلى جهازك والتحكم فيه. قد يكون هذا مفيداً للتشخيص وحل المشاكل، لكنه قد يمثل خطراً أمنياً. تأكد أنك تثق بالمطورين قبل منح الوصول. <br><br>يمكنك في أي وقت إيقاف هذه الميزة بالضغط على زر "منع".',developer_param_enabled:"وضع المطور",developer_param_nopremium:"تعطيل CUB Premium",developer_param_nodemo:"تعطيل الوضع التجريبي",developer_param_ads:"إظهار الإعلانات",developer_param_fps:"إظهار FPS",developer_trigger_help_1:"كدت تخمّن :)",developer_trigger_help_2:"قليلاً بعد :)",developer_trigger_help_3:"هل تريد فعلاً دخول وضع المطور؟",developer_trigger_help_4:"تم تفعيل وضع المطور",remote_helper_long:"اضغط مطولاً على (OK) لإظهار القائمة",no_watch_history:"لا سجل مشاهدة",adult_content_title:"محتوى للبالغين",adult_content_text_warning:"قد يحتوي المحتوى على مواد للبالغين قد لا تناسب بعض المشاهدين.",adult_content_text_modal:"هذا الفيلم أو المسلسل موسوم بأنه يحتوي محتوى للبالغين. لمشاهدة هذه المادة يجب أن يكون عمرك 18 سنة أو أكثر. يرجى تأكيد بلوغك السن القانونية للمتابعة.",adult_content_confirm:"عمري 18 سنة أو أكثر",adult_content_deny:"عمري أقل من 18 سنة",inner_player_disclaimer_title:"تنبيه المشغل",inner_player_disclaimer_text:"أفهم أنني أشغّل مشغلاً بدعم غير كامل، وأفهم أن ذلك قد يسبب سلوكاً غير معتاد في الجهاز. الأفضل الانتقال إلى مشغلات عائلة tvOS أو بدائل أخرى.",inner_player_disclaimer_change_player:"تغيير المشغل",inner_player_torrent_disclaimer_title:"مشغل مدمج بدون تحويل",inner_player_torrent_disclaimer_text:"التحويل على TorrServer معطّل أو غير متاح. المشغل المدمج سيشغّل فقط الصيغ والترميزات التي يدعمها WebView هذا الجهاز: بعض الفيديو (مثل HEVC) أو الصوت (AC3، DTS) قد لا يعمل. فعّل «التحويل» في إعدادات TorrServer أو اختر مشغلاً خارجياً.",inner_player_torrent_disclaimer_dont_ask:"نعم، لا تسأل مجدداً",remote_configuration_settings_title:"الإعداد عن بُعد",remote_configuration_registration_text:"يمنح الإعداد عن بُعد وصولاً مؤقتاً إلى تطبيقك، فيمكن لتطبيق آخر تثبيت ملحقات وضبط الإعدادات.",remote_configuration_waite_text:"يمكنك الآن تمرير هذا الرمز إلى تطبيق آخر لمنحه الوصول إلى الإعدادات.",remote_configuration_open_button:"فتح الوصول",remote_configuration_code_life:"الرمز صالح",remote_configuration_notice_nocode:"تعذّر فتح الوصول",player_ai_agent_info:"تريد معرفة المزيد عن الفيديو؟ اسأل مساعد AI وسيعطيك مخطط الأمزجة وملخص القصة واللحظات الممتعة.",player_ai_agent_ask_plot:"ملخص القصة",player_ai_agent_ask_moods:"عرض المخطط",player_ai_agent_ask_highlights:"لحظات ممتعة",player_ai_agent_ask:"اسأل",player_ai_agent_processing:"جار التحليل...",player_ai_agent_no_data:"لا بيانات للعرض.",player_ai_agent_no_analysis:"تعذّر تحليل الفيديو.",player_ai_agent_quota:"تم تجاوز حد الطلبات. جرّب لاحقاً.",player_ai_agent_working:"ما زلت أعمل عليه...",friends_title:"الأصدقاء",friends_requests:"طلبات الصداقة",friends_add:"إضافة صديق",friends_add_text:'افتح على هاتفك أو حاسوبك <span class="account-modal__site">{site}/friends</span>، وابحث عن صديق باسمه أو أرسل له دعوة. عندما يقبل صديقك الطلب سيظهر في هذه القائمة.',friends_add_qr:"امسح رمز QR لفتح صفحة الأصدقاء",friends_notice_pending:"طلبات صداقة جديدة: {count}",friends_notice_request:"{name} يريد إضافتك صديقاً",friends_notice_accept:"{name} قبل طلب صداقتك",friends_notice_invite:"{name} قبل دعوتك للصداقة",friends_notice_recommend:"{name} ينصح بمشاهدة «{title}»",friends_now_watching:"يشاهد الآن",friends_opened:"مفتوح للصديق",friends_opened_none:"لم تفتح شيئاً بعد",friends_since:"صديق منذ {date}",friends_tab_feed:"الموجز",friends_tab_bookmarks:"المفضلة",friends_tab_history:"السجل",friends_perm_recommends:"التوصيات",friends_perm_stats:"الإحصاءات",friends_closed:"{name} لم يفتح هذا القسم",friends_closed_text:"الأقسام يفتحها الصديق نفسه في صفحة «الأصدقاء» ضمن الأذونات.",friends_empty_feed:"لا أحداث في آخر 90 يوماً",friends_empty_bookmarks:"لا مفضلة بعد",friends_empty_history:"السجل فارغ",friends_feed_watched:"شاهد",friends_feed_like:"أضاف إلى يعجبني",friends_feed_bookmark:"أضاف إلى المفضلة",friends_feed_comment:"علّق",friends_feed_collection:"نشر مجموعة",friends_feed_collection_meta:"مجموعة",friends_feed_movie:"فيلم",friends_feed_tv:"مسلسل",friends_feed_episodes:"حلقات: {count}",friends_watching:"يشاهد «{title}»",friends_online:"في التطبيق",friends_last_seen:"كان منذ {time}",friends_last_seen_now:"كان الآن",friends_minutes:"دقيقة",friends_hours:"ساعة",friends_days:"يوم",friends_wants:"يريد إضافتك صديقاً",friends_accept:"قبول",friends_decline:"رفض",friends_empty:"لا أصدقاء بعد",friends_empty_text:"أضف أصدقاء على موقع CUB، وسيظهر هنا من هو في التطبيق وماذا يشاهد",friends_recommend_movie:"نصيحة فيلم للأصدقاء",friends_recommend_tv:"نصيحة مسلسل للأصدقاء",friends_recommend_title_movie:"نصيحة فيلم",friends_recommend_title_tv:"نصيحة مسلسل",friends_recommend_all:"نصيحة لكل الأصدقاء",friends_recommend_choose:"اختر الأصدقاء",friends_recommend_selected:"المحدد: {count}",friends_recommend_send:"نصيحة",friends_recommend_none:"اختر صديقاً واحداً على الأقل",friends_recommend_disabled:"لا يقبل النصائح",friends_recommend_sent_one:"أُرسلت النصيحة",friends_recommend_sent:"أُرسلت النصائح: {count}",friends_recommend_skipped:"لم تُرسل: {list}",friends_recommend_reason_disabled:"لا يقبل النصائح",friends_recommend_reason_repeat:"تلقى هذه النصيحة خلال 30 يوماً",friends_recommend_reason_not_friend:"ليس في أصدقائك",friends_count:"صديق",content_rows_order:"ترتيب القنوات في الرئيسية",content_rows_order_empty:"افتح الرئيسية أولاً لترى قنواتها",content_rows_order_saved:"تم حفظ ترتيب القنوات"};Lampa.Lang.addCodes({ar:"العربية"}),Lampa.Lang.AddTranslation("ar",e);try{var _=0;for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&_++;console.log("Lampa-AR","Arabic registered, keys:",_)}catch(e){}}}();
/*=p:fix=*/
/*!
 * Lampa Arabic fix (ES5): no on-screen diagnostics box, real Arabic font everywhere.
 * The subtitle plugin still builds its top-left box in memory; this keeps it off
 * the screen and removes it whenever it appears.
 */
!function(){"use strict";var e="ar-fix-style";function t(){try{var e=document.getElementById("arabic-subs-diag");e&&e.parentNode&&e.parentNode.removeChild(e)}catch(e){}}function a(){try{if(document.getElementById(e))return;var t=document.createElement("style");t.id=e,t.type="text/css";t.appendChild(document.createTextNode('#arabic-subs-diag{display:none !important;visibility:hidden !important;}html,body,body *{font-family:"LampaArabicSubs","Segoe UI","SegoeUI",Roboto,Arial,sans-serif !important;}')),(document.head||document.getElementsByTagName("head")[0]).appendChild(t)}catch(e){}}if(a(),t(),setInterval(t,1500),window.Lampa&&Lampa.Listener&&Lampa.Listener.follow)try{Lampa.Listener.follow("app",function(e){e&&"ready"===e.type&&(a(),t())})}catch(e){}}();