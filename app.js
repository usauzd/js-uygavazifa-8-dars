// function matn(son1, son2 = 0) {
//   console.log(son1 + son2);
// }
// const sayHello = function () {
//   console.log("hello");
// };
// const salom = () => {
//   console.log("arrow function");
// };
//
// matn(200, 4000);
// sayHello();
// salom();
// let hisob = 0;
// const vaqt = (son1, son2 = 0) => {
//   if (son1 && son2 > 0) {
//     hisob = son1 * 60 + son2 * 60;
//     return hisob;
//   }
// };
// console.log(vaqt());
//
// Funksiya butun son qabul qiladi. Funksiya ushbu butun
// sondan keyingi sonni qaytarsin.
//
// function nextInteger(int) {
//   return int + 1;
// }
// console.log(nextInteger(-7));
//
// Funskiya uchburchakning asosi va balandligini qabul qiladi.
// Funksiya uchburchakning yuzini hisoblab qaytarsin. Uchburchak
// yuzini topish formulasi: S = (asos * balandlik) / 2
//
// function uchburchakYuzi(asos, balandlik) {
//   let s = (asos * balandlik) / 2;
//   return s;
// }
// console.log(uchburchakYuzi(3, 2));
//
// 5.Funksiya yoshni yil ko’rinishida qabul qiladi. ushbu funksiya
// yoshni kunlarda hisoblab natijani qaytarsin. Bir yil 365 kun deb
// oling.
//
// function ageToDays(age) {
//   let kun = 365;
//   return age * kun;
// }
// console.log(ageToDays(21));
//
// Quyidagi namunalarga muvofiq ravishda funksiyani tana
// qismini yozing.
//
// function kub(son) {
//   return son ** 3;
// }
// console.log(kub(3));
//
// 7.Massivni ichidan birinchi elementini qaytaradigan funksiya
// yasang.
// function firstElement(arr) {
//   return arr[0];
// }
// console.log(firstElement([10, 20, 5]));
//
// 8.Funksiya 2ta argument qabul qilsin. Ushbu funksiya birinchi
// qiymatning ikkinchi qiymat bilan ko’paytmasini qaytarsin.
// function power(x, y) {
//   return x * y;
// }
// console.log(power(10, 5));
//
// 9.Soat ko’rinishida qiymat kiritilsa, sekundlarda qaytaradigan
// funksiya yasang.
// function hourToSekunds(hour) {
//   return hour * 60 * 60;
// }
// console.log(hourToSekunds(4));
//
// 10.Uchburchakning uchinchi tomonining eng uzun qiymatini
// qaytaradigan funksiya yasang.
// Formula: Eng uzun uchinchi tomon = (tomon1 + tomon2) - 1
// function uchinchiTomon(tomon1, tomon2) {
//   let tomon = tomon1 + tomon2 - 1;
//   return tomon;
// }
// console.log(uchinchiTomon(8, 10));
//
// 11.Ikkita son argument sifatida kiritilsa, ushbu ikkala sonni birinchisini
// ikkinchisiga bo’lgandagi qoldiqni qaytarib beradigan
// funksiya yasang.
// function qoldiq(son1, son2) {
//   return son1 % son2;
// }
// console.log(qoldiq(12, 5));
//
// 12.Turtburchakning bo’yi va eni berilsa uning yuzini hisoblab
// qaytaradigan funksiya yasang. Formula S = bo’yi * eni
// function turtburchakYuzi(boyi, eni) {
//   let s = boyi * eni;
//   return s;
// }
// console.log(turtburchakYuzi(12, 5));
//
// 13.Funksiya “a” argument sifatida string ma’lumot qabul qiladi.
// ushbu funksiya “Something” stringiga ” ” bo’sh joy va “a”
// stringini birlashtirib qaytarsin.
// function stringQoshish(a) {
//   return "Something " + a;
// }
// console.log(stringQoshish("lkjsnckjdcnklsj"));
//
// 14.Quyidagi namunalarga qaragan holatda funksiya yasang.
// function kvadrat(son) {
//   return son ** 2;
// }
// console.log(kvadrat(5));
//
// 15.Funksiya raqam qabul qiladi. Agar ushbu raqam 0dan kichik
// yoki teng bo’lsa funksiya rost qaytarsin aks holda yolg’on.
// function noldan(raqam) {
//   return raqam <= 0 ? "rost" : "yolg'on";
// }
// console.log(noldan(-21));
//
// 16.Funksiya ko’p burchakli shaklning burchaklar sonini qabul
// qiladi. Natijada funksiya ushbu shaklning ichki burchaklar
// yig’indisini qaytarsin. Formula (n - 2) x 180
// function ichkiBurchaklar(n) {
//   return (n - 2) * 180;
// }
// console.log(ichkiBurchaklar(6));
//
// 17.Basketbol o’yinida ikki ochkolik va uch ochkolik gollar
// mavjud. Agar funksiya 1-argument sifatida ikki ochkolik gollar
// sonini va 2-argument sifatida uch ochkolik gollar sonini qabul
// qilsa, jamoaning jami ochkosini qaytaradigan funksiya yasang.
// function ochkolar(x, y) {
//   return x * 2 + y * 3;
// }
// console.log(ochkolar(7, 5));
//
// 18.Quyidagi namunalarni kuzatgan holda unga muvofiq
// funksiya yasang.
// function matn(text) {
//   return text + "Edabit";
// }
// console.log(matn("javaScript"));
//
// 19.Ikkita son kiritilsa, agar ularning yig’indisi 100dan kichkina
// bo’lsa rost, katta bo’lsa yolg’on qiymat qaytaradigan funksiya
// yasang.
// function ikkitaSon(x, y) {
//   return x + y <= 100 ? "Rost" : "Yolg'on";
// }
// console.log(ikkitaSon(50, 60));
//
// 20.Quyidagi namunalarni kuzatgan holda unga muvofiq keladigan
// funksiya yasang.
// function printArray(son) {
//   let massiv = [];
//   for (let i = 1; i <= son; i++) {
//     massiv.push(i);
//   }
//   return massiv;
// }
// console.log(printArray(1)); // [1]
// console.log(printArray(3)); // [1, 2, 3]
// console.log(printArray(6)); // [1, 2, 3, 4, 5, 6]
//
//  21.Fermada turli xildagi hayvonlar mavjud. Shunday funksiya
// yasangki, ushbu funksiya jami fermadagi hayvonlar oyoqlari
// nechta ekanligini hisoblab qaytarsin. Bunda funksiya birinchi
// argument sifatida tovuqlar sonini, ikkinchi argument sifatida
// qo’ylarni va uchinchi argument sifatida sigirlarning sonini
// qabul qiladi.
// function oyoqlar(tovuq, qoy, sigir) {
//   return tovuq * 2 + qoy * 4 + sigir * 4;
// }
// console.log(oyoqlar(2, 3, 5));
// console.log(oyoqlar(1, 2, 3));
// console.log(oyoqlar(5, 2, 8));
//
// 22.Javascriptda “&&” matiqiy operatori mavjud. Ushbu operator
// ikkita mantiqiy ifoda qabul qiladi. Quyidagi namunaga
// muvofiq keladigan funskiya yasang. Ushbu operatordan foydalangan
// holda!
// const and = (a, b) => {
//   return a && b;
// };
// console.log(and(true, false));
// console.log(and(true, true));
// console.log(and(false, false));
//
// 23.Funksiya 2ta son qiymat qabul qiladi. Agar 1-son 2-songa
// teng bo’lsa rost, aks holda yolg’on qiymat qaytsin. Bunda ikkala
// qiymatning ma’lumot turi bir xil bo’lsin.
// function tengMi(x, y) {
//   return x === y ? "rost" : "yolgon";
// }
// console.log(tengMi(4, 4));
//
// 24.Futbolda ochkoni hisoblaydigan funksiya yasang. Bunda
// funksiya yutishlar soni, duranglar soni va mag’lubiyatlar sonini
// qabul qiladi. 1ta yutish = 3 ochko, 1ta durang = 1 ochko, 1ta
// mag’lubiyat = 0 ochko hisoblanadi.
// function futbolOchko(yutishlar, duranglar, maglubiyatlar) {
//   return yutishlar * 3 + duranglar * 1 + maglubiyatlar * 0;
// }
// console.log(futbolOchko(3, 4, 2));
//
// 25.Funskiya soatlar va minutlarni argument sifatida qabul
// qiladi. Ushbu funkisya soatlar va minutlarni sekundga o’girib
// ularning yig’indisini qaytarsin.
// function sekundlar(soat, minut) {
//   return soat * 60 * 60 + minut * 60;
// }
// console.log(sekundlar(1, 3));
//
// 26.Quyidagi namunalarni kuzatgan holda funksiya yasang.
// function tubSon(son) {
//   if (son <= 1) {
//     return false;
//   }
//   for (let i = 2; i < son; i++) {
//     if (son % i === 0) {
//       return false;
//     }
//   }
//   return true;
// }
// console.log(tubSon(4));
//
// 27.Funskiay 2ta istalgan turdagi qiymatlar qabul qiladi. Agar
// ushbu 2ta qiymat ham qiymat jihatidan ham ma’lumot turi
// jihatidan teng bo’lsa rost, aks holda funkisya yolg’on qiymat
// qaytarsin.
// function tengMi(x, y) {
//   return x === y ? "rost" : "yolgon";
// }
// console.log(tengMi(0, "0"));
//
// 28.Funksiya boolean qiymat qabul qiladi. Ushbu funksiya
// boolean qiymatni stringga o’girib qaytarib bersin.
// function booleanToString(bool) {
//   return bool.toString();
// }
// console.log(booleanToString(true));
//
// 29.Arrow funksiyasini yarating ushbu funksiya shunchaki
// berilgan qiymatni qaytarsin.
//
// const arrowFunc = (son) => {
//   return son;
// };
// console.log(arrowFunc("3"));
//
// 30.Framelar sonini hisoblaydigan funksiya yarating. Frame bu
// 1 sekundda necha marta ko’rinishlar soni aylanishi. Funksiya
// minutlar va 1 sekundda nechta framelar soni aylanishini argument
// sifatida qabul qiladi. Funksiya jami framelar sonini
// qaytarsin.
// function frameSoni(minut, frame) {
//   return minut * 60 * frame;
// }
// console.log(frameSoni(10, 25));
//
// 31.Oddiy matematik amallar ketma-ketligi string ko’rinishida
// funksiyaga argument sifatida beriladi. Ushbu funksiya matematik
// ifodani bajarib natijani qaytarsin.
// function calc(str) {
//   return eval(str);
// }
// console.log(calc("12+5"));
//
//32.Shunday funksiya yasangki, unda 2ta butun son argument
// qilib beriladi. Agar ushbu sonlardan birontasi 10ga teng bo’lsa
// yoki ularning yig’indisi 10ga teng bo’lsa funksiya rost qiymat
// qaytaradi. Aks hold yolg’on.
// function teng10(son1, son2) {
//   return son1 + son2 === 10 || son1 === 10 || son2 === 10 ? "rost" : "yolg'on";
// }
// console.log(teng10(10, 6));
//
//33.Mashina kilometriga 10litr benzin ichadi. Mashina doim
// yo’lga chiqishdan oldin kamida 100litr benzin bilan chiqadi.
// Agar masofa funksiyaga argument sifatida berilsa, ushbu masofaga
// chiqish uchun Mashina necha litr benzin bilan chiqishi
// keraglini funksiya qaytarib bersin.
// function litrMasofa(km) {
//   return km * 10;
// }
// console.log(litrMasofa(15));
//
// 34.Quyidagi namunaga nazar tashlagan holda funksiya yasang.
// const maksimal = (son1, son2) => {
//   return Math.max(son1, son2);
// };
// console.log(maksimal(-1, 0));
//
// 35.Funksiya 2ta argument berilsa, funksiya anashu 2ta argumentdan
// iborat massiv qaytarsin.
// function arr(x, y) {
//   let massiv = [];
//   massiv.push(x, y);
//   return massiv;
// }
// console.log(arr(4, 2));
//
// 36.Funksiyaga 2ta argument sifatida string ko’rinishidagi ma’lumotlar
// beriladi. Agar ushbu ikkala stringdagi belgilar soni bir-
// birinikiga teng bo’lsa funksiya rost qiymat qaytarsin, aks hold
// yolg’on.
// function tengStrings(str1, str2) {
//   let str1ten = str1.length;
//   let str2ten = str2.length;
//   return str1ten === str2ten ? "rost" : "yolg'on";
// }
// console.log(tengStrings("ndkjfnvjdknf", "nbksjdvnjksv"));
//
// 37.Shunday funksiya yasangki, unga string argument qilib
// beriladi, agar ushbu string bo’sh bo’lsa funksiya true qaytaradi,
// aks holda false.
// function boshStr(str) {
//   return str === "" ? "Rost" : "Yolgon";
// }
// console.log(boshStr(""));
//
// 38.Shunday funksiya yasang.Unda butun son argument qilib
// beriladi. Agar ushbu butun son 5ga bo’linsa, funksiya true
// qaytarsin, aks holda false.
// function bolinsin5(son) {
//   return son % 5 === 0 ? "rost" : "yolgon";
// }
// console.log(bolinsin5(120));
//
// 39.Shunday funksiya yasang.Unda butun son argument qilib
// beriladi. Agar ushbu butun son 100ga bo’linsa, funksiya true
// qaytarsin, aks holda false.
// function bolinsin100(son) {
//   return son % 100 === 0 ? "rost" : "yolgon";
// }
// console.log(bolinsin100(120));
//
// 40.Shunday funksiya yasangki, ushbu funksiya stringni ichida
// nechta belgi borligini aytsin. Bunda length propertisidan foydalanmang
// va rekursiv funksiya ishlating.
// function uzunlik(str) {
//   return str.length;
// }
// console.log(uzunlik("kjdnjksdnjksndkjsndk j"));
//
// 41.Funksiya 2ta argument qabul qiladi. Birinchi argument
// ikkinchi argumentdan katta emas. Agar birinchi argumentni
// ikkinchisiga bo’linsa, funksiya true qaytaradi aks holda false
// function bolinsin(x, y) {
//   if (x < y) {
//     return y % x === 0 ? "true" : "false";
//   } else {
//     return "dnx";
//   }
// }
// console.log(bolinsin(60, 50));
//
// 42.Funksiyaga raqam string ko’rinishida berilsa, funksiya ushbu
// ma’lumotni yana raqam ma’lumot turi ko’rinishida qaytarib
// bersin.
// function raqam(str) {
//   return Number(str);
// }
// console.log(raqam("743878597348973849739"));
//
//43.To’rtburchakning yuzini hisoblaydigan funksiya yasang.
// Bunda funksiyaga to’rtburchakning(ya’ni to’g’ri turtburchak)
// tomonlari beriladi. Funksiya uning yuzini qaytarishi kerak,
// agar tomonlar xato kiritilgan bo’lsa funksiya -1 qaytarsin.
// function tortYuzi(a, b) {
//   if (a && b > 0) {
//     let s = a * b;
//     return s;
//   } else {
//     return -1;
//   }
// }
// console.log(tortYuzi(0, 5));
//
// 44.Funksiyaga ism va familiya argument qilib berilsa, funksiya
// “ism, familiya” formatdagi string qaytarsin.
// function ismFam(ism, familiya) {
//   return familiya + ", " + ism;
// }
// console.log(ismFam("First", "Last"));
//
// 45.Quyidaga namunani kuzatgan holda funksiya yasang.
// const bug = (arg) => {
//   return arg === true ? "sad days" : "it's a good day";
// };
// console.log(bug(true));
// console.log(bug(false));
//
// 46.Shunday funksiya yasangki, ushbu funksiya 2ta argument
// qabul qiladi. Birinchi argument massive, ikkinchi argument
// ushbu massivni boshidan boshlab nechta elementni tushurib
// qoldirish. Tushirib qoldirilgandan so’ng funksiya natijani
// qaytarsin.
// function tushirMassiv(arr, tushirishSoni) {
//   return arr.slice(tushirishSoni);
// }
// console.log(tushirMassiv([1, 2, 3, 4, 5], 2));
//
// 47.Funksiya argument sifatida ovoz berib qo’llab quvvatlashlar
// soni va ovoz berib qo’llamaganlar sonini qabul qiladi. Funksiya
// natijani qaytarsin.
// function ovozlar(ovozberg, ovozberm) {
//   return ovozberg + ovozberm;
// }
// console.log(ovozlar(100, 200));
// // or
// function ovozlar(ovozObj) {
//   return ovozObj.qollabQuvvatlaganlar + ovozObj.qollamaganlar;
// }
// console.log(
//   ovozlar({
//     qollabQuvvatlaganlar: 2,
//     qollamaganlar: -31,
//   }),
// );
//
// 48.Funksiya son qabul qilsa, ushbu sonning negativini qaytarsin.
// function negativ(son) {
//   return -son;
// }
// console.log(negativ(-4));
// 49.Massivni elementlarini o’rnin almashtiradigan funksiya
// yasang. Reverse metodi siz ham urinib ko’ring.
// function almash(arr) {
//   return arr.reverse();
// }
// console.log(almash([1, 2, 3, 4, 5]));
//
// 50.Kinoteatrga bollar kino ko’rgani kirmoqchi bunda 2ta talab
// mavjud. Shunda funksiya 2ta argument qabul qiladi. Bolaning
// yoshini va ota-onasi bilan birgami degan boolean qiymat. Agar
// bolaning yoshi kamida 15 bo’lsa va ota-onasi bilan birga bo’lsa
// funksiya true qaytarsin aks holda false.
// function kinogaKirish(yosh, otaOna) {
//   if (yosh >= 15 || otaOna === true) {
//     return "true";
//   } else if (yosh <= 14 && otaOna === true) {
//     return "true";
//   } else {
//     return "false";
//   }
// }
// console.log(kinogaKirish(15, true));
//
// 51.Quyidagi namunalarda kamchilik bor funksiya aslida har
// bir massivning elementiga 1 qo’shishi kerak. Funksiya to’g’ri
// yasang.
//
// function almash(arr) {}
// let arr = [1, 2, 3];
// for (let i = 0; let <= arr.length; i++) {
//   console.log(i);
// }
// console.log(almash([1, 2, 3, 4, 5]));
//
// 52.Template string yordamida ya’ni backticlar orqali “ ushbu
// formatdagi stringni hosil qiling.
// const fio = (ism, familiya) => {
//   return ism + " " + familiya;
// };
// console.log(fio("Inomjon","Ergashev"));
//
// 53.Quyidagi namunani ternary operator ko’rinishida yozing.
// const holat = (holatiYaxshimi) =>{
//   return holatiYaxshimi === true ?  "yaxshi":"yaxshi emas";
// }
// console.log(holat(false));
//
// 54.Funksiya string qabul qiladi. Agar ushbu stringning uzunligi.
// juft bo’lsa funksiya true qaytarsin, aks holda false
// function sozUzunligi(str) {
//   return str.length % 2 === 0 ? "true" : "false";
// }
// console.log(sozUzunligi("nsdjkncskjdnckjsdnkjh"));
//
// 55.Funksiya 2ta argument qabul qiladi. Ikkala argument ham
// son, funksiya 1-sonni 2-songa darajaga ko’tarilgan qiymatni
// qaytarsin.
// function daraja(x, y) {
//   return y ** x;
// }
// console.log(daraja(5, 5));
//
// 56.Funksiya massiv qabul qiladi. Ushbu funksiya massivning
// so’nggi elementini qaytarib bersin.
// function songiElement(arr) {
//   return arr.at(-1);
// }
// console.log(songiElement([1, 3, 4, 5, 6, 8]));
//
// 57.Kabisa yilini aniqlaydigan funksiya yasang. Agar kiritilgan
// yil kabisa bo’lsa funksiya true qaytaradi, aks holda false. Kabisa
// yili 4ga bo’linadigan yil bo’lib, lekin 100ga bo’linsa u holda
// 400ga ham bo’linganidagina kabisa hisoblanadi.
// function kabisa(yil) {
//   if (yil % 400 === 0) {
//     return true;
//   } else if (yil % 100 === 0) {
//     return false;
//   } else if (yil % 4 === 0) {
//     return true;
//   } else {
//     return false;
//   }
// }
// console.log(kabisa(1900));
//
// 58.Funskiyaga so’z kiritilsa funksiya ushbu so’zni birinchi
// harfisiz qaytarib bersin.
// function soz(word) {
//   return word.slice(1);
// }
// console.log(soz("sdjbcsjkndk"));
//
// 59.Boolen qiymatini teskarisini qaytarib beradigan funksiya
// yasang.
// function teskariBool(bool) {
//   return bool === true ? false : true;
// }
// console.log(teskariBool(false));
//
// 60.Funskiya son qabul qiladi, agar son juft bo’lsa funskiya “juft”
// qaytaradi, agar toq bo’lsa “toq” qaytarsin.
// function juftMiToqmi(son) {
//   return son % 2 === 0 ? "juft" : "toq";
// }
// console.log(juftMiToqmi(3));
