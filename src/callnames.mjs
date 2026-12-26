// 「人+物」「店+物」の組を、ふつうの職業名と店の名前で引くための表。名前の規則だけでは「漁師」「魚屋」が出てこない
// 物の名前は glyphs.mjs の絵と同じ。複数の仕事や店に当たるものは空白で並べる
const TRADES = {
  person: {
    fish: "fisherman 漁師 釣り人", pill: "pharmacist 薬剤師", paw: "veterinarian vet 獣医 トリマー", glass: "bartender バーテンダー", cocktail: "bartender バーテンダー", winebottle: "sommelier ソムリエ", book: "librarian 司書 読書家", shrine: "priest 神主 巫女",
    hammer: "carpenter 大工", saw: "carpenter 木こり 大工", roller: "painter 塗装工 ペンキ職人", brickwall: "plasterer 左官 れんが職人", wrench: "plumber 配管工 修理工", screwdriver: "technician 電気工事士 技術者", chip: "engineer 技術者 設計者", ruler: "architect 建築士 設計者 仕立て屋",
    code: "programmer プログラマー 開発者", server: "sysadmin インフラ担当 運用担当", database: "データエンジニア", chart: "analyst アナリスト 分析担当", calculator: "accountant 経理 会計士", yen: "banker 銀行員 財務", receipt: "経理 総務", briefcase: "salesperson 営業 会社員", idcard: "recruiter 人事担当 総務", office: "clerk 事務員 総務", handset: "operator オペレーター 秘書", stamp: "officer 公務員 総務",
    pen: "writer journalist 作家 記者 編集者", newspaper: "journalist 記者 新聞配達員", globe: "translator 翻訳者 外交官", mic: "announcer 司会者 芸人 アナウンサー", quote: "poet 詩人 批評家", feather: "作家 書道家", brush: "designer デザイナー 書道家", palette: "designer デザイナー", clapper: "director 映画監督 演出家", videocam: "カメラマン 映像作家",
    dress: "dancer 舞踊家 モデル", sewingmachine: "tailor 仕立て屋 裁縫師", scissors: "barber 理容師 美容師", lipstick: "メイク担当 美容部員", nailpolish: "manicurist ネイリスト", shield: "guard 警備員 自衛官", cctv: "security 警備員", sword: "soldier 侍 剣士", anvil: "blacksmith 刀鍛冶 鍛冶屋", pickaxe: "miner 鉱山作業員",
    broom: "janitor 清掃員", vacuum: "cleaner 清掃員", bucket: "ビル清掃員 清掃員", stroller: "babysitter ベビーシッター 保育士", bottle: "保育士 助産師", wheelchair: "caregiver 介護士", ambulance: "paramedic 救急隊員", bandage: "救急隊員 看護師", tooth: "dentist 歯科医 歯科衛生士", brain: "psychologist 心理士 精神科医", syringe: "看護師",
    ship: "captain 船長 船員", anchor: "sailor 船乗り 船員", plane: "flight-attendant 客室乗務員 地上職員", helicopter: "操縦士", taxi: "タクシー運転手", rain: "weather-forecaster 気象予報士", telescope: "astronomer 天文学者", painting: "curator 学芸員 画商", school: "professor 教授 教員", easel: "画家 画商",
    dumbbell: "trainer トレーナー コーチ", whistle: "coach コーチ 監督", soccer: "athlete サッカー選手", baseball: "athlete 野球選手", tennis: "athlete テニス選手", basketball: "athlete バスケ選手", runner: "athlete 陸上選手", teapot: "茶人 茶道家", tractor: "米農家 農家", potted: "園芸家 造園業", binoculars: "猟師 探検家", bee: "beekeeper 養蜂家",
    camera: "photographer 写真家", music: "musician 音楽家 作曲家", gavel: "judge 裁判官 判事", scales: "lawyer 弁護士 司法書士", medical: "doctor 医師", truck: "courier 配達員 トラック運転手", car: "driver 運転手", shop: "shopkeeper 店主 店長", cup: "barista バリスタ", pot: "chef 料理人 調理師", fork: "waiter 給仕 ホール担当",
    flower: "florist フローリスト 花屋", leaf: "gardener 庭師 植木職人", flask: "scientist 科学者 化学者", testtube: "臨床検査技師", microscope: "researcher 研究者", piano: "pianist ピアニスト", guitar: "guitarist ギタリスト", drum: "drummer ドラマー", vinyl: "dj ディスクジョッキー", trumpet: "trumpeter トランペット奏者", radio: "ラジオパーソナリティー",
    lighthouse: "灯台守", golf: "golfer ゴルファー", horse: "jockey 騎手 調教師", motorcycle: "rider biker ライダー", surfboard: "surfer サーファー", boxingglove: "boxer ボクサー", rugby: "rugby-player ラグビー選手", iceskate: "skater スケート選手", skateboard: "skateboarder スケートボーダー", shuttlecock: "バドミントン選手", bowling: "bowler ボウラー", racingflag: "racer レーサー",
    extinguisher: "firefighter 消防士", church: "pastor 牧師 神父", steering: "教習所の教官", megaphone: "publicist 広報担当 応援団", robot: "ロボット技術者", gear: "mechanic 整備士", drone: "ドローン操縦士", game: "gamer ゲーマー", joystick: "ゲーム実況者", excavator: "ショベルカーの運転士", drill: "内装工 電工", shovel: "土木作業員", trash: "ごみ収集員", washer: "クリーニング師",
    house: "不動産業者 大家", bag: "shopper 買い物客", suitcase: "traveler 旅行者 添乗員", backpack: "backpacker ハイカー", campfire: "camper キャンパー", kettlebell: "重量挙げ選手", comb: "hairdresser 美容師", stethoscope: "内科医", eye: "眼科医", heartbeat: "心臓外科医", film: "映画評論家", box: "引っ越し業者", kimono: "着付け師", tie: "会社役員",
    keycard: "入室の担当 受付", snowboard: "スノーボーダー 選手 snowboarder", firetruck: "消防車の機関員 消防士", bowarrow: "弓の射手 弓道 archer", lens: "レンズ技師", resume: "応募者 求職者 applicant", orgchart: "組織の責任者 管理職", medkit: "救護係 応急手当", policecar: "パトロール警官 patrol", speakerbox: "音響係 PA",
    dna: "geneticist 遺伝学者 研究者", takoyaki: "たこ焼き職人", kokeshi: "こけし職人", foldingfan: "舞踊家 日本舞踊", dumptruck: "ダンプ運転手", theatermask: "舞台役者 actor 俳優", accordion: "アコーディオン奏者",
    divider: "製図士", agreement: "契約担当 法務担当", bookstack: "蔵書管理人", pentablet: "illustrator イラストレーター 漫画家", picture: "retoucher 画像加工職人", sliders: "音響技師", branch: "リリース担当", register: "cashier 会計係 レジ係", moneybag: "出納係", pan: "cook 調理補助", checklist: "検査員", kanban: "scrum-master 進行管理者", network: "ネットワーク技術者", notebook: "student 受験生", webcam: "streamer 配信者", tape: "梱包作業員", grill: "焼き肉店員", skewer: "焼き鳥職人", hockey: "ホッケー選手", fishhook: "angler 釣り師",
    printer: "印刷工", laptop: "在宅勤務者", bug: "tester 品質検査担当", terminal: "ホワイトハッカー", trend: "投資家", piechart: "調査員", ballot: "politician 政治家", dollar: "為替ディーラー", tokkuri: "杜氏", beer: "醸造家", cheese: "酪農家", carrot: "野菜農家", apple: "果樹農家", submarine: "潜水艦の乗組員", satellite: "宇宙開発技術者", siren: "警察官",
    balloon: "clown ピエロ", wand: "magician 魔術師", crystalball: "fortune-teller 占い師", dice: "gambler 勝負師", bread: "baker パン職人", sushi: "寿司職人", knife: "butcher 板前 肉屋", rollingpin: "パティシエ 菓子職人", apron: "店員 家事代行", cart: "倉庫係 店員", forklift: "倉庫作業員", crane: "重機オペレーター",
  },
  store: {
    fish: "fishmonger 魚屋 鮮魚店", flower: "florist 花屋", steak: "butcher 肉屋 精肉店 焼肉店", chicken: "鶏肉店 焼き鳥屋", tomato: "greengrocer 八百屋 青果店", radish: "八百屋 青果店", apple: "果物屋 青果店", glasses: "optician 眼鏡店", sunglasses: "眼鏡店", shoe: "靴屋", highheel: "靴屋", shirt: "boutique 服屋 洋品店", jacket: "古着屋 服屋", kimono: "呉服屋 貸衣装",
    gift: "雑貨店 土産物屋", sofa: "家具店", desk: "家具店", bookshelf: "家具店 古本屋", washer: "laundromat 家電量販店 クリーニング店", hanger: "dry-cleaner クリーニング店", ricecooker: "家電量販店", smartphone: "携帯ショップ", simcard: "携帯ショップ", ring: "宝飾店 質屋", gem: "宝石店 質屋", watch: "時計店 質屋", yen: "質屋 両替所",
    car: "car-dealer 自動車販売店 洗車場", tire: "整備工場 カー用品店", wrench: "修理店 整備工場", book: "bookstore 本屋 漫画喫茶", sushi: "寿司屋", ramen: "ラーメン屋", bowl: "定食屋 牛丼屋", cake: "ケーキ屋 洋菓子店", cupcake: "ケーキ屋 洋菓子店", dango: "和菓子屋", bento: "弁当屋", oden: "おでん屋 屋台", grill: "焼肉屋 バーベキュー場", taco: "タコス屋", skewer: "焼き鳥屋 串焼き屋 串カツ屋", sauce: "調味料店 醤油屋", fishhook: "釣具店 釣り具屋", beer: "居酒屋", tokkuri: "酒屋 居酒屋", winebottle: "酒屋", cocktail: "bar バー", cup: "喫茶店 カフェ",
    bread: "bakery パン屋", scissors: "barbershop 理髪店 床屋", hairdryer: "美容院", nailpolish: "ネイルサロン", paw: "pet-shop ペットショップ", pill: "pharmacy 薬局 ドラッグストア", camera: "写真館 カメラ店", printer: "印刷所", key: "合鍵屋", bath: "銭湯", bed: "宿屋", teapot: "茶屋 お茶屋", bicycle: "自転車屋", guitar: "楽器店", vinyl: "レコード店", teddy: "玩具店 おもちゃ屋", blocks: "玩具店 おもちゃ屋", saw: "工具店 金物屋", screw: "金物屋 ホームセンター", knife: "刃物屋 金物屋", medical: "診療所", plane: "travel-agency 旅行代理店", umbrella: "insurance-agency 保険代理店", potted: "garden-center 園芸店", oven: "家電量販店 厨房用品店", tabletpc: "家電量販店 パソコンショップ", jar: "陶芸店 食器店",
  },
};
export const tradeNames = (name) => {
  const [who, ...thing] = name.split("-");
  return TRADES[who]?.[thing.join("-")]?.split(" ") ?? [];
};

// 専用の絵がほかにある仕事と店。同じ日本語名にならないように、持ち物を書き添える
const DEDICATED = "看護師 操縦士 ピエロ 画家 写真家 音楽家 弁護士 医師 配達員 運転手 バリスタ 料理人 庭師 研究者 消防士 警察官 給仕 美容師 整備士 パン屋 本屋 薬局 理髪店 居酒屋 写真館 銭湯".split(" ");
const titleOf = (name) => tradeNames(name).find((word) => /[ぁ-んァ-ヶ一-龠]/.test(word));

/** 「漁師」「魚屋」のような日本語名。同じ仕事が先に出ているものは「清掃員（バケツ）」とする。表に無ければ undefined */
export const tradeLabel = (who, thing, item) => {
  const title = titleOf(`${who}-${thing}`);
  if (!title) return undefined;
  const first = Object.keys(TRADES[who]).find((other) => titleOf(`${who}-${other}`) === title);
  return first === thing && !DEDICATED.includes(title) ? title : `${title}（${item}）`;
};
