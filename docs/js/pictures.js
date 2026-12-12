// Classroom pictures share a 120 × 100 viewBox. No external fonts, images or emoji.
(() => {
  "use strict";
  const ink = "#203954", white = "#fff", metal = "#b2cbd8", pale = "#e9f4fb";
  const red = "#ed5947", orange = "#ff9844", gold = "#ffc63e", green = "#46b88b";
  const blue = "#448ed8", sky = "#8fe0f1", violet = "#9581da", brown = "#ad6540", pink = "#ffa9ac";
  const path = (d, fill = "none", width = 3.6, stroke = ink) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const oval = (x, y, rx, ry, fill, width = 3.6) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke-width="${width}"/>`;
  const dot = (x, y, r, fill = ink, width = 0) => oval(x, y, r, r, fill, width);
  const box = (x, y, w, h, r, fill, width = 3.6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke-width="${width}"/>`;
  const turn = (degrees, art) => `<g transform="rotate(${degrees} 60 50)">${art}</g>`;
  const line = (d, color, width = 4) => path(d, "none", width, color);
  const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join("");
  const wheel = (x, y, r) => dot(x,y,r,ink) + dot(x,y,r*0.49,metal);
  const eyes = (y, gap = 12) => dot(60-gap,y,3.3) + dot(60+gap,y,3.3);
  function person(type, shirt) {
    const child = type === "child", woman = type === "woman", worker = type === "worker";
    const hair = "#503e3b", skin = "#ffce9e";
    return (woman ? box(23,6,74,79,31,hair) : "") +
      path("M19 92Q21 65 60 65T101 92Z",shirt) +
      (worker ? path("M35 72V92M85 72V92","none",8,gold) : "") +
      oval(60,44,31,32,skin) +
      (worker ? hardHat : path(child
        ? "M29 43C22 15 47 7 59 12L50 5Q67 2 73 13Q97 18 91 43L78 31L68 39L57 31L46 39L37 32Z"
        : woman ? "M28 44Q23 6 60 7T92 48Q72 43 66 23Q54 39 28 44Z"
        : "M29 44Q17 6 57 7Q89 3 94 22L88 42L78 25L50 34L52 26Z",hair)) +
      eyes(48) + path("M53 61Q60 67 67 61","none",3) +
      (child ? oval(42,57,5,3,pink,0)+oval(78,57,5,3,pink,0) : "");
  }
  const hardHat = path("M25 32Q26 6 60 6T95 32Z",gold)+box(20,30,80,9,4,gold)+path("M54 29V5H66V29",gold);
  const pictures = {
    apple: path("M60 30Q66 18 53 8","none",6,brown)+path("M61 24Q65 5 87 8Q82 26 61 24Z",green)+
      path("M60 31C14 6 9 71 42 90Q50 94 60 89Q76 97 88 81C116 36 86 15 60 31Z",red)+line("M35 51Q36 39 45 39",white,6),
    eraser: turn(-25,box(11,28,98,46,9,white)+box(39,28,45,46,1,blue)+line("M49 41H74M49 50H65",white)+path("M15 62H38M84 62H106","none",3,metal)),
    bag: path("M46 22V14Q60 -2 74 14V22","none",6)+box(16,44,88,46,10,red)+box(25,16,70,78,23,orange)+
      path("M34 45Q35 24 60 24T86 45")+box(33,56,54,31,9,red)+line("M39 66H81",white)+box(52,33,16,13,4,gold),
    key: turn(-33,path("M43 43H113V57H103V69H91V57H82V65H71V57H43Z",gold)+dot(31,50,23,gold,4)+dot(25,50,8,white,3)),
    bento: box(8,20,104,68,14,red)+box(8,14,104,63,14,ink)+box(15,20,48,52,10,white)+dot(39,46,9,red)+
      box(66,21,18,22,4,gold,2)+box(86,21,18,22,4,gold,2)+dot(77,58,11,green,2)+dot(96,58,11,red,2),
    bread: path("M9 55C13 10 91 -5 110 43Q120 73 82 83Q5 103 9 55Z","#efaa4b")+
      path("M27 31Q39 32 44 47M49 21Q62 24 66 40M75 19Q87 23 89 35","none",7,"#fff0b8")+path("M13 68Q46 83 106 56","none",3,brown),
    cup: path("M26 19L37 84Q60 95 83 84L94 19Z",pale)+path("M32 46Q60 55 88 46L82 82Q60 92 38 82Z",sky,0)+
      oval(60,19,34,9,white)+line("M41 35L46 74",white,6),
    "bag-small": path("M24 33H93L107 87L94 94H12Z","#f8bb6b")+path("M24 33H85L94 94H12Z",gold)+
      path("M38 41V23C38 1 70 1 70 23V41","none",5)+dot(38,42,4)+dot(70,42,4),
    box: path("M12 26L59 7L108 26V74L60 94L12 74Z","#e6a15f")+path("M12 26L60 46L108 26L59 7Z","#ffd597")+
      path("M60 46L108 26V74L60 94Z","#c77b40")+path("M32 18L80 38V58L91 53V33L43 13Z","#fff0c1",2)+path("M21 52L44 61V74L21 65Z",white,2),
    man: person("man",blue), woman: person("woman",violet), child: person("child",red), worker: person("worker",blue),
    pencil: turn(-37,path("M5 50L28 39H105Q116 50 105 61H28Z",gold)+path("M5 50L28 39V61Z","#ffdeb0")+
      path("M5 50L14 46V54Z",ink)+box(94,39,17,22,5,pink)+box(86,39,10,22,1,metal)+line("M33 46H81",white)),
    pen: turn(-35,path("M8 50L25 41H76V59H25Z",pale)+path("M9 50L25 41V59Z",metal)+
      box(61,38,51,24,6,blue)+path("M101 38V32H53","none",5)+line("M31 50H60",blue,5)),
    umbrella: path("M60 8V80C60 99 36 97 36 80","none",5)+path("M7 55C11 0 109 0 113 55Q96 42 79 55Q60 42 41 55Q24 42 7 55Z",red)+
      path("M41 55Q43 24 60 14Q77 24 79 55Q60 42 41 55Z",orange),
    screwdriver: turn(-36,path("M7 46L23 43L31 46H65V54H31L23 57L7 54Z",metal,3)+path("M61 36H71L77 39L84 36H102Q114 36 114 50T102 64H84L77 61L71 64H61Z",red)+line("M82 50H106",ink,5)),
    wrench: turn(-35,path("M11 38L24 47L37 40L35 29Q54 30 54 42H86A16 16 0 1 1 86 58H48Q19 80 11 38Z",metal)+dot(99,50,7,white,3)),
    pipe: turn(-29,path("M22 31H97C119 31 119 69 97 69H22Z","#94aebe")+
      line("M30 41H103","#edfaff",7)+line("M30 61H103","#678596",5)+oval(22,50,15,19,pale)+oval(22,50,9,13,ink,0)),
    broom: turn(-32,box(40,45,73,10,4,brown)+path("M10 25L48 37V63L10 75Z",gold)+box(38,36,13,28,3,red)+path("M11 38L27 42M11 50H31M11 62L27 58","none",2.7,brown)),
    bottle: path("M49 18H71V27Q84 33 84 46V86Q84 93 76 93H44Q36 93 36 86V46Q36 33 49 27Z",sky)+box(46,6,28,14,3,blue)+box(36,47,48,29,2,white)+path("M60 51Q45 69 60 71Q75 69 60 51Z",blue,0),
    paper: turn(9,path("M28 7H73L92 26V93H28Z",white)+path("M73 7V26H92Z",metal)+line("M40 40H79M40 52H79M40 64H69",metal)),
    towel: path("M32 7H87L104 75H48L39 34L32 76H11Z",pink)+path("M32 7H87L95 90H32Q22 88 25 73Z","#ff9976")+
      line("M31 68H90M31 78H90",white,5)+path("M39 10L34 60","none",3,red),
    mask: path("M27 36C-4 11 -1 70 27 76M93 36C124 11 121 70 93 76","none",4)+
      path("M24 26Q60 15 96 26V75Q60 89 24 75Z",sky)+line("M34 39H86M34 51H86M34 63H86","#32799a",3),
    shirt: path("M40 9Q60 25 80 9L112 29L100 54L87 47V91H33V47L20 54L8 29Z",green)+
      path("M40 9Q60 43 80 9Q60 22 40 9Z",white)+path("M65 39H80V52L72 57L65 52Z",white,2.6),
    rag: turn(-9,box(10,18,100,64,6,"#fff1c3")+'<g stroke-dasharray="5 5">'+box(17,25,86,50,3,"none",2.8)+path("M17 25L103 75M17 75L103 25","none",3,brown)+'</g>'),
    sheet: path("M24 16H111L96 85H7Z","#318ade")+path("M24 16L60 51L7 85M111 16L60 51L96 85","none",3,"#70c5ff")+
      path("M28 22L102 22L91 79H15Z","none",2,"#124f89")+
      [[30,25],[100,25],[20,76],[89,76]].map(([x,y])=>dot(x,y,5,white,2.5)).join(""),
    label: turn(-14,box(10,22,100,56,7,"#ffdf70")+box(18,30,84,40,4,white,0)+
      repeat(11,i=>line("M"+(28+i*6)+" 37v26",ink,i%3===0?5:2))),
    dog: oval(60,53,37,36,"#ffe3af")+path("M38 22Q8 10 9 53Q21 73 38 22M82 22Q112 10 111 53Q99 73 82 22",brown)+
      oval(60,69,21,15,white,0)+eyes(48,15)+oval(60,61,8,5,ink,0)+path("M60 65V72Q53 77 48 71M60 72Q67 77 72 71","none",2.6),
    cat: path("M20 48L23 9L45 26Q60 22 75 26L97 9L100 48C116 104 4 104 20 48Z",orange)+
      path("M48 28L51 38M60 25V38M72 28L69 38M31 64L9 59M31 72L10 77M89 64L111 59M89 72L110 77","none",3)+eyes(53,16)+path("M55 63H65L60 68Z",ink,2)+path("M51 72Q56 78 60 71Q64 78 69 72","none",2.6),
    rabbit: path("M38 47C-1 -4 55 -13 55 42H65C65 -13 121 -4 82 47C117 109 3 109 38 47Z",white)+
      line("M43 37L34 17M77 37L86 17",pink,7)+eyes(63,14)+path("M56 72H64L60 76Z",red,2),
    fish: path("M31 49L7 30V71L31 55Q56 95 113 51Q67 5 31 49Z",sky)+
      path("M39 41L52 18L78 30M38 62L55 83L75 73M67 49L49 46L56 59Z",blue)+path("M82 34Q67 54 84 69")+dot(93,48,4),
    mouse: oval(71,63,36,23,metal)+path("M98 59C127 37 100 10 83 17","none",5,pink)+
      path("M6 70Q50 5 66 59Q71 92 6 70Z",metal)+dot(55,38,18,metal,3.5)+dot(55,38,11,pink)+dot(29,59,3.6)+dot(9,70,5),
    frog: path("M22 45C4 8 52 4 54 30H66C68 4 116 8 98 45C138 104 -18 104 22 45Z",green)+
      dot(36,33,13,white)+dot(84,33,13,white)+eyes(33,24)+oval(60,69,29,12,"#d5ee9b",0)+path("M29 55Q60 76 91 55"),
    bird: bird(blue,sky,""),
    chicken: bird(white,"#f7dca9",path("M66 25Q60 3 73 11Q81 -2 85 13Q106 9 94 29Z",red)+oval(94,48,7,11,red)),
    duck: path("M13 47Q31 58 55 48C35 8 94 -6 94 34Q91 45 83 47C120 100 11 103 13 47Z",gold)+
      path("M87 34L113 31Q115 45 89 44Z",orange)+dot(79,26,4)+path("M32 56Q72 42 68 67Q42 83 32 56Z",orange),
    pigeon: path("M62 72V90H72M78 72V90H88","none",4,brown)+
      path("M6 78L41 55Q60 48 63 26C62 3 96 2 95 23Q87 32 96 51Q104 88 49 75L11 88Z","#a5bad0")+
      path("M62 32Q75 41 91 33L93 46Q74 53 56 43Z",green,2)+
      path("M22 73Q53 43 74 56Q80 73 22 73Z","#718baa",3)+
      line("M44 59L50 71M53 56L60 69",ink,3)+path("M93 18L108 25H93Z",gold,2)+dot(84,19,4),
    owl: path("M24 38L18 8L42 19Q60 11 78 19L102 8L96 38C115 111 5 111 24 38Z",brown)+
      dot(42,43,18,white,3)+dot(78,43,18,white,3)+eyes(43,18)+path("M52 55H68L60 68Z",gold,2)+line("M44 70l5 5 5-5M66 70l5 5 5-5",white,3),
    car: path("M8 70V49L23 44L39 22H79L96 43Q113 45 113 57V70Z",red)+path("M32 44L44 28H74L87 44ZM59 28V44",sky,3)+
      box(96,51,14,8,3,gold,2)+wheel(31,71,13)+wheel(90,71,13),
    bicycle: dot(26,67,21,"none",4)+dot(94,67,21,"none",4)+line("M26 67L45 36L79 36L57 67H26M57 67L41 24M94 67L75 16H90",blue,5)+
      line("M30 23H49M50 76H60",ink,5)+dot(57,67,5),
    motorcycle: wheel(24,69,20)+wheel(96,69,20)+line("M24 69L49 58L65 67L80 42M96 69L73 19H63",ink,6)+
      path("M15 34L48 39Q68 20 80 39L61 65H39L32 47Z",red)+box(13,28,39,10,4,ink)+dot(85,29,8,gold,3)+line("M14 57H52",metal,7),
    computer: box(17,10,86,60,6,ink)+box(23,16,74,48,2,sky,0)+path("M17 70H103L115 87H5Z",metal)+
      line("M26 76H94M49 82H71",ink,3)+line("M34 38L48 24M45 41L54 32",white,4),
    fridge: box(29,6,62,88,7,pale)+path("M29 39H91M40 18V30M40 49V72")+box(63,15,17,14,2,gold,2),
    washer: box(24,7,72,86,6,pale)+path("M24 28H96")+box(31,14,25,7,2,blue,2)+dot(83,17,5,metal,2)+dot(60,59,25,metal,3)+dot(60,59,18,sky,3)+path("M44 58Q51 52 60 58T76 58","none",4,white),
    microwave: box(8,23,104,58,6,metal)+box(15,30,65,44,4,ink)+dot(96,43,7,white,2)+dot(96,63,7,white,2)+
      path("M25 55H70L62 65H33Z",white,0)+line("M36 48q-5 -5 0 -10M47 48q-5 -5 0 -10M58 48q-5 -5 0 -10",gold,3),
    forklift: path("M16 55L23 13H57L70 54Z","#d9f5fc",5)+path("M32 35V49H45M50 58L59 39M54 36L64 41","none",5)+
      path("M6 76V51Q6 44 13 44H32L41 61H64V47H74V78Z",gold)+box(8,57,21,6,2,red,0)+
      path("M76 8H83V81H114V87H76Z",ink,2)+line("M83 73H106",ink,5)+path("M70 34L76 28V66H70Z",metal,2)+wheel(21,78,13)+wheel(61,77,16),
    cart: path("M28 67V23H10","none",7)+box(18,62,94,13,4,blue)+wheel(34,83,9)+wheel(94,83,9)+line("M8 23H27",red,8),
    book: path("M7 20Q35 11 60 26Q85 11 113 20V86Q85 78 60 91Q35 78 7 86Z",red)+
      path("M12 13Q37 7 60 21Q83 7 108 13V78Q83 72 60 85Q37 72 12 78ZM60 21V85",white,3)+
      repeat(4,i=>line(`M22 ${27+i*12}l27 4M71 ${31+i*12}l27 -4`,metal,3)),
    notebook: box(27,7,63,86,4,green)+box(36,8,53,84,3,white,2)+
      repeat(6,i=>line(`M20 ${18+13*i}h20`,ink,4)+line(`M48 ${18+13*i}h32`,metal,2.5)),
    dictionary: turn(-9,box(18,9,84,82,9,red)+box(22,65,79,22,6,white,3)+
      path("M18 67V17Q18 8 29 8H101V65H29Q18 66 18 74Z",red)+line("M32 13V60",gold,4)+
      path("M46 48L54 25L62 48M49 41H59M72 27H87L72 47H87","none",4,white)+path("M71 73H84V94L78 88L71 94Z",gold,2)),
    textbook: turn(8,box(25,6,70,88,5,blue)+path("M37 7V93")+dot(65,53,21,sky,3)+
      path("M49 43L61 34L70 43L62 50L56 46L50 53ZM71 53L85 49L80 65L71 71L65 63Z",green,2)+line("M48 20H82",white,5)),
    planner: box(29,8,61,83,9,brown)+box(36,13,48,72,4,"#d68c52",2)+box(68,43,28,17,5,brown)+dot(77,51,4,gold)+
      path("M47 12V33L54 26L61 33V12Z",gold,2),
    manual: box(22,6,76,89,4,orange)+line("M34 8V93",ink,3)+box(41,16,49,55,3,white,2)+
      path("M72 26L78 36L84 30Q89 45 75 46L56 63L49 56L67 39Q61 32 72 26Z",metal,3)+line("M47 80H83",white),
    egg: path("M60 7C90 7 117 93 60 93S30 7 60 7Z","#ffdeb5")+line("M43 45Q46 31 54 25",white,7),
    helmet: path("M14 66Q13 16 58 15Q98 16 99 65L113 73Q99 88 15 77Z",gold)+
      path("M14 62Q55 72 99 62M44 52Q44 26 54 13H66Q74 23 74 52",orange)+line("M26 48Q27 37 34 30",white,5),
    nut: path("M14 36L36 11H85L106 36V63L83 89H37L14 63Z","#708da1")+
      path("M14 36L36 11H85L106 36L83 63H37ZM37 63V89M83 63V89",metal)+oval(60,36,22,14,ink)+oval(60,40,17,8,white,0),
    bucket: path("M19 32L30 85Q60 98 90 85L101 32Z",blue)+oval(60,32,41,11,sky)+path("M20 41C18 -6 102 -6 100 41","none",4)+
      line("M48 10H72",ink,8)+line("M35 51L40 77",sky,5),
    "tape-measure": box(10,12,71,70,19,gold)+dot(45,46,24,ink)+dot(45,46,14,orange)+box(53,69,57,17,1,"#ffeb80",3)+
      repeat(5,i=>line(`M${61+i*10} 70v${i%2?6:10}`,ink,2.5))+line("M110 67V90",ink,6),
    button: dot(60,50,42,violet,4)+dot(60,50,32,"#c4b9fb",3)+[40,60].map(y=>dot(50,y,6,white,2)+dot(70,y,6,white,2)).join("")
  };

  function bird(body, wing, detail) {
    return path("M46 74V90H56M65 74V90H75")+
      path("M8 38L35 47Q51 43 59 31C65 6 100 10 94 42Q91 95 36 75Z",body)+
      detail+path("M92 31L113 38L92 44Z",orange,3)+dot(81,29,3.5)+path("M27 48Q65 32 69 57Q50 79 27 48Z",wing,3);
  }

  function svg(content) {
    return `<svg viewBox="0 0 120 100" aria-hidden="true" focusable="false" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
  }

  // A conventional stopwatch dial. The sector always represents minutes out of 60.
  function timer(minutes) {
    const a = minutes * Math.PI / 30;
    const x = 58 + 34 * Math.sin(a), y = 56 - 34 * Math.cos(a);
    return svg(box(51,4,14,14,2,metal)+box(46,4,24,7,2,ink)+line("M84 30L95 18",ink,8)+
      dot(58,56,39,white,5)+path(`M58 56V22A34 34 0 0 1 ${x} ${y}Z`,orange,0)+
      repeat(12,i=>`<g transform="rotate(${30*i} 58 56)">${line("M58 23v4",ink,2.5)}</g>`)+
      line(`M58 56L${x} ${y}`,"#c44320",3)+dot(58,56,4));
  }

  window.CounterArt = Object.freeze({
    picture: key => svg(pictures[key]),
    timer
  });
})();
