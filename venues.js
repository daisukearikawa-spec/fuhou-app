// 訃報作成アプリ 式場データ（アプリの「式場の登録・編集」から自動で書き換えられます。手で編集する場合はJSON形式を崩さないでください）
window.FUHOU_CONFIG = {
  "offices": [
    {
      "id": "saitama",
      "name": "埼玉本社",
      "layout": "saitama",
      "contact": {
        "label1": "葬儀・供花",
        "label2": "お問い合わせ",
        "company": "株式会社セレモア埼玉本社",
        "tel": "０１２０－６７－１１２１",
        "fax": "０１２０－６８－１１２１",
        "qr": "assets/qr_kyouka.jpeg",
        "qrCaption": "生花のご注文はこちら"
      },
      "prefectures": [
        "埼玉県"
      ]
    },
    {
      "id": "tachikawa",
      "name": "立川本社",
      "layout": "tachikawa",
      "contact": {
        "label1": "【葬儀・供花お問い合わせ】",
        "label2": "",
        "company": "株式会社セレモア　立川本社",
        "tel": "0120-470-470",
        "fax": "0120-86-1121",
        "qr": "",
        "qrCaption": ""
      },
      "prefectures": [
        "東京都",
        "神奈川県",
        "千葉県"
      ]
    }
  ],
  "venues": [
    {
      "id": "sakado-ekimae",
      "office": "saitama",
      "name": "セレモア 坂戸駅前会館",
      "rooms": [
        "第一式場",
        "第一式場（中）",
        "第二式場"
      ],
      "address": "埼玉県坂戸市日の出町31-13〔旧表記16-52〕",
      "tel": "049-283-0111",
      "access": "東武東上線「坂戸駅」北口より徒歩2分",
      "map": "assets/map_sakado_ekimae.png",
      "notes": [
        "■カーナビをご利用の場合、「住所での検索」をお願い致します。",
        "（電話番号で検索すると、正確に表示されない場合がございます。）"
      ],
      "parking": "limited"
    },
    {
      "id": "garden-tokorozawa",
      "office": "saitama",
      "name": "ガーデン会館所沢駅西口",
      "rooms": [],
      "address": "埼玉県所沢市東住吉4-7",
      "tel": "",
      "access": "西武新宿線・西武池袋線「所沢駅」西口より徒歩3分\n西武西武園線「西武園駅」バス乗り場より「所沢駅西口」行き「東住吉」下車 徒歩1分\nJR武蔵野線「東所沢駅」前①番バス乗り場より「所沢駅東口」行き「所沢駅東口」下車 徒歩5分\n西武線「所沢駅」西口タクシー乗り場より約2分",
      "map": "maps/garden-tokorozawa.png",
      "notes": [
        "■タクシーをご利用の場合『所沢パークホテルとなり』とご指示ください。"
      ],
      "parking": "limited"
    },
    {
      "id": "urawa-saijo",
      "office": "saitama",
      "name": "浦和斎場",
      "rooms": [
        "第1葬祭場",
        "第2葬祭場",
        "第3葬祭場"
      ],
      "address": "埼玉県さいたま市桜区大字下大久保1523-1",
      "tel": "048-855-6246",
      "access": "JR京浜東北線「北浦和駅」よりバス約20分\nJR「浦和駅」西口2番乗り場より「大久保浄水場」行きバス「下大久保」下車（約35分）、徒歩約7分\nJR埼京線「南与野駅」「与野本町駅」よりタクシー約15分",
      "map": "maps/urawa-saijo.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "omiya-seien",
      "office": "saitama",
      "name": "さいたま市大宮聖苑",
      "rooms": [],
      "address": "埼玉県さいたま市見沼区染谷2-350-1",
      "tel": "048-682-2800",
      "access": "JR「大宮駅」東口7番乗り場よりバス約25分「三崎台」下車、徒歩約6分\nJR「大宮駅」よりタクシー約25分／東武野田線「岩槻駅」よりタクシー約20分",
      "map": "maps/omiya-seien.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "kawaguchi-megurinomori",
      "office": "saitama",
      "name": "川口市めぐりの森",
      "rooms": [],
      "address": "埼玉県川口市大字新井宿430-1",
      "tel": "048-242-5414",
      "access": "埼玉高速鉄道「新井宿駅」より徒歩約15分",
      "map": "maps/kawaguchi-megurinomori.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "fukaya-shinkyuen",
      "office": "saitama",
      "name": "深谷市火葬場 深丘園",
      "rooms": [],
      "address": "埼玉県深谷市山河397-1",
      "tel": "048-585-2900",
      "access": "JR高崎線「岡部駅」よりタクシー約8分\nJR高崎線「深谷駅」よりタクシー約20分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/fukaya-shinkyuen.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "chichibu-saijo",
      "office": "saitama",
      "name": "秩父斎場",
      "rooms": [],
      "address": "埼玉県秩父市大宮5361-2",
      "tel": "0494-23-1678",
      "access": "秩父鉄道「大野原駅」より徒歩約15分\n秩父鉄道「秩父駅」よりタクシー約5分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chichibu-saijo.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "ogose-saijo",
      "office": "saitama",
      "name": "越生斎場",
      "rooms": [],
      "address": "埼玉県入間郡越生町大字鹿下338-6",
      "tel": "049-292-5955",
      "access": "JR八高線・東武越生線「越生駅」よりタクシー約10分",
      "map": "maps/ogose-saijo.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "hanyu-saijo",
      "office": "saitama",
      "name": "羽生市斎場",
      "rooms": [],
      "address": "埼玉県羽生市東3-42-2",
      "tel": "048-561-0436",
      "access": "東武伊勢崎線・秩父鉄道「羽生駅」東口よりタクシー約7分（徒歩約22分）\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/hanyu-saijo_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 35.7,
        "keep": [
          [
            42.9,
            93.0
          ],
          [
            43.1,
            93.2
          ],
          [
            42.9,
            93.2
          ]
        ]
      },
      "pos": [
        36.1836011,
        139.5398047
      ]
    },
    {
      "id": "kokubunji-kannonji",
      "office": "tachikawa",
      "name": "観音寺　白鳳閣齋殿",
      "rooms": [],
      "address": "東京都国分寺市西町2-27-8",
      "tel": "042-572-3225",
      "access": "JR中央線「国立駅」北口より徒歩約15〜20分\n国立駅北口より立川バス（国29 弁天通り折返場行き・国29-2 玉川上水駅南口行き）「西町三丁目」下車 徒歩1分\n国立駅北口よりタクシー約10分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "assets/map_kokubunji_kannonji.png",
      "notes": [],
      "parking": "limited"
    },
    {
      "id": "tachikawa-kaikan",
      "office": "tachikawa",
      "name": "セレモア立川会館",
      "rooms": [
        "白峯殿 第一式場",
        "白峯殿 第二式場",
        "沙羅堂",
        "ガーデン会館立川",
        "ラピアン立川"
      ],
      "address": "東京都立川市柏町1-26-4",
      "tel": "042-534-1111",
      "access": "多摩モノレール「泉体育館駅」より徒歩約10分（すずかけ通り「幸町1丁目」交差点から西へ）\n※JR中央線「立川駅」北口から「立川北駅」、または西武拝島線「玉川上水駅」からご乗車\nJR中央線「立川駅」北口よりタクシー約7〜8分",
      "map": "maps/tachikawa-kaikan.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "higashiyamato",
      "office": "tachikawa",
      "name": "セレモア 東大和会館",
      "rooms": [],
      "address": "東京都東大和市南街1-11-9",
      "tel": "042-566-1121",
      "access": "JR中央線「立川駅」北口⑧番より西武バス「東大和病院」下車、前方交差点右側\n西武拝島線「東大和市駅」北口①②番より西武バス「東大和病院」下車、前方交差点右側\n「東大和市駅」北口よりタクシー約5〜6分、多摩モノレール「上北台駅」より約7〜8分",
      "map": "maps/higashiyamato.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "garden-tamagawajosui",
      "office": "tachikawa",
      "name": "ガーデン会館玉川上水",
      "rooms": [],
      "address": "東京都東大和市桜が丘2-208-1",
      "tel": "042-562-1121",
      "access": "西武拝島線「玉川上水駅」北口より徒歩約10分（森永乳業前）\nJR中央線「立川駅」北口下車、多摩モノレール「立川北駅」より「上北台駅」行き「桜街道駅」下車 徒歩約5分\nJR中央線「立川駅」北口 立川バス④番のりばより「村山団地」行き「桜街道」下車 徒歩約5分",
      "map": "maps/garden-tamagawajosui.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "garden-akishima",
      "office": "tachikawa",
      "name": "ガーデン会館昭島",
      "rooms": [],
      "address": "東京都昭島市玉川町2-4-12",
      "tel": "042-546-8000",
      "access": "JR青梅線「東中神駅」南口より徒歩約5分\nJR青梅線「中神駅」南口より徒歩約7分\nJR「昭島駅」南口よりタクシー約8分、JR「立川駅」南口よりタクシー約10分",
      "map": "maps/garden-akishima.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "garden-kunitachi",
      "office": "tachikawa",
      "name": "ガーデン会館国立",
      "rooms": [],
      "address": "東京都国立市谷保5115",
      "tel": "042-571-1711",
      "access": "JR南武線「谷保駅」南口より徒歩3分\nJR中央線「国立駅」南口③番より京王バス「谷保天神」下車 徒歩2分\n京王線「府中駅」北口②番より京王バス「谷保天神」下車 徒歩3分\nJR「国立駅」南口よりタクシー約8分",
      "map": "maps/garden-kunitachi.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "garden-fussa",
      "office": "tachikawa",
      "name": "ガーデン会館福生",
      "rooms": [],
      "address": "東京都福生市熊川1311",
      "tel": "042-551-1191",
      "access": "JR青梅線・西武拝島線「拝島駅」北口（西武拝島線側）より徒歩約13分\nJR青梅線・西武拝島線「拝島駅」南口よりタクシー約10分",
      "map": "maps/garden-fussa.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "garden-hachioji-nishi",
      "office": "tachikawa",
      "name": "ガーデン会館八王子西",
      "rooms": [],
      "address": "東京都八王子市大楽寺町128番地",
      "tel": "042-651-1171",
      "access": "JR「八王子駅」北口⑨番・「京王八王子駅」②番よりバス約25分「神戸」下車、前方左側\nJR「西八王子駅」北口④番より「恩方ターミナル」行きバス約15分「神戸」下車\nJR中央線「西八王子駅」よりタクシー約10分",
      "map": "maps/garden-hachioji-nishi.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "garden-keio-katakura",
      "office": "tachikawa",
      "name": "ガーデン会館京王片倉駅前",
      "rooms": [],
      "address": "東京都八王子市片倉町492-10",
      "tel": "042-637-6000",
      "access": "京王高尾線「京王片倉駅」より徒歩約3分、JR横浜線「片倉駅」より徒歩約5分\nJR「八王子駅」南口⑥⑦番よりバス「片倉城址」下車 徒歩約2分\nJR「八王子駅」南口よりタクシー約3〜4分",
      "map": "maps/garden-keio-katakura.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "hachioji-oyokocho",
      "office": "tachikawa",
      "name": "セレモア 八王子大横町会館",
      "rooms": [],
      "address": "東京都八王子市大横町14-22",
      "tel": "042-625-2111",
      "access": "JR「八王子駅」北口⑪⑫番・「京王八王子駅」④番よりバス「八日町4丁目」下車すぐ前\n（「みつい台」行きは時間帯により「大横町」下車）\nJR中央線「八王子駅」よりタクシー約5分",
      "map": "maps/hachioji-oyokocho.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "kazokuso-tama",
      "office": "tachikawa",
      "name": "セレモア 家族葬ホール多摩",
      "rooms": [],
      "address": "東京都多摩市和田1145-5",
      "tel": "",
      "access": "多摩モノレール「大塚・帝京大学駅」より徒歩約15分\n京王線「聖蹟桜ヶ丘駅」①②番より京王バス「中和田」下車 徒歩約2分\n「多摩センター駅」④番より京王バス「帝京大学構内」行き「中和田」下車 徒歩約2分",
      "map": "maps/kazokuso-tama.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "mitaka",
      "office": "tachikawa",
      "name": "セレモア 三鷹支社",
      "rooms": [],
      "address": "東京都三鷹市新川5-16-10",
      "tel": "0422-41-1121",
      "access": "JR中央線「三鷹駅」南口⑦⑧番よりバス「アジア・アフリカ語学院前」下車すぐ前\nJR中央線「吉祥寺駅」南口⑥番よりバス「アジア・アフリカ語学院前」下車すぐ前\nJR「吉祥寺駅」「三鷹駅」よりタクシー約15分",
      "map": "maps/mitaka.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od000",
      "office": "tachikawa",
      "name": "浦安市斎場",
      "rooms": [],
      "address": "千葉県浦安市千鳥15-3",
      "tel": "047-316-3611",
      "access": "JR京葉線「舞浜駅」からタクシー約10分\nバス東京ベイシティバス20系統《千鳥循環》「浦安市斎場駅」より徒歩15分\n高速道路ご利用の場合東京方面より首都高速湾岸線「葛西インター」おりて5km約15分\n千葉方面より首都高速湾岸線「浦安インター」おりて5km約15分",
      "showAccess": true,
      "map": "maps/od000.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od001",
      "office": "tachikawa",
      "name": "ウイングホール柏斎場",
      "rooms": [],
      "address": "千葉県柏市布施281-1",
      "tel": "04-7131-6649",
      "access": "JR常磐線「北柏駅」または「我孫子駅」よりタクシーで約10分\nJR常磐線「北柏駅」北口より東武バス「前原」下車 徒歩15分",
      "showAccess": true,
      "map": "maps/od001.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od002",
      "office": "tachikawa",
      "name": "南柏会館",
      "rooms": [],
      "address": "千葉県柏市南柏1-5-14",
      "tel": "04-7147-0004",
      "access": "南柏駅西口から徒歩1分",
      "showAccess": true,
      "map": "maps/od002.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od003",
      "office": "tachikawa",
      "name": "千葉みなとセレモニールーム",
      "rooms": [],
      "address": "千葉県千葉市美浜区新港32-1",
      "tel": "",
      "access": "JR京葉線・千葉都市モノレール「千葉みなと駅」西口より徒歩15分\nタクシー6分",
      "showAccess": true,
      "map": "maps/od003.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od004",
      "office": "tachikawa",
      "name": "千葉市斎場",
      "rooms": [],
      "address": "千葉県千葉市緑区平山町1762番地2",
      "tel": "043-293-4000",
      "access": "<バス> 鎌取駅・千城台駅間の若葉区大宮台地域コミュニティバス(おおみやバス)「斎場入口」下車(徒歩2分) <タクシー>\nJR千葉駅から約9 km 30分\nJR鎌取駅から約3 km 10分",
      "showAccess": true,
      "map": "maps/od004.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od005",
      "office": "tachikawa",
      "name": "常光閣",
      "rooms": [],
      "address": "千葉県千葉市中央区弁天4-9-1",
      "tel": "0120-03-5005",
      "access": "電車千葉都市モノレール「作草部」駅下車→徒歩2分\nバスJR西千葉駅北口の1番・2番どちらかのバスに乗り、3つ目「弁天4丁目」下車→徒歩2分",
      "showAccess": true,
      "map": "maps/od005.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od006",
      "office": "tachikawa",
      "name": "松戸市斎場",
      "rooms": [],
      "address": "千葉県松戸市串崎新田63番地の1",
      "tel": "047-387-4042",
      "access": "新京成電鉄「八柱駅」又はJR武蔵野線「新八柱駅」下車\n徒歩約30分、又はタクシー\n新京成電鉄「五香駅」下車、新京成バス「紙敷車庫」「松飛台駅」行きにて、「松飛台十字路」下車徒歩10分\n北総開発鉄道「松飛台駅」下車徒歩約20分",
      "showAccess": true,
      "map": "maps/od006.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od007",
      "office": "saitama",
      "name": "台雲寺会館",
      "rooms": [],
      "address": "埼玉県朝霞市根岸台4-1-45",
      "tel": "048-468-0201",
      "access": "東武東上線「朝霞駅」より徒歩約12分 タクシーで約5分\n東京外環自動車道「和光北IC」より約5分",
      "showAccess": true,
      "map": "maps/od007.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od008",
      "office": "saitama",
      "name": "朝霞市斎場",
      "rooms": [
        "第一式場",
        "第二式場"
      ],
      "address": "埼玉県朝霞市大字溝沼1259-1",
      "tel": "048-460-0055",
      "access": "JR武蔵野線「北朝霞駅」より徒歩約8分\n東武東上線「朝霞台駅」より徒歩約8分\n東京外環自動車道「和光北IC」より約15分",
      "showAccess": true,
      "map": "maps/od008.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od009",
      "office": "saitama",
      "name": "いなセレモニーホール",
      "rooms": [],
      "address": "埼玉県北足立郡伊奈町大字小室2960-5",
      "tel": "048-724-1222",
      "access": "ニューシャトル「丸山駅」より徒歩10分タクシーで3分\nJR宇都宮線・新宿湘南ライン「蓮田駅」西口よりタクシーで5分\nJR高崎線「上尾駅」東口よりタクシーで25分",
      "showAccess": true,
      "map": "maps/od009.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od010",
      "office": "saitama",
      "name": "上尾伊奈斎場つつじ苑",
      "rooms": [
        "第1式場",
        "第2式場",
        "第3式場"
      ],
      "address": "埼玉県上尾市瓦葺150",
      "tel": "048-720-7870",
      "access": "JR東北本線JR湘南新宿ライン「蓮田駅」西口よりタクシーで約10分\nJR東北本線「東大宮駅」西口より朝日バス「尾山台団地経由上尾駅行き」乗車「団地入口」下車徒歩約15分\n東北自動車道「岩槻IC」より約20分\n東北自動車道「蓮田スマートIC」より約14分",
      "showAccess": true,
      "map": "maps/od010.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od011",
      "office": "saitama",
      "name": "エスケーホール(清泰寺)",
      "rooms": [],
      "address": "埼玉県入間市宮寺3008−1",
      "tel": "04-2968-6877",
      "access": "西武池袋線「入間市駅」よりバスで「三井アウトレットパーク前」下車徒歩3分\n首都圏中央連絡自動車道「入間IC」より約3分",
      "showAccess": true,
      "map": "maps/od011.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od012",
      "office": "saitama",
      "name": "プラザオオノ 桶川店",
      "rooms": [],
      "address": "埼玉県桶川市若宮1-1-19",
      "tel": "048-789-5500",
      "access": "JR高崎線「桶川駅」西口より徒歩約3分\n首都圏中央自動車道「桶川加納IC」より約10分",
      "showAccess": true,
      "map": "maps/od012.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od013",
      "office": "saitama",
      "name": "メモリアルトネ",
      "rooms": [
        "大式場",
        "小式場"
      ],
      "address": "埼玉県加須市川口4-3-5",
      "tel": "0480-65-8234",
      "access": "東武伊勢崎線鷲宮駅東口よりタクシーで約5分徒歩で約25分\nバス(有料)にて加須川口工業団地入口で下車徒歩4分\nJR宇都宮線東鷲宮駅西口よりタクシーで約10分\nバス(有料)にて加須川口工業団地入口で下車徒歩4分",
      "showAccess": true,
      "map": "maps/od013.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od014",
      "office": "saitama",
      "name": "実相寺会館 鷲峰殿",
      "rooms": [],
      "address": "埼玉県川口市領家2-14-11",
      "tel": "048-222-4566",
      "access": "JR京浜東北線「川口駅」東口より国際興業バス「東領家循環」に乗車「東領家一丁目」下車徒歩約5分。\n首都高速川口線東京方面からは「加賀IC」より約6分東北方面からは「足立入谷IC」より約8分",
      "showAccess": true,
      "map": "maps/od014.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od015",
      "office": "saitama",
      "name": "専称寺迎了殿",
      "rooms": [],
      "address": "埼玉県川口市上青木5-3-43",
      "tel": "048-265-7527",
      "access": "JR京浜東北線「川口駅」東口より国際興業バス「蕨駅行」乗車「上青木保育所」下車徒歩約2分\nJR京浜東北線「西川口駅」よりタクシーで約10分\n埼玉高速鉄道「鳩ヶ谷駅」よりタクシー約5分\n首都高速「新郷IC」より約20分",
      "showAccess": true,
      "map": "maps/od015.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od016",
      "office": "saitama",
      "name": "薬林寺会館",
      "rooms": [],
      "address": "埼玉県川口市朝日1-4-33",
      "tel": "048-223-9888",
      "access": "埼玉高速鉄道(東京メトロ南北線)「川口元郷駅」より徒歩約10分\nタクシーで約3分\nJR京浜東北線「川口駅」東口より国際興業バス「市役所前・南鳩ヶ谷経由サンテピア行」乗車「青木橋」下車徒歩約5分",
      "showAccess": true,
      "map": "maps/od016.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od017",
      "office": "saitama",
      "name": "泉寺会館",
      "rooms": [],
      "address": "埼玉県川口市元郷3-4-17",
      "tel": "048-222-4274",
      "access": "埼玉高速鉄道線(地下鉄南北線)「川口元郷」駅より徒歩12分\nJR京浜東北線「川口駅」より国際興業バス「元郷エルザタワー循環」乗車「元郷4丁目会館」下車",
      "showAccess": true,
      "map": "maps/od017.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od018",
      "office": "saitama",
      "name": "喜多院 斎霊殿",
      "rooms": [],
      "address": "埼玉県川越市小仙波町1-10-1",
      "tel": "049-222-6776",
      "access": "西武新宿線「本川越駅」より徒歩約15分\n東武東上線「川越市駅」より徒歩約18分\nJR川越線・東武東上線「川越駅」より徒歩約20分\n関越自動車道「川越IC」より約20分",
      "showAccess": true,
      "map": "maps/od018.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od019",
      "office": "saitama",
      "name": "川越市斎場",
      "rooms": [
        "第1・2式場",
        "第3・4式場",
        "第5式場",
        "第6式場",
        "小式場1・2"
      ],
      "address": "埼玉県川越市大字小仙波786−1",
      "tel": "049-226-0090",
      "access": "西武新宿線「本川越駅」東口より西武バス「川越グリーンパーク行」乗車「川越市民聖苑やすらぎのさと」下車徒歩約2分\n東武東上線・JR川越線「川越駅」東口より西武バス「川越グリーンパーク行」乗車「川越市民聖苑やすらぎのさと」下車徒歩約2分\n関越自動車道「川越IC」より約25分",
      "showAccess": true,
      "map": "maps/od019.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od020",
      "office": "saitama",
      "name": "川越市民聖苑やすらぎのさと",
      "rooms": [],
      "address": "埼玉県川越市大字小仙波867-1",
      "tel": "049-226-0090",
      "access": "西武新宿線「本川越駅」東口より西武バス「川越グリーンパーク行」乗車「川越市民聖苑やすらぎのさと」下車徒歩約2分\n東武東上線・JR川越線「川越駅」東口より西武バス「川越グリーンパーク行」乗車「川越市民聖苑やすらぎのさと」下車徒歩約2分\n関越自動車道「川越IC」より約25分",
      "showAccess": true,
      "map": "maps/od020.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od021",
      "office": "saitama",
      "name": "最明寺 道心殿斎場",
      "rooms": [],
      "address": "埼玉県川越市小ヶ谷町61",
      "tel": "049-245-1499",
      "access": "東武東上線「川越駅」西口より西武バス「かすみ野行き」乗車「水上公園入口」下車徒歩約5分\n西武新宿線「本川越駅」より西武バス「かすみ野行き」乗車「水上公園入口」下車徒歩約5分\nJR川越線「川越駅」西口より西武バス「かすみ野行き」乗車「水上公園入口」下車徒歩約5分\n関越自動車道「川越IC」より約5分",
      "showAccess": true,
      "map": "maps/od021.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od022",
      "office": "saitama",
      "name": "蓮馨寺講堂",
      "rooms": [],
      "address": "埼玉県川越市連雀町7-1",
      "tel": "049-222-0043",
      "access": "西武新宿線「本川越駅」より徒歩約5分\n東武東上線「川越市駅」より徒歩10分\nJR・東武東上線「川越駅」東口より東武バス乗車「蓮馨寺」下車徒歩1分\n関越自動車道「川越IC」より約15分",
      "showAccess": true,
      "map": "maps/od022.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od023",
      "office": "saitama",
      "name": "プラザオオノ 上尾店",
      "rooms": [],
      "address": "埼玉県上尾市緑丘2-5-2",
      "tel": "048-777-7770",
      "access": "JR高崎線「北上尾駅」東口より徒歩約7分\n首都圏中央連絡自動車道「桶川加納IC」より約13分",
      "showAccess": true,
      "map": "maps/od023.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od025",
      "office": "saitama",
      "name": "上尾寝台サービス",
      "rooms": [],
      "address": "埼玉県桶川市舎人新田530-1",
      "tel": "048-729-1205",
      "access": "JR桶川駅西口よりタクシーで12分\nJR桶川駅西口より市内循環バス「東10」ご利用で「舎人新町」下車\n都圏中央連絡自動車道「桶川加納IC」より5分",
      "showAccess": true,
      "map": "maps/od025.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od026",
      "office": "saitama",
      "name": "上尾 園上尾斎場",
      "rooms": [],
      "address": "埼玉県上尾市藤波1-156-15",
      "tel": "048-789-1355",
      "access": "JR高崎線桶川駅西口より上尾市市内循環バスぐるっとくん「大石桶川線」で「藤波一丁目」バス停下車、又はタクシーで約5分\n圏央道「桶川・北本IC」より桶川・上尾市内方面へ約5分\n首都高速「S5号線与野IC」より国道17号・上尾道路にて約30分",
      "showAccess": true,
      "map": "maps/od026.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od027",
      "office": "saitama",
      "name": "妙厳寺会館",
      "rooms": [],
      "address": "埼玉県上尾市原市975",
      "tel": "048-771-3471",
      "access": "埼玉新都心交通ニューシャトル「沼南駅」より徒歩10分\nJR高崎線「上尾駅」東口より東武バス「東大宮行」乗車「上新町」下車徒歩2分",
      "showAccess": true,
      "map": "maps/od027.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od028",
      "office": "saitama",
      "name": "埼葛斎場",
      "rooms": [],
      "address": "埼玉県春日部市内牧1431",
      "tel": "048-752-3441",
      "access": "東武伊勢崎線・野田線「春日部駅」西口下車タクシーで約20分\n東武野田線「八木崎駅」下車徒歩約24分\n東武野田線「豊春駅」東口下車タクシーで約15分\n東北自動車道「岩槻IC」から約20分",
      "showAccess": true,
      "map": "maps/od028.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od029",
      "office": "saitama",
      "name": "プラザオオノ 北本店",
      "rooms": [],
      "address": "埼玉県北本市山中1-115",
      "tel": "048-591-7475",
      "access": "JR高崎線「北本駅」東口より徒歩約15分\n首都圏中央連絡自動車道「桶川加納IC」より約8分",
      "showAccess": true,
      "map": "maps/od029.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od030",
      "office": "saitama",
      "name": "行田市斎場",
      "rooms": [
        "第1式場",
        "第2式場"
      ],
      "address": "埼玉県行田市佐間1751",
      "tel": "048-559-1996",
      "access": "秩父鉄道線「行田市駅」よりタクシーで約12分\nJR高崎線「北鴻巣駅」よりタクシーで約10分\n東北自動車道「加須IC」より約25分",
      "showAccess": true,
      "map": "maps/od030.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od031",
      "office": "saitama",
      "name": "メモリアル彩雲",
      "rooms": [
        "第一式場",
        "第二式場"
      ],
      "address": "埼玉県熊谷市円光2-9-40",
      "tel": "048-521-0021",
      "access": "JR各線・秩父鉄道「熊谷駅」正面口(北口)より朝日バス「太田駅・西小泉駅・西矢島・妻沼聖天・妻沼行」乗車「肥塚報恩寺」下車徒歩約5分\n朝日バス「バイパス経由~妻沼行」乗車「大原一丁目」下車徒歩約2分\n関越自動車道「東松山IC」より約30分",
      "showAccess": true,
      "map": "maps/od031.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od032",
      "office": "saitama",
      "name": "こだま聖苑",
      "rooms": [],
      "address": "埼玉県児玉郡美里町大字木部537-4",
      "tel": "0495-76-1881",
      "access": "JR八高線(高麗川~高崎)「松久駅」から徒歩9分\n関越自動車道「寄居PA-寄居スマートIC」より約4分\n関越自動車道「花園IC」より約14分\n関越自動車道「本庄児玉IC」より約13分",
      "showAccess": true,
      "map": "maps/od032.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od033",
      "office": "saitama",
      "name": "宝性寺越谷別院",
      "rooms": [],
      "address": "埼玉県越谷市北越谷5-4-45",
      "tel": "048-979-5151",
      "access": "東武スカイツリーライン線「北越谷駅」西口より徒歩約8分\n東京外環自動車道「草加IC」より約15分\n東北自動車道「浦和IC」より約15分",
      "showAccess": true,
      "map": "maps/od033.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od034",
      "office": "saitama",
      "name": "越谷市斎場",
      "rooms": [
        "第1式場",
        "第2式場",
        "第3式場",
        "第4式場"
      ],
      "address": "埼玉県越谷市大字増林3989番地1",
      "tel": "048-960-6800",
      "access": "バス南越谷駅南口(JR武蔵野線)・新越谷駅東口(東武スカイツリーライン)路線バス乗り場2番(1)「増林公園(越谷市斎場)」行き(乗車約20分)終点下車\n(2)「松伏ターミナル」または「東埼玉テクノポリス」行き(乗車約15分)「増林小学校入り口」下車から徒歩約15分\nタクシー(1)越谷駅東口(東武スカイツリーライン)から約15分\n(2)越谷レイクタウン駅北口(JR武蔵野線)から約20分",
      "showAccess": true,
      "map": "maps/od034.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od035",
      "office": "saitama",
      "name": "県央みずほ斎場",
      "rooms": [
        "第1式場",
        "第2式場"
      ],
      "address": "埼玉県鴻巣市境1143",
      "tel": "048-569-2800",
      "access": "JR高崎線「鴻巣駅」より鴻巣市コミュニティーバス「フラワー号(共和コース・左回り)」で約15分\n首都圏中央連絡自動車「桶川加納IC」より約20分\n東北自動車道「加須IC」「羽生IC」より約30分",
      "showAccess": true,
      "map": "maps/od035.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od037",
      "office": "saitama",
      "name": "浄源寺会館",
      "rooms": [],
      "address": "埼玉県さいたま市岩槻区太田1-10-44",
      "tel": "048-756-0823",
      "access": "東武野田線「岩槻駅」東口より徒歩20分\n東北自動車道「岩槻IC」より約10分",
      "showAccess": true,
      "map": "maps/od037.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od038",
      "office": "saitama",
      "name": "延命寺来迎殿",
      "rooms": [],
      "address": "埼玉県さいたま市浦和区本太1-42-2",
      "tel": "048-882-6390",
      "access": "JR各線「浦和駅」東口より徒歩約8分\n東北自動車道「浦和IC」より約22分",
      "showAccess": true,
      "map": "maps/od038.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od039",
      "office": "saitama",
      "name": "東泉寺道心館",
      "rooms": [],
      "address": "埼玉県さいたま市浦和区瀬ヶ崎2-15-3",
      "tel": "048-883-3931",
      "access": "JR京浜東北線「北浦和駅」東口より東武バス「さいたま市立病院行」乗車「木崎中学校」下車徒歩約1分\n東北自動車道「浦和IC」より約23分",
      "showAccess": true,
      "map": "maps/od039.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od040",
      "office": "saitama",
      "name": "東光寺東光殿",
      "rooms": [],
      "address": "埼玉県さいたま市大宮区宮町3-6",
      "tel": "048-641-0523",
      "access": "JR各線「大宮駅」東口より徒歩約6分\n東武野田線「北大宮駅」より徒歩約8分\nニューシャトル「鉄道博物館駅」より徒歩約16分",
      "showAccess": true,
      "map": "maps/od040.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od042",
      "office": "saitama",
      "name": "ひかり会館",
      "rooms": [
        "第1葬祭場",
        "第2葬祭場"
      ],
      "address": "埼玉県さいたま市中央区本町東5-13-29",
      "tel": "048-852-5561",
      "access": "JR埼京線「北与野駅」西口より徒歩約15分タクシーで約5分\nJR埼京線「与野本町」西口より徒歩約20分タクシーで約7分\nJR高崎線宇都宮線京浜東北線「さいたま新都心駅」西口より徒歩約20分\nタクシーで約7分",
      "showAccess": true,
      "map": "maps/od042.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od043",
      "office": "saitama",
      "name": "文殊寺会館叡光殿",
      "rooms": [],
      "address": "埼玉県さいたま市緑区三室1956",
      "tel": "048-874-3266",
      "access": "京浜東北線「北浦和駅」よりバス市立病院行「西宿」下車徒歩約3分\n武蔵野線「東浦和駅」よりバス馬場折返し場行「松木」下車徒歩約7分\n東北自動車道「浦和IC」より約15分\n東京外環自動車道「川口西IC」より約20分",
      "showAccess": true,
      "map": "maps/od043.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od044",
      "office": "saitama",
      "name": "思い出の里会館",
      "rooms": [
        "第1葬祭場",
        "第2葬祭場"
      ],
      "address": "埼玉県さいたま市見沼区大字大谷600",
      "tel": "048-686-3499",
      "access": "JR各線「大宮駅」東口より国際興業バス「大谷県営住宅行」または「東部リサイクルセンター行」乗車「向大谷」下車徒歩約5分\nJR京浜東北線「北浦和駅」東口より東武バス「宮下行」または「岩槻駅行」乗車「向大谷」下車徒歩約5分\n東北自動車道「岩槻IC」より約10分\n首都高速埼玉新都心線「見沼IC」より約10分",
      "showAccess": true,
      "map": "maps/od044.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od045",
      "office": "saitama",
      "name": "葬祭館おおみや",
      "rooms": [],
      "address": "埼玉県さいたま市見沼区御蔵218-12",
      "tel": "048-796-0028",
      "access": "JR各線「大宮駅」東口より国際興業バス「大谷県営住宅行」乗車「小松台」下車すぐ\nJR京浜東北線「北浦和駅」より東武バス「宮下行」または「岩槻駅行」乗車「小松台」下車すぐ\n首都高速埼玉新都心線「見沼IC」より約8分\n東北自動車道「岩槻IC」より約10分",
      "showAccess": true,
      "map": "maps/od045.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od046",
      "office": "saitama",
      "name": "徳正寺会館",
      "rooms": [],
      "address": "埼玉県狭山市東三ツ木206-2",
      "tel": "04-2954-7661",
      "access": "西武新宿線「新狭山駅」南口より徒歩約4分\n関越自動車道「川越IC」より約12分\n首都圏中央連絡自動車「狭山日高IC」より約16分",
      "showAccess": true,
      "map": "maps/od046.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od047",
      "office": "saitama",
      "name": "志木斎場",
      "rooms": [],
      "address": "埼玉県志木市下宗岡2-21-32",
      "tel": "048-483-5066",
      "access": "東武東上線「志木駅」東口より国際興業バス「浦和行」「宗岡循環」乗車「宗岡」下車徒歩約2分\n東武東上線「朝霞台駅」・JR武蔵野線「北朝霞駅」よりタクシーで約7分\n東京外環自動車道三郷方面から「戸田東IC」より約25分\n練馬方面から「和光北IC」より約17分",
      "showAccess": true,
      "map": "maps/od047.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od048",
      "office": "saitama",
      "name": "聖典谷塚斎場",
      "rooms": [
        "東館",
        "すばる",
        "西館",
        "南館",
        "星館"
      ],
      "address": "埼玉県草加市瀬崎4-6-36",
      "tel": "048-922-2342",
      "access": "東武伊勢崎線・東武スカイツリーライン「谷塚駅」東口より徒歩約10分\n東武バス「花畑桑袋団地行」乗車「谷塚斎場」下車すぐ\n首都高速6号線「八潮南IC」より約15分\n東京外環自動車道「草加IC」より約20分",
      "showAccess": true,
      "map": "maps/od048.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od049",
      "office": "saitama",
      "name": "善能寺大日堂",
      "rooms": [],
      "address": "埼玉県鶴ヶ島市脚折町6-3-10",
      "tel": "049-285-2375",
      "access": "東武東上線「坂戸駅」南口より徒歩約20分タクシーで約5分\n関越自動車道「鶴ヶ島IC」より約4分\n首都圏中央連絡自動車「圏央鶴ヶ島IC」より約7分",
      "showAccess": true,
      "map": "maps/od049.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od050",
      "office": "saitama",
      "name": "多聞院宝塔山会館",
      "rooms": [],
      "address": "埼玉県所沢市中富1501",
      "tel": "04-2942-0814",
      "access": "西武新宿線「航空公園駅」東口より「ところバス」北路線(富岡循環コース)乗車「多聞院通り西」下車徒歩約5分\n東武東上線「鶴瀬駅」西口よりタクシーで約20分\n関越自動車道「所沢IC」より約18分",
      "showAccess": true,
      "map": "maps/od050.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od051",
      "office": "saitama",
      "name": "大聖寺",
      "rooms": [],
      "address": "埼玉県所沢市大字久米2293-12",
      "tel": "04-2926-9480",
      "access": "西武池袋線「西所沢駅」よりタクシー5分\n西武池袋線・新宿線「所沢駅」よりタクシー10分",
      "showAccess": true,
      "map": "maps/od051.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od052",
      "office": "saitama",
      "name": "妙善院光輪会館",
      "rooms": [],
      "address": "埼玉県所沢市三ケ島3-1410",
      "tel": "04-2949-2004",
      "access": "西武池袋線「狭山ヶ丘駅」よりタクシーで約5分\n西武池袋線「小手指駅」南口より西武バス「早稲田行」乗車「大日堂」下車徒歩約10分\n首都圏中央連絡自動車「入間IC」より約20分",
      "showAccess": true,
      "map": "maps/od052.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od053",
      "office": "saitama",
      "name": "所沢市斎場",
      "rooms": [
        "第1式場",
        "第2式場",
        "第3式場",
        "第5式場"
      ],
      "address": "埼玉県所沢市北原町1282",
      "tel": "04-2993-9931",
      "access": "西武新宿線「航空公園駅」東口より西武バス「並木通り団地行」乗車「北原中央」下車徒歩約8分\n「新所沢駅行」乗車「北原」下車徒歩約10分\n「エステシティ所沢行」乗車「所沢聖地霊園前」下車徒歩約8分\n関越自動車道「所沢IC」より約15分",
      "showAccess": true,
      "map": "maps/od053.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od054",
      "office": "saitama",
      "name": "昌平寺別館",
      "rooms": [],
      "address": "埼玉県所沢市西新井町9-6",
      "tel": "04-2994-8887",
      "access": "西武池袋線・西武新宿線「所沢駅」より徒歩約10分タクシーで約5分\n関越自動車道「所沢IC」より約20分",
      "showAccess": true,
      "map": "maps/od054.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od055",
      "office": "saitama",
      "name": "遠照寺阿弥陀堂斎場",
      "rooms": [],
      "address": "埼玉県所沢市本郷1091-9",
      "tel": "04-2946-0994",
      "access": "JR武蔵野線「東所沢駅」より徒歩2分\n関越自動車道「所沢IC」より5分",
      "showAccess": true,
      "map": "maps/od055.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od056",
      "office": "saitama",
      "name": "長久寺光明会館",
      "rooms": [],
      "address": "埼玉県所沢市久米411",
      "tel": "04-2922-3872",
      "access": "西武池袋線・西武新宿線「所沢駅」西口より徒歩約15分\n西武バス「西武園駅・西武園ゆうえんち行」乗車「勢揃橋」下車徒歩約3分\n所沢市ところバス南路線「勢揃橋北」下車すぐ\n関越自動車道「所沢IC」より約20分",
      "showAccess": true,
      "map": "maps/od056.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od057",
      "office": "saitama",
      "name": "霊源寺妙法院会館",
      "rooms": [],
      "address": "埼玉県所沢市上安松1353",
      "tel": "04-2992-6428",
      "access": "西武池袋線・西武新宿線「所沢駅」東口より西武バス「清瀬駅南口行」「志木駅南口行」「東所沢駅行」乗車「上安松」下車徒歩約1分\nJR武蔵野線「東所沢駅」より西武バス「所沢駅東口行」乗車「上安松」下車徒歩約1分\n西武池袋線「清瀬駅」北口より西武バス「所沢駅東口行」乗車「上安松」下車徒歩約1分\n関越自動車道「所沢IC」より約15分",
      "showAccess": true,
      "map": "maps/od057.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od058",
      "office": "saitama",
      "name": "新座市営墓苑",
      "rooms": [
        "斎場A",
        "斎場B"
      ],
      "address": "埼玉県新座市新塚1-5-1",
      "tel": "048-479-5688",
      "access": "東武東上線「朝霞駅」南口より西武バス「大泉学園駅行」乗車「新座総合技術高校」下車徒歩約8分\n西武池袋線「大泉学園駅」南口より西武バス「新座栄行」乗車「栄公民館前」下車徒歩約1分\n東京外環自動車道「和光IC」より約10分",
      "showAccess": true,
      "map": "maps/od058.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od059",
      "office": "saitama",
      "name": "広域飯能斎場",
      "rooms": [],
      "address": "埼玉県飯能市大字飯能948-3",
      "tel": "042-974-4560",
      "access": "西武池袋線「高麗駅」よりタクシーで約5分\n西武池袋線「飯能駅」よりバス2番乗り場「高麗駅経由こまニュータウン高麗川駅埼玉医大行き」乗車「飯能斎場」で下車すぐ\n首都圏中央連絡自動車「狭山日高IC」より約15分",
      "showAccess": true,
      "map": "maps/od059.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od060",
      "office": "saitama",
      "name": "開栄寺開栄会館",
      "rooms": [],
      "address": "埼玉県日高市森戸新田106",
      "tel": "042-989-4078",
      "access": "JR川越線「武蔵高萩駅」よりタクシー約3分\n東武東上線「坂戸駅」よりタクシー約10分\n関越自動車道「鶴ヶ島IC」より約10分\n首都圏中央連絡自動車「圏央鶴ヶ島IC」より約5分",
      "showAccess": true,
      "map": "maps/od060.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od061",
      "office": "saitama",
      "name": "東松山斎場",
      "rooms": [],
      "address": "埼玉県東松山市松山町2-8-32",
      "tel": "0493-22-4279",
      "access": "東武東上線「森林公園駅」北口より徒歩約15分\n関越自動車道「東松山IC」より約10分",
      "showAccess": true,
      "map": "maps/od061.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od062",
      "office": "saitama",
      "name": "徳性寺観音堂",
      "rooms": [],
      "address": "埼玉県ふじみ野市大井954-1",
      "tel": "049-261-1997",
      "access": "東武東上線「ふじみ野駅」より徒歩約25分タクシーで約5分\n関越自動車道「所沢IC」より約13分",
      "showAccess": true,
      "map": "maps/od062.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od063",
      "office": "saitama",
      "name": "入間東部広域斎場しののめの里",
      "rooms": [
        "第1式場",
        "第2式場",
        "第3式場"
      ],
      "address": "埼玉県富士見市下南畑70-1",
      "tel": "049-275-3030",
      "access": "東武東上線「鶴瀬駅」東口よりタクシーで約10分\n東武東上線「みずほ台駅」東口よりタクシーで約8分\n関越自動車道「所沢IC」より約15分\n首都高速5号線「浦和南IC」より約20分",
      "showAccess": true,
      "map": "maps/od063.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od064",
      "office": "saitama",
      "name": "大應寺 観音堂・薬師堂",
      "rooms": [],
      "address": "埼玉県富士見市水子1765",
      "tel": "049-251-5611",
      "access": "東武東上線「みずほ台駅」東口より徒歩約20分\n東武東上線「志木駅」東口より東武バス「富士見高校」「ららぽーと富士見」乗車「貝塚公園入口」下車徒歩約3分\n関越自動車道「所沢IC」より約15分",
      "showAccess": true,
      "map": "maps/od064.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od065",
      "office": "saitama",
      "name": "東武レクイエム聖殿深谷",
      "rooms": [],
      "address": "埼玉県深谷市上柴町東5-5-5",
      "tel": "048-575-1800",
      "access": "JR高崎線「深谷駅」よりタクシーで約8分\nJR高崎線「籠原駅」より深谷観光バス「籠原駅南口~深谷日赤」乗車「レクイエム聖殿」下車\n関越自動車道「花園IC」より約20分",
      "showAccess": true,
      "map": "maps/od065.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od066",
      "office": "saitama",
      "name": "妙林寺所沢霊園妙心殿",
      "rooms": [],
      "address": "埼玉県入間郡三芳町上富1617",
      "tel": "049-258-3332",
      "access": "西武新宿線「新所沢駅」よりタクシーで約10分\n西武新宿線「航空公園駅」よりタクシーで約15分\n東武東上線「ふじみ野駅」よりタクシーで約10分\n関越自動車道「所沢IC」より約10分",
      "showAccess": true,
      "map": "maps/od066.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od067",
      "office": "saitama",
      "name": "三郷市斎場",
      "rooms": [
        "本館式場",
        "新館式場1",
        "新館式場2"
      ],
      "address": "埼玉県三郷市茂田井15",
      "tel": "048-952-5885",
      "access": "JR武蔵野線「三郷駅」南口下車マイスカイ交通(M-01)(三郷駅~金町駅シャトル)で「総合体育館」より徒歩約5分\nつくばエクスプレス「三郷中央駅」下車京成タウンバス(金02)三郷駅行き「総合体育館」より徒歩約5分\n東京外環自動車道「三郷西IC」より約9分\n常磐自動車道「三郷料金所スマートIC」より約11分",
      "showAccess": true,
      "map": "maps/od067.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od068",
      "office": "saitama",
      "name": "山学院極楽殿",
      "rooms": [],
      "address": "埼玉県蕨市北町3-2-4",
      "tel": "048-443-1515",
      "access": "JR京浜東北線「蕨駅」西口より徒歩約15分\n東京外環自動車練馬方面より「戸田西IC」より約15分\n東京外環自動車三郷方面より「外環浦和IC」より約15分",
      "showAccess": true,
      "map": "maps/od068.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od083",
      "office": "tachikawa",
      "name": "町屋斎場",
      "rooms": [
        "式場 雪1",
        "式場 雪2",
        "式場 雪3",
        "式場 雪4",
        "式場 雪5",
        "式場 雪6",
        "式場 雪7",
        "式場 雪8",
        "式場 雪9",
        "式場 雪10",
        "旅1",
        "旅2",
        "旅3",
        "旅4",
        "旅5"
      ],
      "address": "東京都荒川区町屋1-23-4",
      "tel": "03-3892-0311",
      "access": "京成本線「町屋駅」より徒歩5分\n東京メトロ千代田線「町屋駅」1番出口より徒歩5分\n東京さくらトラム（都電荒川線）「荒川七丁目」より徒歩3分、「町屋駅前」より徒歩5分\n都バス（足立梅田町～浅草寿町）「町屋駅前」「町屋1丁目」より徒歩7分",
      "showAccess": true,
      "map": "maps/hakuzen-machiya.png",
      "notes": [],
      "parking": "limited",
      "parkingText": "※駐車スペースがほとんどございませんので、必ず公共交通機関でお越しください"
    },
    {
      "id": "od084",
      "office": "tachikawa",
      "name": "善立寺斎場",
      "rooms": [],
      "address": "東京都足立区梅田1-26-10",
      "tel": "03-3386-1367",
      "access": "◎電車東武伊勢崎線「梅島駅」より徒歩10分\n「五反野駅」より徒歩10分\n◎バスJR北千住駅から都バス47系統「千住車庫前駅」より徒歩10分\n◎タクシーJR北千住駅から約10分",
      "showAccess": true,
      "map": "maps/od084.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od085",
      "office": "tachikawa",
      "name": "統美~flow~",
      "rooms": [],
      "address": "東京都足立区青井2-16-2",
      "tel": "03-5845-2277",
      "access": "東武伊勢崎線スカイツリーライン「五反野駅」より徒歩10分",
      "showAccess": true,
      "map": "maps/od085.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od086",
      "office": "tachikawa",
      "name": "ソーレスト板橋",
      "rooms": [],
      "address": "東京都板橋区小茂根4-25-3",
      "tel": "0120-655-618",
      "access": "東京メトロ有楽町線・副都心線「小竹向原駅」下車1番出口から徒歩5分",
      "showAccess": true,
      "map": "maps/od086.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od087",
      "office": "tachikawa",
      "name": "宗仙寺会館",
      "rooms": [],
      "address": "東京都板橋区板橋2-22-14",
      "tel": "03-3961-7696",
      "access": "JR埼京線「板橋駅」西口より徒歩10分\n地下鉄三田線(旧:都営6号線「板橋区役所駅前駅」A2出口より徒歩3分\n国際興業バス池袋駅北口高島平操車場行・高島平駅行バス停(板橋電話局前)下車徒歩2分",
      "showAccess": true,
      "map": "maps/od087.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od088",
      "office": "tachikawa",
      "name": "戸田葬祭場",
      "rooms": [],
      "address": "東京都板橋区舟渡4-15-1",
      "tel": "03-3966-4241",
      "access": "JR埼京線「浮間舟渡駅」より徒歩25分\n都営三田線「西台駅」東口より徒歩30分\nバス最寄りバス停:国際興業バス「舟渡小学校」より徒歩5~10分\n「浮間舟渡駅」(系統番号:東練01、05、高02)バスで5分",
      "showAccess": true,
      "map": "maps/od088.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od089",
      "office": "tachikawa",
      "name": "舟渡斎場",
      "rooms": [],
      "address": "東京都板橋区舟渡4-14-6",
      "tel": "03-3967-6420",
      "access": "都営地下鉄三田線「蓮根駅」より徒歩20分\n「西台駅」より徒歩25分またはタクシー5分\nJR埼京線「浮間舟渡駅」より徒歩25分またはタクシー5分\nバス国際興業バス「舟渡小学校」下車徒歩5分",
      "showAccess": true,
      "map": "maps/od089.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od090",
      "office": "tachikawa",
      "name": "蓮根レインボーホール",
      "rooms": [],
      "address": "東京都板橋区蓮根2-19-12",
      "tel": "03-3965-2321",
      "access": "都営三田線「蓮根駅」西口より徒歩2分",
      "showAccess": true,
      "map": "maps/od090.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od091",
      "office": "tachikawa",
      "name": "ハース・ジャパン (株式会社メディアサポート)",
      "rooms": [],
      "address": "東京都大田区新蒲田1丁目14-1",
      "tel": "052-800-7222",
      "access": "東急池上線「蓮沼駅」より0.4 km徒歩5分\n東急池上線「蒲田駅」より0.6 km徒歩8分\n東急多摩川線「蒲田駅」より0.6 km徒歩8分\nJR京浜東北線「蒲田駅」より0.8 km徒歩10分",
      "showAccess": true,
      "map": "maps/od091.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od092",
      "office": "tachikawa",
      "name": "平和の森会館",
      "rooms": [],
      "address": "東京都大田区平和の森公園2-3",
      "tel": "03-3766-4250",
      "access": "JR大森駅東口より、京浜急行バス・平和島循環乗車レジャーランド平和島バス停下車目の前\n京浜急行線「平和島駅」下車徒歩約10分\n東京モノレール「物流センター駅」下車徒歩約15分",
      "showAccess": true,
      "map": "maps/od092.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od093",
      "office": "tachikawa",
      "name": "東礼自動車 城南営業所",
      "rooms": [],
      "address": "東京都大田区千鳥2-40-16",
      "tel": "03-5741-3509",
      "access": "東急多摩川線「武蔵新田駅」下車徒歩5分",
      "showAccess": true,
      "map": "maps/od093.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od094",
      "office": "tachikawa",
      "name": "臨海斎場",
      "rooms": [],
      "address": "東京都大田区東海1-3-1",
      "tel": "03-5755-2833",
      "access": "東京モノレールをご利用の場合4「流通センター駅」下車\n改札を出て右へ。すぐに環七通りを横断し、大和大橋の左側を進み徒歩10分\n2京急バス森24森32森36森45(大森駅発大森海岸駅経由大森駅行き)、森43(大森駅発大森海岸駅経由大田市場事務所棟行き)「流通センター前」降車、大和大橋を渡り徒歩7分\n3京急バス森28森31森33 (大森駅発大森海岸駅経由大森駅行き)「流通センター前」降車、左手の横断歩道を渡り、大和大橋を渡って徒歩9分",
      "showAccess": true,
      "map": "maps/od094.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od096",
      "office": "tachikawa",
      "name": "長福寺 長明閣",
      "rooms": [],
      "address": "東京都大田区下丸子4-18-3",
      "tel": "03-3757-1355",
      "access": "東急多摩川線「下丸子駅」下車徒歩3分",
      "showAccess": true,
      "map": "maps/od096.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od097",
      "office": "tachikawa",
      "name": "四ツ木斎場",
      "rooms": [
        "式場 桜1",
        "式場 桜2",
        "式場 桜3",
        "式場 桜4",
        "式場 桜5",
        "式場 蓮1",
        "式場 蓮2",
        "旅1",
        "旅2",
        "旅3",
        "旅4",
        "旅5",
        "旅6"
      ],
      "address": "東京都葛飾区白鳥2-9-1",
      "tel": "03-3601-0424",
      "access": "京成本線お花茶屋下車徒歩5分\n都営バス(浅草寿町~金町)白鳥1丁目下車徒歩5分\n京成バス(亀有~葛飾区役所または奧戸車庫)お花茶屋下車徒歩3分\n首都高速道路四つ木インターより水戸街道水戸街道松戸方面より白鳥交差点右折、すぐ左折500m先水戸街道向島方面より京成電鉄ガード先、直後を左折水戸街道堀切方面よりお花茶屋駅前の次の信号を左折、ガードをくぐり左折",
      "showAccess": true,
      "map": "maps/hakuzen-yotsugi.png",
      "notes": [],
      "parking": "limited",
      "parkingText": "※駐車スペースがほとんどございませんので、必ず公共交通機関でお越しください"
    },
    {
      "id": "od098",
      "office": "tachikawa",
      "name": "妙源寺正覚会館",
      "rooms": [],
      "address": "東京都葛飾区堀切3-25-16",
      "tel": "03-3693-0983",
      "access": "京成「堀切菖蒲園駅」徒歩5分「お花茶屋駅」徒歩9分",
      "showAccess": true,
      "map": "maps/od098.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od099",
      "office": "tachikawa",
      "name": "想送庵カノン",
      "rooms": [],
      "address": "東京都葛飾区立石8-41-8",
      "tel": "03-5875-7381",
      "access": "電車・京成電鉄「青砥駅」より徒歩約12分\n「京成立石駅」より徒歩約12分\nタクシー・JR総武線「小岩駅」南口より約15分\nバス・京成タウンバス「新小岩駅」『新小58』行き「スポーツセンター前」下車徒歩約8分",
      "showAccess": true,
      "map": "maps/od099.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od100",
      "office": "tachikawa",
      "name": "源寿院会館",
      "rooms": [],
      "address": "東京都葛飾区立石7-11-25",
      "tel": "03-3697-3819",
      "access": "京成「立石駅」徒歩5分「青砥駅」徒歩7分",
      "showAccess": true,
      "map": "maps/od100.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od101",
      "office": "tachikawa",
      "name": "北区セレモニーホール",
      "rooms": [],
      "address": "東京都北区浮間1-13-6",
      "tel": "03-5392-0021",
      "access": "JR埼京線各駅停車「北赤羽駅」浮間口より徒歩8分\nJR「赤羽駅」タクシー利用約10分",
      "showAccess": true,
      "map": "maps/od101.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od102",
      "office": "tachikawa",
      "name": "城官寺会館 光明寺",
      "rooms": [],
      "address": "東京都北区上中里1-42-8",
      "tel": "03-3910-3343",
      "access": "JR京浜東北線「上中里駅」より徒歩3分\n地下鉄南北線「西ケ原駅」より徒歩5分",
      "showAccess": true,
      "map": "maps/od102.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od103",
      "office": "tachikawa",
      "name": "増林寺",
      "rooms": [],
      "address": "東京都江東区深川2-19-13",
      "tel": "03-3641-5861",
      "access": "営団地下鉄・東西線「門前仲町駅」出口3番より徒歩8分\nJR「両国駅」・都営地下鉄「森下駅」より都営バス門33系統豊海水産埠頭行、「森下2丁目」バス停下車徒歩2分",
      "showAccess": true,
      "map": "maps/od103.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od104",
      "office": "tachikawa",
      "name": "心行寺双葉ホール",
      "rooms": [],
      "address": "東京都江東区深川2-16-7",
      "tel": "03-3641-5050",
      "access": "【電車】都営地下鉄大江戸線・東京メトロ東西線「門前仲町駅」Ā6出口より徒歩5分\n【バス】都営バス門33(東海埠頭⇔亀戸駅前)「深川一丁目停留所」より徒歩2分",
      "showAccess": true,
      "map": "maps/od104.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od105",
      "office": "tachikawa",
      "name": "品川区立区民斎場 なぎさ会館",
      "rooms": [],
      "address": "東京都品川区勝島3-12-3",
      "tel": "03-5471-2700",
      "access": "◎電車・京浜急行「立会川駅」より徒歩5分\n東京モノレール「大井競馬場前駅」より徒歩5分\n◎京浜急行バス\nJR大井町駅から(東口)井12系統「八潮パークタウン」行「しながわ区民公園」下車徒歩2分",
      "showAccess": true,
      "map": "maps/od105.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od106",
      "office": "tachikawa",
      "name": "桐ケ谷斎場",
      "rooms": [
        "式場 雲",
        "式場 鶴1",
        "式場 鶴2",
        "式場 雪1",
        "式場 雪2",
        "式場 雪3",
        "式場 雪4",
        "蓮1",
        "蓮2",
        "蓮3",
        "蓮4",
        "蓮5",
        "旅1",
        "旅2",
        "旅3",
        "旅4",
        "旅5",
        "旅6"
      ],
      "address": "東京都品川区西五反田5-32-20",
      "tel": "03-3491-0213",
      "access": "東急目黒線・不動前駅徒歩7分\nJR山手線・都営浅草線「五反田駅」西口より東急バス7乗り場(五反田~渋谷)桐ケ谷下車正面",
      "showAccess": true,
      "map": "maps/hakuzen-kirigaya.png",
      "notes": [],
      "parking": "limited",
      "parkingText": "※駐車スペースがほとんどございませんので、必ず公共交通機関でお越しください"
    },
    {
      "id": "od107",
      "office": "tachikawa",
      "name": "久遠寺光明閣",
      "rooms": [],
      "address": "東京都新宿区西新宿5-12-5",
      "tel": "03-3372-4940",
      "access": "東京地下鉄大江戸線「西新宿5丁目駅」より徒歩4分\n営団地下鉄丸ノ内線「西新宿駅」より徒歩7分\n◎バス\n新宿駅西口ターミナル161819番のりばから「十二社じゅうにそう池の下」より徒歩3分",
      "showAccess": true,
      "map": "maps/od107.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od108",
      "office": "tachikawa",
      "name": "全龍寺蓮華堂",
      "rooms": [],
      "address": "東京都新宿区大久保1-16-15",
      "tel": "03-3200-2737",
      "access": "JR山手線「新大久保駅」徒歩3分",
      "showAccess": true,
      "map": "maps/od108.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od109",
      "office": "tachikawa",
      "name": "最勝寺会館",
      "rooms": [],
      "address": "東京都新宿区上落合3-4-12",
      "tel": "03-3360-2580",
      "access": "都営大江戸線「中井駅」A1出口徒歩2分\n東京メトロ東西線「落合駅」No.2出口徒歩4分\n西武新宿線「中井駅」より徒歩5分",
      "showAccess": true,
      "map": "maps/od109.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od110",
      "office": "tachikawa",
      "name": "榎町地域センター",
      "rooms": [],
      "address": "東京都新宿区早稲田町85番地",
      "tel": "03-3202-8585",
      "access": "◎都バス「白61」新宿駅西口⇔練馬車庫で「牛込保険センター前」徒歩1分\n東京メトロ東西線「早稲田」駅出口1徒歩7分\n東京メトロ有楽町線「江戸川橋」駅出口2徒歩14分\n都営大江戸線「牛込柳町」駅東口徒歩10分",
      "showAccess": true,
      "map": "maps/od110.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od111",
      "office": "tachikawa",
      "name": "正覚寺(四谷たちばな会館)",
      "rooms": [],
      "address": "東京都新宿区須賀町14-1",
      "tel": "03-3351-3518",
      "access": "JR総武線「信濃町駅」より徒歩7分。\n東京メトロ丸ノ内線「四谷三丁目駅」より徒歩5分。\n自家用車の場合外苑東通りの四谷三丁目交差点または、信濃町駅方面からとなります。",
      "showAccess": true,
      "map": "maps/od111.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od112",
      "office": "tachikawa",
      "name": "瀧田会館",
      "rooms": [],
      "address": "東京都新宿区上落合3-24-1",
      "tel": "03-336-5782",
      "access": "東京メトロ東西線「落合駅」より徒歩3分\nJR「東中野駅」徒歩9分「中井駅」徒歩8分",
      "showAccess": true,
      "map": "maps/od112.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od113",
      "office": "tachikawa",
      "name": "牛込箪笥地域センター",
      "rooms": [],
      "address": "東京都新宿区箪笥町15",
      "tel": "03-3260-3677",
      "access": "都営地下鉄大江戸線牛込神楽坂駅A1出口徒歩0分\n東京メトロ東西線神楽坂駅2番出口徒歩10分",
      "showAccess": true,
      "map": "maps/od113.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od114",
      "office": "tachikawa",
      "name": "落合斎場",
      "rooms": [
        "式場 雪1",
        "式場 雪2",
        "式場 雪3",
        "式場 雪4",
        "式場 雪5",
        "式場 雪6",
        "式場 雪7",
        "旅1",
        "旅2",
        "旅3",
        "旅4",
        "旅5"
      ],
      "address": "東京都新宿区上落合3-34-12",
      "tel": "03-3361-4042",
      "access": "東京メトロ東西線「落合駅」より徒歩5分\n都営大江戸線「中井駅」より徒歩10分\n西武新宿線「中井駅」より徒歩15分\nJR総武線「東中野駅」より徒歩15分",
      "showAccess": true,
      "map": "maps/hakuzen-ochiai.png",
      "notes": [],
      "parking": "limited",
      "parkingText": "※駐車スペースがほとんどございませんので、必ず公共交通機関でお越しください"
    },
    {
      "id": "od115",
      "office": "tachikawa",
      "name": "落合第一地域センター",
      "rooms": [],
      "address": "東京都新宿区下落合4-6-7",
      "tel": "03-3951-9196",
      "access": "西武新宿線「下落合駅」徒歩5分",
      "showAccess": true,
      "map": "maps/od115.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od116",
      "office": "tachikawa",
      "name": "西念寺会館",
      "rooms": [],
      "address": "東京都新宿区若葉2-9",
      "tel": "03-3351-0662",
      "access": "JR中央線、地下鉄丸ノ内線「四ツ谷駅」徒歩7分",
      "showAccess": true,
      "map": "maps/od116.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od117",
      "office": "tachikawa",
      "name": "長光寺",
      "rooms": [],
      "address": "東京都新宿区百人町1-5-2",
      "tel": "03-3209-5060",
      "access": "西武新宿線「西武新宿駅」徒歩2分",
      "showAccess": true,
      "map": "maps/od117.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od118",
      "office": "tachikawa",
      "name": "代々幡斎場",
      "rooms": [
        "式場 雪1",
        "式場 雪2",
        "式場 雪3",
        "式場 雪4",
        "式場 雪5",
        "式場 雪6",
        "式場 雪7",
        "式場 雪8",
        "式場 雪11",
        "式場 雪12",
        "旅1",
        "旅2",
        "旅3",
        "竹"
      ],
      "address": "東京都渋谷区西原2-42-1",
      "tel": "03-3466-1006",
      "access": "京王新線「幡ヶ谷駅」南口より徒歩6分\n小田急線・東京メトロ千代田線「代々木上原駅」北口1より徒歩9分\n都営バス（渋谷～阿佐ヶ谷）・京王バス（渋谷～中野）「幡ヶ谷」より徒歩6分",
      "showAccess": true,
      "map": "maps/hakuzen-yoyohata.png",
      "notes": [],
      "parking": "limited",
      "parkingText": "※駐車スペースがほとんどございませんので、必ず公共交通機関でお越しください"
    },
    {
      "id": "od119",
      "office": "tachikawa",
      "name": "圓徳寺 赤門会館",
      "rooms": [],
      "address": "東京都墨田区墨田5-42-17",
      "tel": "03-3610-5860",
      "access": "東武伊勢崎線「鐘ヶ淵駅」より徒歩2分\n※駐車場に限りがございますので電車・バス等公共の交通手段をご利用下さい",
      "showAccess": true,
      "map": "maps/od119.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od120",
      "office": "tachikawa",
      "name": "中道寺会堂",
      "rooms": [],
      "address": "東京都杉並区荻窪2-25-1",
      "tel": "03-3398-2464",
      "access": "(電車・バス利用)\nJR荻窪駅南口関東バス1番又は2番バスにて5つ目「川南」バス停下車、徒歩2分",
      "showAccess": true,
      "map": "maps/od120.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od121",
      "office": "tachikawa",
      "name": "光明院斎場",
      "rooms": [],
      "address": "東京都杉並区上荻2-1-3",
      "tel": "03-3390-4647",
      "access": "JR中央線→荻窪駅下車徒歩5分\n地下鉄丸の内線→荻窪駅下車徒歩5分",
      "showAccess": true,
      "map": "maps/od121.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od122",
      "office": "tachikawa",
      "name": "築地本願寺 和田堀 所",
      "rooms": [],
      "address": "東京都杉並区永福1-8-1",
      "tel": "03-3323-0321",
      "access": "京王線・京王井の頭線「明大前駅」より徒歩10分",
      "showAccess": true,
      "map": "maps/od122.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od123",
      "office": "tachikawa",
      "name": "堀ノ内斎場",
      "rooms": [
        "式場 雪1",
        "式場 雪2",
        "式場 雪3",
        "旅1",
        "旅2",
        "旅3",
        "旅4"
      ],
      "address": "東京都杉並区梅里1-2-27",
      "tel": "03-3311-2324",
      "access": "東京メトロ丸ノ内線「新高円寺駅」出口1・2より徒歩8分\nJR中央線「阿佐ヶ谷駅」より都営・京王バス（阿佐ヶ谷～渋谷）「杉並車庫前」下車 徒歩3分\nJR中央線「中野駅」より関東バス（中野～五日市街道営業所・吉祥寺）「杉並車庫前」下車 徒歩3分\nJR中央線「高円寺駅」より関東バス（五日市街道営業所行）「新高円寺」下車 徒歩8分",
      "showAccess": true,
      "map": "maps/hakuzen-horinouchi.png",
      "notes": [],
      "parking": "limited",
      "parkingText": "※駐車スペースがほとんどございませんので、必ず公共交通機関でお越しください"
    },
    {
      "id": "od124",
      "office": "tachikawa",
      "name": "妙正寺会館",
      "rooms": [],
      "address": "東京都杉並区清水3-5-9",
      "tel": "03-3399-6076",
      "access": "◎電車・西武新宿線「井荻駅」より徒歩10分\nJR中央線・東京メトロ丸の内線「荻窪駅」より徒歩15分\n◎バス・JR荻窪駅北口より下井草駅行バスにて清水二丁目バス停下車徒歩約3分\n西武新宿線下井草駅より荻窪駅行バスにて妙正寺池バス停下車徒歩約4分",
      "showAccess": true,
      "map": "maps/od124.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od125",
      "office": "tachikawa",
      "name": "妙法寺堀之内静堂",
      "rooms": [],
      "address": "東京都杉並区堀ノ内3-48-8",
      "tel": "03-3313-3105",
      "access": "東京メトロ丸の内線「東高円寺駅」より徒歩15分\n都バス新宿西口発: 駒沢陸橋行・新代田駅行堀之内バス停下車徒歩3分\n都バス・京王バス・阿佐ヶ谷駅南口発: 渋谷駅行き堀之内バス停下車徒歩3分",
      "showAccess": true,
      "map": "maps/od125.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od126",
      "office": "tachikawa",
      "name": "東円寺会館",
      "rooms": [],
      "address": "東京都杉並区和田2-14-6",
      "tel": "03-5385-8800",
      "access": "東京メトロ丸の内線「中野富士見町駅」より徒歩8分\n京王バス・新宿発:佼成会聖堂前行「母子寮前」下車徒歩2分\n京王バス・中野駅発:永福町行「母子寮前」下車徒歩2分",
      "showAccess": true,
      "map": "maps/od126.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od127",
      "office": "tachikawa",
      "name": "東礼自動車城西サポートセンター",
      "rooms": [],
      "address": "東京都杉並区梅里1-2-6",
      "tel": "03-3311-1560",
      "access": "東京メトロ丸の内線「新高円寺駅」より徒歩7分\nJR中央線「高円寺駅」南口より徒歩18分",
      "showAccess": true,
      "map": "maps/od127.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od128",
      "office": "tachikawa",
      "name": "永福寺会館",
      "rooms": [],
      "address": "東京都杉並区永福1-25-24",
      "tel": "03-3323-5301",
      "access": "京王線井の頭線→永福町駅下車徒歩6分\n京王線→下高井戸駅下車徒歩13分",
      "showAccess": true,
      "map": "maps/od128.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od129",
      "office": "tachikawa",
      "name": "長明寺会館",
      "rooms": [],
      "address": "東京都杉並区南荻窪4-34-10",
      "tel": "03-3333-1551",
      "access": "JR中央線・東京メトロ丸の内線「荻窪駅」西口より徒歩8分",
      "showAccess": true,
      "map": "maps/od129.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od130",
      "office": "tachikawa",
      "name": "願泉寺",
      "rooms": [],
      "address": "東京都杉並区南荻窪3-31-23",
      "tel": "03-3334-1807",
      "access": "JR中央線「荻窪駅」より徒歩7分\n地下鉄丸ノ内線「荻窪駅」より徒歩7分",
      "showAccess": true,
      "map": "maps/od130.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od131",
      "office": "tachikawa",
      "name": "龍光寺大師堂",
      "rooms": [],
      "address": "東京都杉並区和泉3-8-35",
      "tel": "03-3321-5566",
      "access": "京王井の頭線「永福町駅」より徒歩5分",
      "showAccess": true,
      "map": "maps/od131.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od132",
      "office": "tachikawa",
      "name": "みどり会館",
      "rooms": [],
      "address": "東京都世田谷区北烏山5-1-5",
      "tel": "03-5313-3131",
      "access": "電車・京王線「千歳烏山駅」北口(新宿より改札)より徒歩約15分\n京王井の頭線「久我山駅」南口より徒歩約25分\nバス・関東バス千歳烏山駅烏01系統久我山病院行循環バス「交番前」(オリジン弁当横)乗車→「寺院通一番」(妙高寺前)下車徒歩2分\n小田急バス「吉祥寺駅南口」発「千歳烏山駅」行吉02系統「ときわ橋」下車徒歩6分",
      "showAccess": true,
      "map": "maps/od132.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od133",
      "office": "tachikawa",
      "name": "勝國寺 青龍殿",
      "rooms": [],
      "address": "東京都世田谷区世田谷4-27-4",
      "tel": "03-3420-2488",
      "access": "東急世田谷線「松陰神社前」「世田谷駅」より徒歩7分",
      "showAccess": true,
      "map": "maps/od133.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od134",
      "office": "tachikawa",
      "name": "常在寺 釈迦殿",
      "rooms": [],
      "address": "東京都世田谷区弦巻1-34-17",
      "tel": "03-3429-1889",
      "access": "東急世田谷線「世田谷駅」より徒歩7分",
      "showAccess": true,
      "map": "maps/od134.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od135",
      "office": "tachikawa",
      "name": "成勝寺 ゆいのホール",
      "rooms": [],
      "address": "東京都世田谷区宮坂2-24-5",
      "tel": "03-6432-6634",
      "access": "小田急線「経堂駅」「豪徳寺駅」徒歩6分\n東急世田谷線「山下駅」徒歩6分",
      "showAccess": true,
      "map": "maps/od135.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od136",
      "office": "tachikawa",
      "name": "森巖寺 開山堂",
      "rooms": [],
      "address": "東京都世田谷区代沢3-27-1",
      "tel": "03-3421-1730",
      "access": "小田急線・京王線「下北沢駅」徒歩8分",
      "showAccess": true,
      "map": "maps/od136.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od137",
      "office": "tachikawa",
      "name": "福昌寺 観世音ホール",
      "rooms": [],
      "address": "東京都世田谷区経堂1-22-1",
      "tel": "03-3425-0738",
      "access": "小田急線「経堂駅」改札を出て右に徒歩3分",
      "showAccess": true,
      "map": "maps/od137.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od138",
      "office": "tachikawa",
      "name": "耕雲寺",
      "rooms": [],
      "address": "東京都世田谷区砧7-12-22",
      "tel": "03-3416-1735",
      "access": "小田急線「祖師ヶ谷大蔵駅」徒歩7分程。\n小田急線「成城学園前駅」タクシーワンメーター",
      "showAccess": true,
      "map": "maps/od138.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od139",
      "office": "tachikawa",
      "name": "寛永寺 輪王殿",
      "rooms": [],
      "address": "東京都台東区上野公園14−5",
      "tel": "03-3821-4433",
      "access": "JR山手線・京浜東北線「上野駅」公園口より徒歩8分\nJR山手線・京浜東北線「鶯谷駅」南口より徒歩5分",
      "showAccess": true,
      "map": "maps/od139.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od140",
      "office": "tachikawa",
      "name": "徳雲会館",
      "rooms": [],
      "address": "東京都台東区東上野4-1-4",
      "tel": "03-3844-4465",
      "access": "JR「上野駅」下車徒歩8分\n地下鉄日比谷線「上野駅」下車徒歩5分\n地下鉄銀座線「稲荷町駅」下車徒歩5分\n都バス「下谷神社前」下車徒歩2分",
      "showAccess": true,
      "map": "maps/od140.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od141",
      "office": "tachikawa",
      "name": "中央区セレモニーホール",
      "rooms": [],
      "address": "東京都中央区勝どき1-13-19",
      "tel": "03-5560-0611",
      "access": "都バス「晴海埠頭」「深川車庫」行ほか「勝どき橋南詰」下車徒歩3分\n都バス「豊海水産埠頭」行「勝どき駅前」下車徒歩5分\n都営地下鉄大江戸線「勝どき駅」下車A4出口徒歩5分\n東京メトロ有楽町線「月島駅」下車10番出口徒歩15分",
      "showAccess": true,
      "map": "maps/od141.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od142",
      "office": "tachikawa",
      "name": "功雲院(鳩寺)",
      "rooms": [],
      "address": "東京都豊島区池袋3-5-9",
      "tel": "03-3971-8865",
      "access": "JR山手線「池袋駅」西口より徒歩13分\n営団地下鉄有楽町線「要町駅」より徒歩2分\n※池袋駅寄りの5番出口をご利用ください。",
      "showAccess": true,
      "map": "maps/od142.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od143",
      "office": "tachikawa",
      "name": "南池袋斎場",
      "rooms": [],
      "address": "東京都豊島区南池袋4-25-2",
      "tel": "03-5396-2873",
      "access": "JR「池袋駅」東口より徒歩20分\n東京メトロ有楽町線「東池袋駅」5番出口より徒歩10分\n東京メトロ副都心線「雑司ヶ谷駅」1番出口より徒歩10分\n都営荒川線「雑司ヶ谷駅」より徒歩4分",
      "showAccess": true,
      "map": "maps/od143.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od144",
      "office": "tachikawa",
      "name": "池袋沙羅ホール(仙行寺)",
      "rooms": [],
      "address": "東京都豊島区南池袋2-20-4",
      "tel": "03-3982-4569",
      "access": "JR「池袋駅」南改札より地下通路39番出口より徒歩2分\n「池袋駅」東口より地上路で徒歩6分\n地下鉄有楽町線「東池袋駅」より徒歩5分",
      "showAccess": true,
      "map": "maps/od144.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od145",
      "office": "tachikawa",
      "name": "祥雲寺",
      "rooms": [],
      "address": "東京都豊島区池袋3-1-6",
      "tel": "03-3984-2408",
      "access": "東京メトロ有楽町線・副都心線「要町駅」5番出口より徒歩2分\n東京メトロ「池袋駅」C1出口より徒歩8分\n池袋駅西口より徒歩15分(タクシー利用約5分)\n国際航業バス・関東バス「池袋2丁目祥雲寺前」下車",
      "showAccess": true,
      "map": "maps/od145.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od146",
      "office": "tachikawa",
      "name": "グリーンホール環七野方",
      "rooms": [],
      "address": "東京都中野区大和町2-2-17",
      "tel": "03-5364-9921",
      "access": "西武新宿線「野方駅」徒歩8分\nJR高円寺駅よりタクシー4分\n関東バス「八幡前」バス停徒歩0分",
      "showAccess": true,
      "map": "maps/od146.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od147",
      "office": "tachikawa",
      "name": "天徳院会館",
      "rooms": [],
      "address": "東京都中野区上高田1-31-4",
      "tel": "03-3361-1485",
      "access": "都営大江戸線「東中野駅」A3出口より徒歩8分\n東京メトロ東西線「落合駅」1番出口より徒歩約12分\nJR中央・総武線「東中野駅」西口より徒歩10分",
      "showAccess": true,
      "map": "maps/od147.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od148",
      "office": "tachikawa",
      "name": "宝仙寺",
      "rooms": [],
      "address": "東京都中野区中央2-33-3",
      "tel": "03-3371-7101",
      "access": "地下鉄丸ノ内線または大江戸線「中野坂上駅」徒歩5分\nバス「新宿駅西口」から都営バス9,10番乗り「宝仙寺前」下車",
      "showAccess": true,
      "map": "maps/od148.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od149",
      "office": "tachikawa",
      "name": "福寿院",
      "rooms": [],
      "address": "東京都中野区本町3-12-9",
      "tel": "03-3372-3647",
      "access": "地下鉄丸の内線(中野坂上駅にて乗換え)「中野新橋駅」下車\n青梅街道・中野警察署方面坂道を登り徒歩3分",
      "showAccess": true,
      "map": "maps/od149.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od150",
      "office": "tachikawa",
      "name": "高徳寺 新井白石記念ホール",
      "rooms": [],
      "address": "東京都中野区上高田1-2-9",
      "tel": "03-3371-6599",
      "access": "JR中央線又は大江戸線「東中野駅」(西口北側)より徒歩6分\n地下鉄東西線「落合駅」より徒歩5分\n関東バス【宿08系・新宿西口~中野駅】「東中野消防署」前下車徒歩1分",
      "showAccess": true,
      "map": "maps/od150.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od151",
      "office": "tachikawa",
      "name": "大泉橋戸会館",
      "rooms": [],
      "address": "東京都練馬区大泉町6-24-26",
      "tel": "03-3925-1325",
      "access": "西武池袋線「大泉学園駅」より徒歩12分\n西武池袋線「大泉学園駅」北口2番のりば「北園」バス停より徒歩5分",
      "showAccess": true,
      "map": "maps/od151.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od152",
      "office": "tachikawa",
      "name": "妙福寺 本應院",
      "rooms": [],
      "address": "東京都練馬区南大泉5-7-20",
      "tel": "03-5947-7676",
      "access": "西武池袋線「大泉学園駅」より徒歩12分\n西武池袋線「保谷駅」より徒歩15分",
      "showAccess": true,
      "map": "maps/od152.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od153",
      "office": "tachikawa",
      "name": "寶亀閣斎場(ほうきかく)※練馬区指定斎場",
      "rooms": [],
      "address": "東京都練馬区石神井台1-2-13",
      "tel": "03-3996-0214",
      "access": "JR中央線「荻窪駅」より西武バス(荻14)「石神井公園駅行」乗車\n西武新宿線「上井草駅」より西武バス(荻14)「石神井公園駅行」乗車\n西武池袋線「石神井公園駅」より西武バス(荻14)「荻窪駅行」乗車※いずれも「JA東京あおば」バス停下車徒歩3分",
      "showAccess": true,
      "map": "maps/od153.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od154",
      "office": "tachikawa",
      "name": "愛染院会館",
      "rooms": [],
      "address": "東京都練馬区春日町4-17-1",
      "tel": "03-5241-1567",
      "access": "都営大江戸線「練馬春日町駅」より徒歩3分",
      "showAccess": true,
      "map": "maps/od154.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od155",
      "office": "tachikawa",
      "name": "東高野会館",
      "rooms": [],
      "address": "東京都練馬区高野台3-10-3",
      "tel": "03-3995-3724",
      "access": "西武池袋線「練馬高野台駅」北口より徒歩5分\n西武池袋線「石神井公園駅」北口から徒歩10分\n西武バス「成増駅」(練高01・02)乗車「練馬高野台駅」下車",
      "showAccess": true,
      "map": "maps/od155.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od156",
      "office": "tachikawa",
      "name": "荘厳寺(光明堂)",
      "rooms": [],
      "address": "東京都練馬区氷川台3-14-26",
      "tel": "03-3933-1934",
      "access": "東京メトロ有楽町線「氷川台駅」1番出口より徒歩10分",
      "showAccess": true,
      "map": "maps/od156.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od157",
      "office": "tachikawa",
      "name": "傳通院 繊月会館",
      "rooms": [],
      "address": "東京都文京区小石川3-14-6",
      "tel": "03-3814-3701",
      "access": "東京メトロ丸の内線・南北線「後楽園駅」より徒歩10分\n都営地下鉄三田線・大江戸線「春日駅」より徒歩10分",
      "showAccess": true,
      "map": "maps/od157.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od158",
      "office": "tachikawa",
      "name": "寂円寺",
      "rooms": [],
      "address": "東京都文京区白山4-37-30",
      "tel": "03-3941-1791",
      "access": "地下鉄三田線「千石」駅下車A2出口より徒歩5~6分\n都営三田線「白山」駅徒歩5分\nバス【(水59)巣鴨駅⇔一ツ橋】または【(草63)池袋東口⇔浅草寿町】にて「白山5丁目」バス停下車徒歩4分",
      "showAccess": true,
      "map": "maps/od158.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od159",
      "office": "tachikawa",
      "name": "浄心寺会館さくらホール",
      "rooms": [],
      "address": "東京都文京区向丘2-17-6",
      "tel": "03-5834-2801",
      "access": "東京メトロ南北線「東大前駅」出口2より徒歩7分\n東京メトロ南北線「本駒込駅」出口1より徒歩7分\n都営地下鉄三田線「白山駅」出口A2より徒歩8分\n都営バス茶51東43「向丘一丁目停留所」よりすぐ",
      "showAccess": true,
      "map": "maps/od159.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od160",
      "office": "tachikawa",
      "name": "梅窓院",
      "rooms": [],
      "address": "東京都港区南青山2-26-38",
      "tel": "03-3404-8447",
      "access": "東京メトロ銀座線「外苑前駅」1b出口徒歩1分",
      "showAccess": true,
      "map": "maps/od160.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od161",
      "office": "tachikawa",
      "name": "港区 区民斎場やすらぎ会館",
      "rooms": [],
      "address": "東京都港区南青山2-34-1",
      "tel": "03-3470-3117",
      "access": "地下鉄銀座線・半蔵門線・大江戸線「青山一丁目駅」5番出口徒歩10分\n地下鉄千代田線「乃木坂駅」5番出口徒歩1分\n都営バス(品97)品川車庫~新宿駅西口「青山斎場前」下車徒歩2分",
      "showAccess": true,
      "map": "maps/od161.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od162",
      "office": "tachikawa",
      "name": "麻布山 善福寺",
      "rooms": [],
      "address": "東京都港区元麻布1丁目6番21号",
      "tel": "03-3451-7402",
      "access": "東京メトロ南北線「麻布十番駅」1番出口徒歩3分\n都営地下鉄大江戸線「麻布十番駅」7番出口徒歩3分",
      "showAccess": true,
      "map": "maps/od162.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od163",
      "office": "tachikawa",
      "name": "セレモニー目黒",
      "rooms": [],
      "address": "東京都目黒区八雲1-1-9",
      "tel": "03-5701-3777",
      "access": "【東急東横線ご利用】都立大学駅下車北口方面へ出て徒歩7~8分\n【バスをご利用】A恵32恵比寿駅--用賀駅間柿の木坂交番下車5分\nB渋34渋谷駅--東京医療センター間めぐろ区民キャンパス下車1分\nC黒07目黒駅--弦巻営業所間めぐろ区民キャンパス下車1分",
      "showAccess": true,
      "map": "maps/od163.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od164",
      "office": "tachikawa",
      "name": "圓融寺 示真殿",
      "rooms": [],
      "address": "東京都目黒区碑文谷1-22-22",
      "tel": "03-3714-6568",
      "access": "東急目黒線「洗足駅」より東急バス「渋谷駅」行き乗車「圓融寺」下車すぐ\nJR山手線「目黒駅」西口よりバス「大岡小学校」行き乗車「碑文谷二丁目」下車徒歩2分",
      "showAccess": true,
      "map": "maps/od164.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od165",
      "office": "tachikawa",
      "name": "実相会館 別館 たちばな",
      "rooms": [],
      "address": "東京都目黒区中目黒3-1-6",
      "tel": "03-3792-2257",
      "access": "東急東横線、東京メトロ日比谷線「中目黒駅」より徒歩5分",
      "showAccess": true,
      "map": "maps/od165.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od166",
      "office": "tachikawa",
      "name": "森竹会館",
      "rooms": [],
      "address": "東京都目黒区目黒本町5-8-16",
      "tel": "03-3771-3500",
      "access": "東急目蒲線「西小山駅」より徒歩3分\n(目黒駅より3つ目)",
      "showAccess": true,
      "map": "maps/od166.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od167",
      "office": "tachikawa",
      "name": "羅漢会館",
      "rooms": [],
      "address": "東京都目黒区下目黒3丁目19番1号",
      "tel": "03-3792-6758",
      "access": "JR山手線・東急目黒線・東京メトロ南北線目黒駅より...徒歩12分\n東急目黒線不動駅より...徒歩8分\n東急バス(渋41)不動尊参道バス停より...徒歩2分",
      "showAccess": true,
      "map": "maps/od167.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od168",
      "office": "tachikawa",
      "name": "宝清寺 たちばな会館",
      "rooms": [],
      "address": "東京都あきる野市小川101",
      "tel": "042-550-5868",
      "access": "JR五日市線「東秋留駅」より徒歩約15分\nJR「拝島駅」南口よりバス約10分「小川」下車 徒歩約3分",
      "showAccess": true,
      "map": "maps/od168.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od169",
      "office": "tachikawa",
      "name": "松原町コミュニティセンター",
      "rooms": [],
      "address": "東京都昭島市松原町1-3-10",
      "tel": "042-500-2273",
      "access": "JR青梅線昭島駅(南口)下車徒歩約5分",
      "showAccess": true,
      "map": "maps/od169.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od170",
      "office": "tachikawa",
      "name": "医王寺 国宝殿",
      "rooms": [],
      "address": "東京都稲城市大丸1417",
      "tel": "042-77-1568",
      "access": "JR南武線「南多摩駅」より徒歩3分\n京王線「稲城駅」タクシー5分",
      "showAccess": true,
      "map": "maps/od170.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od171",
      "office": "tachikawa",
      "name": "南山ホール",
      "rooms": [],
      "address": "東京都稲城市矢野口3567",
      "tel": "042-379-9731",
      "access": "京王相模原線「稲城駅」からタクシーで約5分、徒歩で約20分\nJR南武線「稲城長沼駅」からタクシーで約10分\n※最寄駅からメモリアルパークまでの公共交通機関はありません。\nこのため、カーナビゲーションをご利用の際は、京王相模原線「稲城駅」(稲城市東長沼3108番地)で検索していただくことをお勧めしています。",
      "showAccess": true,
      "map": "maps/od171.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od172",
      "office": "tachikawa",
      "name": "浄弘寺",
      "rooms": [],
      "address": "東京都青梅市河辺町8-19-8",
      "tel": "0428-32-1769",
      "access": "JR中央線「小作駅」より徒歩10分\n圏央道青梅インターより5分\n中央高速八王子インターより30分",
      "showAccess": true,
      "map": "maps/od172.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od173",
      "office": "tachikawa",
      "name": "青梅市民斎場・火葬場",
      "rooms": [],
      "address": "東京都青梅市長淵5-698-2",
      "tel": "0428-22-5200",
      "access": "JR青梅線「青梅駅」からタクシー約10分\nJR青梅線「河辺駅」からバス千ヶ瀬経由「明星大学」行「明星大学入口」下車徒歩10分",
      "showAccess": true,
      "map": "maps/od173.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od174",
      "office": "tachikawa",
      "name": "全龍寺 普門閣斎場",
      "rooms": [],
      "address": "東京都清瀬市中清戸1-524-1",
      "tel": "042-491-0020",
      "access": "西武池袋線「清瀬駅」北口より徒歩12分\n※またはバスで5分「水天宮前」下車徒歩1分",
      "showAccess": true,
      "map": "maps/od174.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od175",
      "office": "tachikawa",
      "name": "円福寺 双樹堂",
      "rooms": [],
      "address": "東京都清瀬市野塩3-51",
      "tel": "042-491-0753",
      "access": "西武池袋線「秋津駅」北口より徒歩約12分\nJR武蔵野線「新秋津駅」よりタクシーで約10分\n西武池袋線「清瀬駅」よりタクシー",
      "showAccess": true,
      "map": "maps/od175.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od176",
      "office": "tachikawa",
      "name": "南養寺 大定殿斎場",
      "rooms": [],
      "address": "東京都国立市谷保6218",
      "tel": "042-575-4374",
      "access": "JR南武線「矢川」駅下車、徒歩7分",
      "showAccess": true,
      "map": "maps/od176.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od177",
      "office": "tachikawa",
      "name": "應善寺",
      "rooms": [],
      "address": "東京都国立市東2-2-1",
      "tel": "042-572-0043",
      "access": "JR国立駅南口より徒歩約8分",
      "showAccess": true,
      "map": "maps/od177.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od178",
      "office": "tachikawa",
      "name": "祥應寺 きわだ斎場",
      "rooms": [],
      "address": "東京都国分寺市本多4-2-2",
      "tel": "042-321-0523",
      "access": "JR中央線「国分寺駅」北口より徒歩10分",
      "showAccess": true,
      "map": "maps/od178.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od179",
      "office": "tachikawa",
      "name": "東福寺",
      "rooms": [],
      "address": "東京都国分寺市西恋ヶ窪1-39-5",
      "tel": "042-321-1046",
      "access": "JR中央線・武蔵野線「西国分寺駅」北口より徒歩3分",
      "showAccess": true,
      "map": "maps/od179.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od181",
      "office": "tachikawa",
      "name": "鳳林院斎場",
      "rooms": [],
      "address": "東京都国分寺市並木町2-33-13",
      "tel": "042-322-1855",
      "access": "JR中央線「国立駅」北口よりバスまたはタクシー <バスをご利用>「北町公園行き」乗車「並木町バス停」下車すぐ\n<タクシーをご利用>鳳林院まで10分",
      "showAccess": true,
      "map": "maps/od181.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od182",
      "office": "tachikawa",
      "name": "延命寺会館",
      "rooms": [],
      "address": "東京都小平市天神町3-5-2",
      "tel": "042-341-0449",
      "access": "西武新宿線「小平駅」南口より徒歩15~20分\n都バス「天神町2丁目」下車\n西武バス「天神町2丁目」下車\n中央線「武蔵小金井駅」よりタクシーで15分",
      "showAccess": true,
      "map": "maps/od182.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od183",
      "office": "tachikawa",
      "name": "東礼自動車小平サポートセンター",
      "rooms": [],
      "address": "東京都小平市学園西町3-29-10",
      "tel": "042-341-4851",
      "access": "JR武蔵野線「新小平駅」より徒歩10分",
      "showAccess": true,
      "map": "maps/od183.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od184",
      "office": "tachikawa",
      "name": "セレモニーホール地蔵殿",
      "rooms": [],
      "address": "東京都小金井市前原町4-12-3",
      "tel": "042-385-1212",
      "access": "JR中央線「武蔵小金井駅」よりバス「多磨霊園駅」行き乗車「多磨霊園裏門」下車徒歩1分",
      "showAccess": true,
      "map": "maps/od184.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od185",
      "office": "tachikawa",
      "name": "太陽寺斎場",
      "rooms": [],
      "address": "東京都小金井市東町3-18-6",
      "tel": "0422-31-0505",
      "access": "JR中央線「東小金井駅」南口下車徒歩5分",
      "showAccess": true,
      "map": "maps/od185.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od186",
      "office": "tachikawa",
      "name": "幡随院徳寿庵",
      "rooms": [],
      "address": "東京都小金井市前原町3-37-1",
      "tel": "042-381-0978",
      "access": "JR中央線「武蔵小金井駅」南口下車徒歩7分",
      "showAccess": true,
      "map": "maps/od186.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od187",
      "office": "tachikawa",
      "name": "泉龍寺別院",
      "rooms": [],
      "address": "東京都狛江市元和泉1-13-18",
      "tel": "03-3489-4813",
      "access": "小田急小田原線「狛江駅」北口より徒歩1分",
      "showAccess": true,
      "map": "maps/od187.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od188",
      "office": "tachikawa",
      "name": "玉泉寺",
      "rooms": [],
      "address": "東京都狛江市東和泉3丁目10−23",
      "tel": "03-3480-2330",
      "access": "小田急線「和泉多摩川駅」より徒歩1分",
      "showAccess": true,
      "map": "maps/od188.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od189",
      "office": "tachikawa",
      "name": "メモリアルハウス多摩",
      "rooms": [],
      "address": "東京都多摩市乞田752-1",
      "tel": "042-357-5888",
      "access": "京王線・小田急線「永山駅」よりバス多摩センター・豊ヶ岡四丁目行「釜沼橋」下車5分\n京王線・小田急線「多摩センタ―駅」より永山駅・聖蹟桜ヶ丘駅行「釜沼橋」下車5分",
      "showAccess": true,
      "map": "maps/od189.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od190",
      "office": "tachikawa",
      "name": "吉祥院 アバホール",
      "rooms": [],
      "address": "東京都多摩市豊ヶ丘1-51-2",
      "tel": "042-374-3123",
      "access": "京王線・小田急線「多摩センター駅」より徒歩7分\n多摩都市モノレール「多摩センター駅」より徒歩10分",
      "showAccess": true,
      "map": "maps/od190.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od191",
      "office": "tachikawa",
      "name": "瑠璃光会館",
      "rooms": [],
      "address": "東京都多摩市東寺方1-3-15",
      "tel": "042-339-8081",
      "access": "京王線「聖蹟桜ヶ丘駅」西口より徒歩4分",
      "showAccess": true,
      "map": "maps/od191.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od192",
      "office": "tachikawa",
      "name": "はごろもホール",
      "rooms": [],
      "address": "東京都立川市羽衣町3-16-15",
      "tel": "042-595-9246",
      "access": "多摩都市モノレール立川南駅またはJR中央線立川駅南口(新宿から特快約40分・八王子から約10分\n拝島から約15分)下車タクシー約8分\nJR南武線西国立駅下車徒歩約7分",
      "showAccess": true,
      "map": "maps/od192.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od193",
      "office": "tachikawa",
      "name": "はごろもホール別館",
      "rooms": [],
      "address": "東京都立川市羽衣町3-15-13",
      "tel": "042-595-9246",
      "access": "多摩都市モノレール立川南駅またはJR中央線立川駅南口(新宿から特快約40分・八王子から約10分\n拝島から約15分)下車タクシー約8分\nJR南武線西国立駅下車徒歩約7分",
      "showAccess": true,
      "map": "maps/od193.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od194",
      "office": "tachikawa",
      "name": "無門庭園",
      "rooms": [],
      "address": "東京都立川市羽衣町3-2-5",
      "tel": "042-512-8116",
      "access": "JR南武線「西国立駅」より徒歩1分\n※立川聖苑まで(市営火葬場)お車3分",
      "showAccess": true,
      "map": "maps/od194.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od195",
      "office": "tachikawa",
      "name": "真泉院 別院",
      "rooms": [],
      "address": "東京都立川市富士見町2-6-20",
      "tel": "042-527-1916",
      "access": "JR中央線「立川駅」北口より徒歩15分\n多摩都市モノレール「立川北駅」より徒歩15分",
      "showAccess": true,
      "map": "maps/od195.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od196",
      "office": "tachikawa",
      "name": "立川市斎場",
      "rooms": [],
      "address": "東京都立川市羽衣町3-20-23",
      "tel": "042-524-1998",
      "access": "JR南武線「西国立駅」より徒歩10分\nJ R線「立川駅」南口より立川バス4番のりば「国立駅南口行」「立川病院」下車徒歩10分\nJ R線「立川駅」南口よりくるりんバス錦ルート3番のりば「立川病院」下車徒歩5分",
      "showAccess": true,
      "map": "maps/od196.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od197",
      "office": "tachikawa",
      "name": "立川聖苑(火葬場)",
      "rooms": [],
      "address": "東京都立川市羽衣町3-20-18",
      "tel": "042-522-2730",
      "access": "電車・バスご利用の場合\nJR南武線「西国立駅」より徒歩10分\nJ R線「立川駅」南口より立川バス4番のりば「国立駅南口行」「立川病院」下車徒歩10分\nJ R線「立川駅」南口よりくるりんバス錦ルート3番のりば「立川病院」下車徒歩5分",
      "showAccess": true,
      "map": "maps/od197.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od198",
      "office": "tachikawa",
      "name": "セレモニアル調布",
      "rooms": [],
      "address": "東京都調布市布田2-34-6",
      "tel": "042-499-5555",
      "access": "京王線「調布駅」北口より徒歩約2分",
      "showAccess": true,
      "map": "maps/od198.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od199",
      "office": "tachikawa",
      "name": "常性寺会堂",
      "rooms": [],
      "address": "東京都調布市国領町1-2-7",
      "tel": "042-484-7676",
      "access": "京王線「布田駅」北口より徒歩約5分\n京王線「調布駅」東口より徒歩約10分\n小田急・京王バス調布行きバス利用「布田」または「地蔵前」下車",
      "showAccess": true,
      "map": "maps/od199.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od200",
      "office": "tachikawa",
      "name": "昌翁寺菩提堂",
      "rooms": [],
      "address": "東京都調布市仙川町3-7-1",
      "tel": "03-3300-2860",
      "access": "京王線「仙川駅」徒歩約5分",
      "showAccess": true,
      "map": "maps/od200.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od201",
      "office": "tachikawa",
      "name": "金龍寺大雲閣斎場",
      "rooms": [],
      "address": "東京都調布市西つつじヶ丘2-15-22",
      "tel": "03-3300-5909",
      "access": "京王線「つつじヶ丘駅」北口より徒歩約3分",
      "showAccess": true,
      "map": "maps/od201.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od202",
      "office": "tachikawa",
      "name": "ひので斎場",
      "rooms": [],
      "address": "東京都西多摩郡日の出町平井3092",
      "tel": "042-597-2131",
      "access": "JR五日市線「武蔵増戸駅」よりタクシーで約6分\nJR五日市線「武蔵五日市駅」、JR青梅線「青梅駅」よりタクシーで約20分",
      "showAccess": true,
      "map": "maps/od202.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od203",
      "office": "tachikawa",
      "name": "(株)東礼自動車 西多摩営業所",
      "rooms": [],
      "address": "東京都西多摩郡瑞穂町箱根ヶ崎東松原2-14",
      "tel": "042-556-0402",
      "access": "※3ご面会のお時間は、当営業所では15分程度を予定しご案内しております。",
      "showAccess": false,
      "map": "maps/od203.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od204",
      "office": "tachikawa",
      "name": "瑞穂斎場",
      "rooms": [
        "大式場",
        "中式場",
        "小式場"
      ],
      "address": "東京都西多摩郡瑞穂町富士山栗原新田244",
      "tel": "042-557-0064",
      "access": "電車、タクシー:JR八高線「箱根ヶ崎駅」下車徒歩20分タクシー5分",
      "showAccess": true,
      "map": "maps/od204.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od205",
      "office": "tachikawa",
      "name": "ネオサポート",
      "rooms": [],
      "address": "東京都西多摩瑞穂町長岡2-3-24",
      "tel": "042-513-4268",
      "access": "1JR八高線「箱根ヶ崎駅」よりタクシー約6分\n2JR青梅線「羽村駅」よりタクシー約8分\n※駐車場:2台※ご面会時間:9時~16時まで15分以内でお願いいたします※ご面会は1宗家1日1回5名様以内でお願いいたします。",
      "showAccess": false,
      "map": "maps/od205.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od206",
      "office": "tachikawa",
      "name": "東禅寺別院 柳澤禅寺",
      "rooms": [],
      "address": "東京都西東京市柳沢6-7-13",
      "tel": "042-461-4521",
      "access": "西武新宿線「西武柳沢駅」南口より徒歩3分",
      "showAccess": true,
      "map": "maps/od206.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od207",
      "office": "tachikawa",
      "name": "総持寺 大日堂斎場",
      "rooms": [],
      "address": "東京都西東京市田無町3-8-12",
      "tel": "042-461-0044",
      "access": "西武新宿線「田無駅」より徒歩約5分",
      "showAccess": true,
      "map": "maps/od207.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od208",
      "office": "tachikawa",
      "name": "八王子さくらホール",
      "rooms": [],
      "address": "東京都八王子市椚田町339-1",
      "tel": "042-649-1533",
      "access": "JR八王子駅南口下車(中央線横浜線八高線)京王バス「めじろ台駅行き」に乗り「要石」バス停下車徒歩約1分(所要時間約12分)\n京王高尾線めじろ台駅下車徒歩約15分タクシーで約5分",
      "showAccess": true,
      "map": "maps/od208.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od209",
      "office": "tachikawa",
      "name": "八王子市斎場",
      "rooms": [],
      "address": "東京都八王子市山田町1681-2",
      "tel": "042-664-5707",
      "access": "京王高尾線山田駅下車0.5 km徒歩約7分\nJR「八王子駅」(中央線横浜線八高線)南口下車バス約15分\n→八王子駅南口バスターミナル7番乗場から(八90)めじろ台行(山田駅経由)、又は(八97)法政大学行(山田駅経由)南山田下車徒歩約5分下椚田公園下車徒歩約4分",
      "showAccess": true,
      "map": "maps/od209.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od210",
      "office": "tachikawa",
      "name": "宝泉寺別院",
      "rooms": [],
      "address": "東京都八王子市館町311",
      "tel": "042-665-3353",
      "access": "JR線高尾駅よりタクシーで約5分\n京王線高尾駅かめじろ台駅よりタクシーで約5分\nJR八王子駅南口より「めじろ台駅行」約25分「和田バス停」徒歩約3分\n京王線めじろ台駅より「八王子駅南口行」「ゆりのき台行」約8分",
      "showAccess": true,
      "map": "maps/od210.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od211",
      "office": "tachikawa",
      "name": "梅洞寺",
      "rooms": [],
      "address": "東京都八王子市打越町1368",
      "tel": "042-635-0072",
      "access": "京王線北野駅からタクシーで約3分徒歩約7分",
      "showAccess": true,
      "map": "maps/od211.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od212",
      "office": "tachikawa",
      "name": "楢原斎場",
      "rooms": [],
      "address": "東京都八王子市楢原町1578番地5",
      "tel": "042-620-3101",
      "access": "徒歩約7分\nJR西八王子駅下車(中央線)北口「松枝住宅」行き→バス停「四谷並木橋」下車徒歩約5分\n「楢原町」行き」→バス停「楢原町」で下車徒歩約7分\nタクシーJR西八王子駅をご利用ください",
      "showAccess": true,
      "map": "maps/od212.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od213",
      "office": "tachikawa",
      "name": "永林寺 浄光殿",
      "rooms": [],
      "address": "東京都八王子市下柚木4",
      "tel": "042-635-0072",
      "access": "京王相模線「南大沢駅」よりバス「八王子駅」「桜ヶ丘駅(殿ヶ谷戸経由)」行き乗車「由木中央小学校」下車徒歩2分",
      "showAccess": true,
      "map": "maps/od213.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od214",
      "office": "tachikawa",
      "name": "浄泉寺 観音堂",
      "rooms": [],
      "address": "東京都八王子市館町1234",
      "tel": "042-668-2330",
      "access": "JR高尾駅南口より「舘ヶ丘団地」行きバス乗車「医療センター」バス停下車徒歩約6分\n京王高尾線「狭間駅」より徒歩約13分",
      "showAccess": true,
      "map": "maps/od214.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od215",
      "office": "tachikawa",
      "name": "蓮生寺",
      "rooms": [],
      "address": "東京都八王子市別所1-19-10",
      "tel": "042-675-1221",
      "access": "京王相模線「堀之内駅」下車徒歩約10分\n堀之内駅下車「見附橋循環」(01又は02系統)で「蓮生寺」下車",
      "showAccess": true,
      "map": "maps/od215.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od216",
      "office": "tachikawa",
      "name": "雲龍寺 明珠閣",
      "rooms": [],
      "address": "東京都八王子市山田1688-2",
      "tel": "042-661-6617",
      "access": "京王高尾線「山田駅」より徒歩6分\n京王高尾線「めじろ台駅」より徒歩8分",
      "showAccess": true,
      "map": "maps/od216.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od217",
      "office": "tachikawa",
      "name": "高乗寺 龍雲閣",
      "rooms": [],
      "address": "東京都八王子市初沢町1425",
      "tel": "042-635-0072",
      "access": "JR中央線京王線高尾駅より徒歩約18分\nお車の場合圏央道高尾I.Cより約10分",
      "showAccess": true,
      "map": "maps/od217.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od218",
      "office": "tachikawa",
      "name": "羽村市富士見斎場",
      "rooms": [],
      "address": "東京都羽村市富士見平3-3-1",
      "tel": "042-555-6269",
      "access": "JR青梅線「羽村駅」より徒歩20分 タクシーで約5分",
      "showAccess": true,
      "map": "maps/od218.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od219",
      "office": "tachikawa",
      "name": "安養院会館",
      "rooms": [],
      "address": "東京都日野市平山3-5-1",
      "tel": "042-594-0117",
      "access": "電車・バスご利用の場合\n京王線「平山城址公園前」より徒歩7分\nJR中央線「豊田駅」北口より京王バス「多摩センター行」乗車5分\n「平山5丁目」下車、徒歩2分",
      "showAccess": true,
      "map": "maps/od219.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od220",
      "office": "tachikawa",
      "name": "宝泉寺(宝泉寺会館)",
      "rooms": [],
      "address": "東京都日野市日野本町3-6-9",
      "tel": "042-581-1926",
      "access": "電車・バスの場合\nJR中央線「日野駅」より徒歩3分\n京王線「高幡不動駅」下車日野行きバス利用15分",
      "showAccess": true,
      "map": "maps/od220.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od221",
      "office": "tachikawa",
      "name": "日野市営火葬場",
      "rooms": [],
      "address": "東京都日野市多摩平3-28-8",
      "tel": "042-583-8888",
      "access": "JR中央線「豊田駅」北口より徒歩15分\nJR八高線「北八王子駅」より徒歩10分\nJR中央線「豊田駅」北口よりバス1番のりば「第2中学校経由八王子行」(豊56系統)「コニカミノルタ南門」下車徒歩約3分",
      "showAccess": true,
      "map": "maps/od221.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od222",
      "office": "tachikawa",
      "name": "桃源院(紫雲・白雲)",
      "rooms": [],
      "address": "東京都日野市旭が丘1-10-4",
      "tel": "042-587-8668",
      "access": "電車・バスご利用の場合\nJR中央線「豊田駅」より徒歩15分\nJR中央線「豊田駅」より京王バス「旭が丘」下車すぐ\n中央高速道「八王子IC第二出口」より車で約15分",
      "showAccess": true,
      "map": "maps/od222.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od223",
      "office": "tachikawa",
      "name": "高幡山 金剛寺 別院 観音院",
      "rooms": [],
      "address": "東京都日野市高幡709",
      "tel": "042-591-8871",
      "access": "電車・バスご利用の場合\n京王線「高幡不動駅」、多摩都市モノレール「高幡不動駅」より徒歩3分\nJR中央線「日野駅」よりバス約15分\n中央高速道「国立・府中IC」よりお車約10分",
      "showAccess": true,
      "map": "maps/od223.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od224",
      "office": "tachikawa",
      "name": "浄牧院 大空会館",
      "rooms": [],
      "address": "東京都東久留米市大門町1-3-4",
      "tel": "042-471-0019",
      "access": "西武池袋線東久留米駅下車東口より徒歩約5分",
      "showAccess": true,
      "map": "maps/od224.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od225",
      "office": "tachikawa",
      "name": "エルシーホール",
      "rooms": [],
      "address": "東京都東村山市本町2-19-36",
      "tel": "",
      "access": "西武国分寺線「東村山駅」東口より府中街道沿い徒歩3分\n西武新宿線「東村山駅」東口より府中街道沿い徒歩3分",
      "map": "maps/od225_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 54.0,
        "y": 52.5,
        "keep": [
          [
            38.0,
            42.5
          ],
          [
            38.0,
            42.4
          ]
        ]
      }
    },
    {
      "id": "od226",
      "office": "tachikawa",
      "name": "ベルホール",
      "rooms": [],
      "address": "東京都東村山市恩多町2-41-3",
      "tel": "042-395-3220",
      "access": "西武新宿線「久米川駅」北口より徒歩13~15分\n※タクシー乗り場は「南口」です。\n西武新宿線「小平駅」北口より徒歩14~15分(小平霊園内を通ります)※タクシー乗り場は「南口」です。",
      "showAccess": true,
      "map": "maps/od226.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od227",
      "office": "tachikawa",
      "name": "光明院斎場",
      "rooms": [],
      "address": "東京都府中市分梅町1-13-1",
      "tel": "042-361-2792",
      "access": "京王線/JR南武線「分倍河原駅」より徒歩5分",
      "showAccess": true,
      "map": "maps/od227.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od228",
      "office": "tachikawa",
      "name": "多磨葬祭場・日華斎場",
      "rooms": [],
      "address": "東京都府中市多磨町2-1-1",
      "tel": "042-361-2174",
      "access": "京王線「多磨霊園駅」京王バス(武蔵小金井南口行)「多磨霊園表門前」下車\n徒歩10分\n京王線「東府中駅」ちゅうバス(多磨町ルート)「多磨葬祭場前」下車\nJR中央線「武蔵小金井駅」南口、京王バス(多磨霊園駅行)「多磨町」下車",
      "showAccess": true,
      "map": "maps/od228.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od229",
      "office": "tachikawa",
      "name": "府中の森市民聖苑",
      "rooms": [],
      "address": "東京都府中市浅間町1-3",
      "tel": "042-367-7788",
      "access": "京王線「東府中駅」北口から徒歩約12分\n京王線「府中駅」タクシーにて約5分",
      "showAccess": true,
      "map": "maps/od229.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od230",
      "office": "tachikawa",
      "name": "正覚寺",
      "rooms": [],
      "address": "東京都府中市栄町1-5-9",
      "tel": "042-361-7104",
      "access": "バス\nJR中央線「国分寺駅」南口から「府中駅」行、「栄町交番北」下車\n京王線「府中駅」より「国分寺駅」行、「栄町交番北」下車\nタクシー",
      "showAccess": true,
      "map": "maps/od230.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od231",
      "office": "tachikawa",
      "name": "長徳寺(長徳禅寺)",
      "rooms": [],
      "address": "東京都福生市福生613",
      "tel": "042-553-0083",
      "access": "JR青梅線「福生駅」西口よりタクシー4分、または、徒歩15分",
      "showAccess": true,
      "map": "maps/od231.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od232",
      "office": "tachikawa",
      "name": "いずみ会館",
      "rooms": [],
      "address": "東京都町田市真光寺町337-16",
      "tel": "042-736-2233",
      "access": "小田急線「鶴川駅」よりバス約10分\n神奈中バス1番乗り場から21・22系統の「若葉台駅行」に乗車、約10分でバス停「入谷戸(町田いずみ浄苑・フォレストパーク前)」下車、直前です。\n神奈中・小田急バス4番乗り場から26系統の「真光寺公園行」に乗車、約10分でバス停「真光寺公園」下車、",
      "showAccess": true,
      "map": "maps/od232.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od233",
      "office": "tachikawa",
      "name": "みなみ会館",
      "rooms": [],
      "address": "東京都町田市旭町1-22-5",
      "tel": "042-722-3232",
      "access": "バスをご利用の場合JR横浜線、小田急線「町田駅」町田バスセンター467番乗り場より市民病院経由に乗車(行き先問わず)、「森野3丁目」下車徒歩8分\nタクシーをご利用の場合「町田駅」より約2km 10分以内",
      "showAccess": true,
      "map": "maps/od233.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od234",
      "office": "tachikawa",
      "name": "アシスト多摩境",
      "rooms": [],
      "address": "東京都町田市小山ヶ丘3丁目22-8",
      "tel": "042-775-6678",
      "access": "京王相模線「多摩境駅」A2東口より徒歩3分",
      "showAccess": true,
      "map": "maps/od234.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od235",
      "office": "tachikawa",
      "name": "メモリアルフォレスト多摩「竹葉庭」",
      "rooms": [],
      "address": "東京都町田市小野路2356-2",
      "tel": "0120-75-1121",
      "access": "電車・バスをご利用の場合京王線・小田急線永山駅【桜24】鶴川駅行「湯船」下車徒歩3分\n京王線・小田急線永山駅【桜24】鶴川駅行「湯船」下車徒歩3分\n京王線聖蹟桜ヶ丘駅【桜24】鶴川駅行「湯船」下車徒歩3分\n小田急線鶴川駅【多04】多摩センター駅行・【桜24】聖蹟桜ヶ丘駅行「湯船」下車徒歩3分",
      "showAccess": true,
      "map": "maps/od235.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od236",
      "office": "tachikawa",
      "name": "千手院 岩子会館",
      "rooms": [],
      "address": "東京都町田市小野路町2057",
      "tel": "042-735-2151",
      "access": "電車、バスをご利用の場合小田急線「鶴川駅」より5番乗り場発のバス乗車、「岩子山」下車直ぐ",
      "showAccess": true,
      "map": "maps/od236.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od237",
      "office": "tachikawa",
      "name": "南多摩斎場",
      "rooms": [],
      "address": "東京都町田市上小山田町2147番地",
      "tel": "042-797-7641",
      "access": "電車ご利用の場合京王相模線「南大沢駅」よりタクシー8分\nJR横浜線「相模原駅」よりタクシー15分",
      "showAccess": true,
      "map": "maps/od237.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od238",
      "office": "tachikawa",
      "name": "寿量寺総合斎場 安心殿",
      "rooms": [],
      "address": "東京都町田市図師町997-7",
      "tel": "042-791-0927",
      "access": "電車・バスをご利用の場合\nJR横浜線・小田急線「町田駅」町田駅バスセンターより小山田桜台行き(3番線)バスで、「忠生四丁目」バス停下車徒歩3分\nJR横浜線「淵野辺駅」より小山田桜台行き野津田車庫行きバスで「桜美林学園東」バス停下車徒歩3分",
      "showAccess": true,
      "map": "maps/od238.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od239",
      "office": "tachikawa",
      "name": "浄運寺会館",
      "rooms": [],
      "address": "東京都町田市原町田6-21-28",
      "tel": "042-722-2460",
      "access": "JR横浜線・小田急線「町田駅」より徒歩5分",
      "showAccess": true,
      "map": "maps/od239.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od240",
      "office": "tachikawa",
      "name": "緑山メモリアルパーク",
      "rooms": [],
      "address": "東京都町田市三輪緑山4-25-8",
      "tel": "044-981-1210",
      "access": "電車・バスでお越しの方小田急小田原線「鶴川駅」下車\n改札口を出て右方向へ進むとバスターミナルがあります。\n各所へは下記のバスをご利用ください。\n緑山メモリアルパークへは4番乗り場より、鶴08系統「緑山住宅循環」で「ゆりの木通り」下車徒歩10分",
      "showAccess": true,
      "map": "maps/od240.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od241",
      "office": "tachikawa",
      "name": "蓮清寺 敬信殿",
      "rooms": [],
      "address": "東京都町田市能ケ谷2-15-38",
      "tel": "042-735-3501",
      "access": "小田急線「鶴川駅」下車、徒歩約2分。",
      "showAccess": true,
      "map": "maps/od241.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od242",
      "office": "tachikawa",
      "name": "高蔵寺 光明会館",
      "rooms": [],
      "address": "東京都町田市三輪町1739",
      "tel": "044-989-5300",
      "access": "電車・バスでお越しの方小田急小田原線「鶴川駅」下車\n改札口を出て右方向へ進むとバスターミナルがあります。\n各所へは下記のバスをご利用ください。\n1つ目の信号「中央入口」を左折。1kmほど直進し、2つ目の信号の先の右側2.鶴川駅方面から鶴川駅東口交差点を「こどもの国」方向へ陸橋を越え、1つ目の信号「岡上駐在所前」を左折。突き当りの信号を左折したすぐ右側",
      "showAccess": true,
      "map": "maps/od242.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od243",
      "office": "tachikawa",
      "name": "やすらぎ都民斎場",
      "rooms": [],
      "address": "東京都三鷹市新川3丁目18番10号",
      "tel": "0422-79-2666",
      "access": "JR中央線「三鷹駅」(南口)8番「野ヶ谷」行約15分\n「南新川」バス停下車\nJR中央線「吉祥寺駅」(南口)6番「野ヶ谷」または「深大寺」行約15分\n「南新川」バス停下車",
      "showAccess": true,
      "map": "maps/od243.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od244",
      "office": "tachikawa",
      "name": "威徳院明月会館",
      "rooms": [],
      "address": "東京都三鷹市新川2-1-17",
      "tel": "0422-43-1965",
      "access": "JR中央線「吉祥寺駅」公園口(南口)小田急バス2「千歳烏山駅」行、約10分「天神前」バス停下車徒歩1分\nJR中央線「三鷹駅」(南口)シティバス乗車「六中前」バス停下車徒歩1分\n京王線「千歳烏山駅」(旧甲州街道沿い)から小田急バス「吉祥寺駅」行、約10分「天神前」バス停下車徒歩1分",
      "showAccess": true,
      "map": "maps/od244.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od245",
      "office": "tachikawa",
      "name": "春清寺斎場",
      "rooms": [],
      "address": "東京都三鷹市新川4-4-22",
      "tel": "0422-44-0031",
      "access": "JR中央線「三鷹駅」よりバス「仙川」行、約18分\n「コミュニティセンター西・春清寺前」バス停下車\nJR中央線「吉祥寺駅」よりバス「仙川」行、約18分\n「コミュニティセンター西・春清寺前」バス停下車",
      "showAccess": true,
      "map": "maps/od245.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od246",
      "office": "tachikawa",
      "name": "法専寺",
      "rooms": [],
      "address": "東京都三鷹市上連雀2-5-13",
      "tel": "0422-49-1581",
      "access": "JR中央線「三鷹駅」南口下車徒歩約5分\n※駐車台数に限りがありますのでなるべく電車、バスでお越し下さい。",
      "showAccess": true,
      "map": "maps/od246.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od247",
      "office": "tachikawa",
      "name": "禅林寺霊泉斎場",
      "rooms": [],
      "address": "東京都三鷹市下連雀4-18-20",
      "tel": "0422-44-8365",
      "access": "JR中央線「三鷹駅」南口下車徒歩10分\nJR中央線「三鷹駅」より小田急バス「八幡前」バス停下車",
      "showAccess": true,
      "map": "maps/od247.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od248",
      "office": "tachikawa",
      "name": "源正寺 太子堂",
      "rooms": [],
      "address": "東京都武蔵野市緑町1-6-7",
      "tel": "0422-51-2405",
      "access": "JR中央線「三鷹駅」北口から関東バス2番乗場柳沢駅行・東伏見駅北口行乗車約7分武蔵野営業所下車進行方向徒歩3分\nJR「吉祥寺駅」北口下車関東バス1番・2番乗場桜堤団地・向台5丁目関前西公園・柳沢駅・電通裏行乗車約15分武蔵野営業所下車徒歩3分",
      "showAccess": true,
      "map": "maps/od248.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od249",
      "office": "tachikawa",
      "name": "厚木市斎場",
      "rooms": [],
      "address": "神奈川県厚木市下古沢548番地",
      "tel": "046-281-8595",
      "access": "電車・バスをご利用の場合厚木バスセンターから11番乗り場より厚木46系統台ノ上・上古沢経由上分行厚木47系統毛利台団地経由上分行厚木32系統台ノ上・上古沢経由旗谷下行「上分」下車。",
      "showAccess": true,
      "map": "maps/od249.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od250",
      "office": "tachikawa",
      "name": "愛川聖苑",
      "rooms": [],
      "address": "神奈川県愛川町棚沢941番地の1",
      "tel": "046-285-9411",
      "access": "タクシーをご利用の場合小田急線「本厚木駅」(北口)から約20分\nバスをご利用の場合小田急線「本厚木駅」下車「厚木バスセンター」発、「上三増」行、または「愛川バスセンター」行バスで約40分「一本松」下車、徒歩約30分。",
      "showAccess": true,
      "map": "maps/od250.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od251",
      "office": "tachikawa",
      "name": "かわさき北部斎苑",
      "rooms": [],
      "address": "神奈川県川崎市高津区下作延6丁目18番1号",
      "tel": "044-822-3171",
      "access": "電車をご利用の場合JR南武線「津田山駅」下車徒歩7分\n自家用車をご利用の場合国道246号線を利用の場合は津田山陸橋を、東京方面からは右折、横浜方面からは左折し、南武沿線道路に入る。立川方面に向かい、津田山駅から約200m先の信号「かわさき北部斎苑入口」を右折。",
      "showAccess": true,
      "map": "maps/od251.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od252",
      "office": "tachikawa",
      "name": "かわさき南部斎苑",
      "rooms": [],
      "address": "神奈川県川崎市川崎区夜光3丁目2番7号",
      "tel": "044-277-8146",
      "access": "電車・バスをご利用の場合JR川崎駅東口よりバス\n1番乗り場臨港バス水江町又はエリーパワー前行き「池上町」下車徒歩5分43\n6番乗り場川崎市営バスかわさき南部斎苑経由塩浜営業所行き「かわさき南部斎苑」下車\n14番乗り場川崎市営バス塩浜行き「かわさき南部斎苑」下車",
      "showAccess": true,
      "map": "maps/od252.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od253",
      "office": "tachikawa",
      "name": "セルディア館 セレモニーホール家族想",
      "rooms": [],
      "address": "神奈川県川崎市高津区北見方1-10-26",
      "tel": "042-822-0600",
      "access": "東急東横線『武蔵小杉駅』からバス12分『下野毛』下車徒歩3分\n田園都市線『溝の口』からバス10分『下野毛』下車徒歩3分\n田園都市線『二子新地』から徒歩15分",
      "showAccess": true,
      "map": "maps/od253.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od254",
      "office": "tachikawa",
      "name": "モルーグ宮前",
      "rooms": [],
      "address": "神奈川県川崎市宮前区潮見台9-2",
      "tel": "044-863-8167",
      "access": "東急田園都市線「たまプラーザ駅」「あざみ野駅」から\n小田急線「新百合ヶ丘駅」からバス利用「潮見台」バス停下車徒歩2分",
      "showAccess": true,
      "map": "maps/od254.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od255",
      "office": "tachikawa",
      "name": "大蓮寺 照曜会館",
      "rooms": [],
      "address": "神奈川県川崎市高津区久本2-8-5",
      "tel": "044-866-2688",
      "access": "東急田園都市線・溝の口駅から徒歩8分程度\nJR南武線・武蔵溝ノ口駅から徒歩8分程度\n第三京浜川崎インターより5分\n東名高速用賀インターより15分",
      "showAccess": true,
      "map": "maps/od255.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od256",
      "office": "tachikawa",
      "name": "妙蓮寺斎場",
      "rooms": [],
      "address": "神奈川県横浜市港北区菊名2-1-5",
      "tel": "045-431-4411",
      "access": "東急東横線「妙蓮寺駅」すぐ",
      "showAccess": true,
      "map": "maps/od256.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od257",
      "office": "tachikawa",
      "name": "宗三寺 養光閣",
      "rooms": [],
      "address": "神奈川県川崎市川崎区砂子1-4-3",
      "tel": "044-222-5051",
      "access": "京急「川崎駅」徒歩3分\nJR[川崎駅]徒歩5分",
      "showAccess": true,
      "map": "maps/od257.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od258",
      "office": "tachikawa",
      "name": "宮前シティホール",
      "rooms": [],
      "address": "神奈川県川崎市宮前区菅生4-17-2",
      "tel": "044-975-4194",
      "access": "タクシー\n東急田園都市線「宮前平駅」より3.5km(タクシー約10分)\n東急田園都市線「たまプラーザ駅」より3.5km(タクシー約10分)",
      "showAccess": true,
      "map": "maps/od258.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od259",
      "office": "tachikawa",
      "name": "常念寺 栗平会館",
      "rooms": [],
      "address": "神奈川県川崎市麻生区栗木203",
      "tel": "044-988-0205",
      "access": "小田急多摩線「栗平駅南口徒歩5分\n中央高速 [稲城インター]より15分",
      "showAccess": true,
      "map": "maps/od259.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od260",
      "office": "tachikawa",
      "name": "春秋苑 青蓮堂",
      "rooms": [],
      "address": "神奈川県川崎市多摩区南生田8丁目1-2",
      "tel": "044-955-8640",
      "access": "小田急多摩線「生田駅」徒歩10分",
      "showAccess": true,
      "map": "maps/od260.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od261",
      "office": "tachikawa",
      "name": "法田寺 釈迦堂",
      "rooms": [],
      "address": "神奈川県川崎市中原区上平間247-1",
      "tel": "044-511-7676",
      "access": "JR南武線「平間駅」徒歩6分",
      "showAccess": true,
      "map": "maps/od261.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od262",
      "office": "tachikawa",
      "name": "西光寺 不動殿",
      "rooms": [],
      "address": "神奈川県川崎市麻生区黒川41-1",
      "tel": "044-988-6351",
      "access": "小田急多摩線「黒川駅」より徒歩5分\n京王相模線「若葉台駅」より徒歩8分",
      "showAccess": true,
      "map": "maps/od262.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od263",
      "office": "tachikawa",
      "name": "長善寺 念仏堂 光寿会館",
      "rooms": [],
      "address": "神奈川県川崎市宮前区東有馬5-11-1",
      "tel": "044-866-1602",
      "access": "横浜市営地下鉄グリーンライン「北山田駅」徒歩18分\n鷺沼駅より東急又は市営バス3番乗り場小杉駅、新城駅行き8分「下有馬」下車3分\n東急田園都市線「鷺沼駅」よりタクシーにて7分",
      "showAccess": true,
      "map": "maps/od263.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od264",
      "office": "tachikawa",
      "name": "長徳寺 観照堂",
      "rooms": [],
      "address": "神奈川県横浜市都筑区牛久保西3-9-1",
      "tel": "045-914-8010",
      "access": "横浜市営地下鉄ブルーライン「センター北駅」より徒歩13分\n東急バス「鷺沼駅行」乗車、「長徳寺前」下車 徒歩すぐ",
      "showAccess": true,
      "map": "maps/od264.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od265",
      "office": "tachikawa",
      "name": "雪月花",
      "rooms": [],
      "address": "神奈川県川崎市宮前区宮前平1-6-14",
      "tel": "044-872-7621",
      "access": "東急田園都市線「宮前平駅」徒歩8分「宮崎台駅」徒歩10分",
      "showAccess": true,
      "map": "maps/od265.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od266",
      "office": "tachikawa",
      "name": "宗仲寺 ホール摩耶",
      "rooms": [],
      "address": "神奈川県座間市座間1-3300",
      "tel": "046-254-9700",
      "access": "小田急線「相武台駅」下車相武台下行きバス乗車「宗仲寺前」下車すぐ\nJR相模線「相武台下駅」下車徒歩5分",
      "showAccess": true,
      "map": "maps/od266.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od267",
      "office": "tachikawa",
      "name": "星谷寺 清星殿",
      "rooms": [],
      "address": "神奈川県座間市入谷西3-12-22",
      "tel": "046-251-2266",
      "access": "小田急小田原線「座間駅」から徒歩5分",
      "showAccess": true,
      "map": "maps/od267.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od268",
      "office": "tachikawa",
      "name": "東礼神奈川サポートセンター",
      "rooms": [],
      "address": "神奈川県座間市小松原1-18-14",
      "tel": "046-251-1232",
      "access": "小田急線「南林間駅」からタクシーで約5分",
      "showAccess": true,
      "map": "maps/od268.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od269",
      "office": "tachikawa",
      "name": "ホール縁",
      "rooms": [],
      "address": "神奈川県相模原市南区麻溝台1-8-10",
      "tel": "042-705-3204",
      "access": "小田急線「相模大野駅」からバス。\n「麻溝台1丁目」下車徒歩3分",
      "showAccess": true,
      "map": "maps/od269.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od270",
      "office": "tachikawa",
      "name": "一進寺",
      "rooms": [],
      "address": "神奈川県相模原市中央区千代田1-6-17",
      "tel": "042-752-9531",
      "access": "JR横浜線相模原駅・淵野辺駅又はJR相模線上溝駅各駅よりタクシーで約8分\nバスをご利用の場合JR横浜線相模原駅神奈中バスターミナルより市役所経由のバス乗車。\n市役所前バス停より下車し、上溝方面へ徒歩4分",
      "showAccess": true,
      "map": "maps/od270.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od271",
      "office": "tachikawa",
      "name": "寶泉寺客殿",
      "rooms": [],
      "address": "神奈川県相模原市緑区川尻4562",
      "tel": "042-782-8800",
      "access": "JR橋本駅北口よりバス「法政大学行(城山経由)」「小松橋停留所」下車徒歩5分\nJR橋本駅南口よりバス「若葉台行若葉台中央停留所」下車徒歩10分",
      "showAccess": true,
      "map": "maps/od271.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od272",
      "office": "tachikawa",
      "name": "本弘寺 鳳凰殿",
      "rooms": [],
      "address": "神奈川県相模原市中央区並木1-3-2",
      "tel": "042-752-3870",
      "access": "電車・タクシー・バスを利用の場合横浜線「淵野辺駅」南口よりタクシー10分。徒歩で21分\n横浜線「淵野辺駅」南口よりバス水郷田名行、半原行(上溝・上田名経由)、上溝団地循環乗車「栄公園前」下車徒歩2分\n自家用車を利用の場合(東名高速「横浜町田インター」方面より)国道16号線「淵野辺」信号交差点左折道なり5つ目信号「弥栄東・西校入口」交差点左折50メートル先右側です",
      "showAccess": true,
      "map": "maps/od272.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od273",
      "office": "tachikawa",
      "name": "清水寺 葬祭ホール瑞龍殿",
      "rooms": [],
      "address": "神奈川県相模原市南区下溝1457",
      "tel": "042-778-0644",
      "access": "JR相模線「下溝駅」から徒歩6分",
      "showAccess": true,
      "map": "maps/od273.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od274",
      "office": "tachikawa",
      "name": "相模原市営斎場",
      "rooms": [],
      "address": "神奈川県相模原市南区古淵5-26-1",
      "tel": "042-744-3330",
      "access": "JR「古淵駅」より徒歩14分\nJR「相模原駅」からバス「市営斎場入口」下車徒歩5分\n小田急線「相模大野駅」からバス「市営斎場入口」下車徒歩5分",
      "showAccess": true,
      "map": "maps/od274.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od275",
      "office": "tachikawa",
      "name": "日本庭園陵墓 紅葉亭 想天",
      "rooms": [],
      "address": "神奈川県相模原市南区磯部2633-2",
      "tel": "0120-143-032",
      "access": "圏央道相模原愛川インターチェンジより車で約7分\n県道507号村富線「相模原公園入口」より車で約8分\n電車・バスをご利用の場合\n小田急線「相武台前駅」2番乗り場より相27相模原駅南口行き「若草小学校前」下車徒歩約12分",
      "showAccess": true,
      "map": "maps/od275.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od276",
      "office": "tachikawa",
      "name": "西善寺",
      "rooms": [],
      "address": "神奈川県相模原市南区双葉1-14-2",
      "tel": "042-745-7878",
      "access": "小田急相模大野駅北口よりバス(大55麻溝車庫行)(大58さがみ緑風園前行、または大59北里大学病院・北里大学行)、「麻溝台中学校入口」より徒歩5分\n小田急相模原駅よりバス(古09古淵駅行)または(町09町田バスセンター行)「双葉小学校前」より徒歩3分\nJR古淵駅よりバス(古09小田急相模原駅行)、「双葉小学校前」より徒歩3分\nJR横浜線相模原駅、淵野辺駅またはJR相模線上溝駅よりタクシーで約8分",
      "showAccess": true,
      "map": "maps/od276.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od277",
      "office": "tachikawa",
      "name": "釋迦堂 暁心殿",
      "rooms": [],
      "address": "神奈川県相模原市南区上鶴間本町3-8-2",
      "tel": "042-742-2641",
      "access": "JR横浜線「町田駅」より徒歩5分\n小田急線「町田駅」より徒歩8分",
      "showAccess": true,
      "map": "maps/od277.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od278",
      "office": "tachikawa",
      "name": "延命寺 遍照閣会館",
      "rooms": [],
      "address": "神奈川県逗子市逗子3-1-17",
      "tel": "046-873-9322",
      "access": "JR逗子駅(東口)より徒歩5分\n京浜急行逗子・葉山駅(北口)より徒歩3分\n横浜横須賀道路逗子インターチェンジから逗子駅方面へ直進3km",
      "showAccess": true,
      "map": "maps/od278.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od279",
      "office": "tachikawa",
      "name": "茅ヶ崎市斎場",
      "rooms": [],
      "address": "神奈川県茅ヶ崎市芹沢1700番地",
      "tel": "0467-53-1505",
      "access": "JR東海道線茅ヶ崎駅(北口)よりタクシーにて20分から25分\nJR東海道線辻堂駅(北口)よりタクシーにて20分から25分\nJR相模線寒川駅(北口)よりタクシーにて10分から15分",
      "showAccess": true,
      "map": "maps/od279.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od280",
      "office": "tachikawa",
      "name": "乗蓮寺会館",
      "rooms": [],
      "address": "神奈川県平塚市札場町15-26",
      "tel": "0463-22-2363",
      "access": "JR東海道線平塚駅よりタクシーで約5分徒歩15分\n新地バス停から徒歩2分(133m)\n須賀四ツ角バス停から徒歩2分(137m)\n札の辻バス停から徒歩3分(222m)",
      "showAccess": true,
      "map": "maps/od280.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od281",
      "office": "tachikawa",
      "name": "善通寺 関東別院",
      "rooms": [],
      "address": "神奈川県座間市相模が丘4-73-26",
      "tel": "046-266-0615",
      "access": "小田急小田原線「小田急相模原駅」より神奈川中央交通バス「イオンモール座間行」乗車（約15分）、「イオンモール座間」下車\n小田急江ノ島線「南林間駅」より神奈川中央交通バス「イオンモール座間行」乗車（約15分）、「イオンモール座間」下車\n小田急小田原線「小田急相模原駅」よりタクシーで約10分",
      "showAccess": true,
      "map": "maps/od281.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od282",
      "office": "tachikawa",
      "name": "要法寺会館",
      "rooms": [],
      "address": "神奈川県平塚市平塚4-10-10",
      "tel": "0463-34-0618",
      "access": "JR東海道線「平塚駅」西口よりタクシーで約10分\nJR東海道線「平塚駅」北口より小田原駅行(平44)国府津駅行(平41)、大磯駅行(平48)二宮駅(平46平47)などのバスで「豊田道」下車徒歩2分",
      "showAccess": true,
      "map": "maps/od282.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od283",
      "office": "tachikawa",
      "name": "藤沢市斎場",
      "rooms": [],
      "address": "神奈川県藤沢市大庭3761番地",
      "tel": "0466-87-5589",
      "access": "電車・バスをご利用の場合「辻堂駅」北口(2番乗り場)大庭隧道経由湘南ライフタウン、湘南台駅西口、慶応中高降車場、慶応大学行き乗車、「西高校前」下車。\n「藤沢駅」北口(7番乗り場)大庭隧道経由湘南ライフタウン行き乗車、「西高校前」下車。\n「湘南台駅」西口(3番乗り場)大庭隧道経由辻堂駅北口行き乗車、「西高校前」下車。\n大庭台霊園正門は西高校前バス停から見える位置にあります。",
      "showAccess": true,
      "map": "maps/od283.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od284",
      "office": "tachikawa",
      "name": "大和斎場",
      "rooms": [],
      "address": "神奈川県大和市西鶴間8-10-8",
      "tel": "046-264-5566",
      "access": "小田急江ノ島線「鶴間駅」より徒歩約20分 タクシーで約5分\n相模鉄道線「さがみ野駅」「相模大塚駅」よりタクシーで約5分\nお車の場合 国道246号線大和厚木バイパス上草柳交差点（陸橋）を鶴間駅方面へ、一つ目の信号『大和斎場入口』を左折してすぐ",
      "showAccess": true,
      "map": "maps/od284.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od285",
      "office": "tachikawa",
      "name": "セレモ西横",
      "rooms": [],
      "address": "神奈川県横浜市西区浜松町12-5",
      "tel": "045-243-4949",
      "access": "横浜市営バス9・32・53・68・102・106・212系統浜松町下車\n神奈中バス旭4・横4系統浜松町下車\n横相鉄バス浜4系統浜松町下車",
      "showAccess": true,
      "map": "maps/od285.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od286",
      "office": "tachikawa",
      "name": "一休庵 久保山斎場",
      "rooms": [],
      "address": "神奈川県横浜市西区元久保町3-13",
      "tel": "045-231-1919",
      "access": "JR横須賀線保土ヶ谷駅下車\nバス/東口より歩道橋渡り市営バス32番関内駅北口行県庁前行久保山霊堂前下車後方向徒歩3分\nバス/正面バス停市営バス32番保土ヶ谷車庫行久保山霊堂前下車進行方向徒歩3分",
      "showAccess": true,
      "map": "maps/od286.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od287",
      "office": "tachikawa",
      "name": "円満寺霊殿",
      "rooms": [],
      "address": "神奈川県横浜市西区久保町52",
      "tel": "045-241-4383",
      "access": "国道1号線横浜駅方面より「西横浜駅前」信号左折50m先最初の信号右折、70m先の久保町公園を道なり斜め左に進み、道なり600m先右側",
      "showAccess": true,
      "map": "maps/od287.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od288",
      "office": "tachikawa",
      "name": "大林寺 山水閣",
      "rooms": [],
      "address": "神奈川県横浜市緑区長津田6-2-7",
      "tel": "045-983-8400",
      "access": "JR横浜線・東急田園都市線「長津田駅」南口から徒歩3分",
      "showAccess": true,
      "map": "maps/od288.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od290",
      "office": "tachikawa",
      "name": "宝積寺テラノホール",
      "rooms": [],
      "address": "神奈川県横浜市磯子区上町7-137",
      "tel": "045-751-4300",
      "access": "◎市バス\n横浜方面より横浜駅東口バスターミナルより乗車。110系統杉田行杉田平和町行\n大船、磯子方面よりJR磯子駅前より乗車110系統横浜行。113系統桜木町行。\nバス停「根岸」「天神橋」より徒歩4分",
      "showAccess": true,
      "map": "maps/od290.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od291",
      "office": "tachikawa",
      "name": "小西斎場",
      "rooms": [],
      "address": "神奈川県横浜市西区元久保町2-31",
      "tel": "045-231-1894",
      "access": "京急線「南太田駅」より徒歩約10分\n京急線「黄金町駅」より市営バス32系統「保土ケ谷車庫前」行、「久保山霊堂前」下車 徒歩1分\nJR横須賀線「保土ケ谷駅」東口より市営バス32系統、「久保山霊堂前」下車 徒歩1分",
      "showAccess": true,
      "map": "maps/od291.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od292",
      "office": "tachikawa",
      "name": "旭斎場",
      "rooms": [],
      "address": "神奈川県横浜市旭区下川井町1556−7",
      "tel": "045-453-8640",
      "access": "相模鉄道本線「三ツ境駅」よりタクシーで約10分\n相模鉄道本線「三ツ境駅」北口よりバス116系統（地区公園経由）、「程ヶ谷カントリークラブ前」下車 徒歩2分",
      "showAccess": true,
      "map": "maps/od292.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od293",
      "office": "tachikawa",
      "name": "朝陽の杜墓苑 東の丘",
      "rooms": [],
      "address": "神奈川県横浜市保土ヶ谷区上菅田1727-3",
      "tel": "0120-75-1121",
      "access": "第三京浜道路港北I.Cより車で約11分\n東名高速横浜青葉I.Cより車で約13分\n◎電車・バスをご利用の場合\nJR横浜線鴨居駅南口より横浜市営バス又は神奈中バス119鴨井駅行き循環「さわやか苑前」下車徒歩1分",
      "showAccess": true,
      "map": "maps/od293.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od294",
      "office": "tachikawa",
      "name": "本覺寺斎場",
      "rooms": [],
      "address": "神奈川県横浜市神奈川区高島台1-2",
      "tel": "045-322-0191",
      "access": "京浜急行「神奈川駅」より徒歩3分○「横浜駅」きた西口より徒歩10分\n東急東横線「反町駅」より徒歩6分○JR「東神奈川駅」より徒歩14分\nバス○横浜市営バス「青木橋」停留所より徒歩1分\n首都高速「東神奈川」「横浜駅東口」「横浜駅西口」各出口",
      "showAccess": true,
      "map": "maps/od294.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od295",
      "office": "tachikawa",
      "name": "東照寺会館",
      "rooms": [],
      "address": "神奈川県横浜市港北区綱島西1-13-16",
      "tel": "045-547-8794",
      "access": "電車ご利用の場合東急東横線綱島駅下車西口より徒歩3分(ファミリーマート横)\nお車ご利用の場合綱島駅周辺はよく渋滞しますのでお時間に余裕をもってお越し下さい。\n高速道路を利用される場合は第三京浜都筑インターが大変便利です。\n(インターから約15分)",
      "showAccess": true,
      "map": "maps/od295.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od296",
      "office": "tachikawa",
      "name": "横浜市久保山斎場",
      "rooms": [],
      "address": "神奈川県横浜市西区元久保町3番1号",
      "tel": "045-231-3060",
      "access": "電車・バスをご利用の場合京浜急行線「黄金町駅」、JR横須賀線「保土ケ谷駅」、相鉄線「西横浜駅」のいずれかの駅から、バスをご利用ください。\n「黄金町駅」からの行き方(所要時間:約6分)黄金町駅前から、市営バス32系統「保土ケ谷車庫前」行きに乗車、「久保山霊堂前」で下車。\n「保土ケ谷駅」からの行き方(所要時間:約11分)保土ケ谷駅東口から、市営バス32系統「日本大通り駅県庁前」行き、または「市庁前」行きに乗車、「久保山霊堂前」で下車。\n「西横浜駅」からの行き方(所要時間:約15分)西横浜駅から出て「水道道」乗り場から、市営バス32系統「日本大通り駅県庁前」行き、または「市庁前行き」に乗車し、「久保山霊堂前」で下車。",
      "showAccess": true,
      "map": "maps/od296.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od297",
      "office": "tachikawa",
      "name": "横浜市久保山霊堂",
      "rooms": [],
      "address": "神奈川県横浜市西区元久保町1-1",
      "tel": "045-231-7343",
      "access": "電車・バスをご利用の場合京浜急行「黄金町駅」前から、市営バス32系統「保土ケ谷車庫行き」に乗車し、「久保山霊堂前」で下車。\nJR横須賀線「保土ケ谷駅」東口から、市営バス32系統「日本大通り県庁前行き」又は「市庁前行き」に乗車し、「久保山霊堂前」で下車。\nタクシーをご利用の場合JR横須賀線「保土ケ谷駅」東口から約5分。",
      "showAccess": true,
      "map": "maps/od297.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od298",
      "office": "tachikawa",
      "name": "横浜市北部斎場",
      "rooms": [],
      "address": "神奈川県横浜市緑区長津田町5125番地1",
      "tel": "045-921-5700",
      "access": "電車・バスをご利用の場合JR横浜線「十日市場駅前」より市営バス55系統「若葉台中央」行き乗車、「北部斎場入口」下車。(所要時間約7分)\nタクシーをご利用の場合JR横浜線、又は東急田園都市線「長津田駅」南口より約8分。",
      "showAccess": true,
      "map": "maps/od298.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od299",
      "office": "tachikawa",
      "name": "横浜市南部斎場",
      "rooms": [],
      "address": "神奈川県横浜市金沢区みず木町1番地",
      "tel": "045-785-9411",
      "access": "❖京浜急行バスをご利用の場合「鎌24系統:鎌倉駅行き」に乗車、「相武隧道」で下車。(乗車時間は約13分)バス下車後、朝比奈交差点から斎場進入道路に入り、徒歩で約10分。\nタクシーをご利用の場合「金沢文庫駅」(京浜急行線)西口より約15分。\n(3)横浜横須賀道路を御利用の場合は、朝比奈ICで降り、「公田・大船方面出口」に進み、",
      "showAccess": true,
      "map": "maps/od299.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od300",
      "office": "tachikawa",
      "name": "横浜市戸塚斎場",
      "rooms": [],
      "address": "神奈川県横浜市戸塚区鳥が丘10番地の5",
      "tel": "045-864-7001",
      "access": "電車・バス・タクシーをご利用の場合徒歩:横浜市営地下鉄ブルーライン「踊場駅」4番出口から徒歩15分。\nバス:JR・横浜市営地下鉄ブルーライン「戸塚駅」西口戸塚バスセンター乗り場より(「戸塚駅東口」バス停ではありません)神奈川中央交通バス79系統「弥生台駅」行きで約15分、「戸塚斎場前」下車。\n相鉄いずみ野線「弥生台駅」駅前バス乗り場より神奈川中央交通バス79系統「戸塚バスセンター」行きで約15分、「戸塚斎場前」下車。\nタクシー:「戸塚駅」西口タクシー乗り場よりタクシー利用で約10分。",
      "showAccess": true,
      "map": "maps/od300.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od301",
      "office": "tachikawa",
      "name": "浄蓮会館",
      "rooms": [],
      "address": "神奈川県横浜市泉区岡津町175",
      "tel": "045-719-6411",
      "access": "県道瀬谷柏尾線バス停「岡津」前〈タクシーでお越しの場合〉\nJR横須賀線「東戸塚駅」、東海道線「戸塚駅」から約15分\n〈バスでお越しの場合〉\nJR横須賀線、東海道線、横浜市営地下鉄線ブルーライン「戸塚駅」東口6番乗り場「弥生台駅」行、他バス約15分「岡津亭」下車",
      "showAccess": true,
      "map": "maps/od301.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od302",
      "office": "tachikawa",
      "name": "港南会館 日野斎場",
      "rooms": [],
      "address": "神奈川県横浜市港南区日野中央1-6-35",
      "tel": "045-845-5500",
      "access": "京浜急行「上大岡駅」1.8 km\n地下鉄「港南中央駅」1 km\nバス大船、港南倉庫、野庭車庫行「日野公園墓地入口」下車すぐ",
      "showAccess": true,
      "map": "maps/od302.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od303",
      "office": "tachikawa",
      "name": "金蔵院会館",
      "rooms": [],
      "address": "神奈川県横浜市神奈川区東神奈川1-4-3",
      "tel": "045-311-7676",
      "access": "JR京浜東北線・横浜線「東神奈川駅」より徒歩2分\n京浜急行線「京急東神奈川駅」より徒歩1分",
      "showAccess": true,
      "map": "maps/od303.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od304",
      "office": "tachikawa",
      "name": "西勝寺あざみ野会館",
      "rooms": [],
      "address": "神奈川県横浜市青葉区新石川1-10-8",
      "tel": "045-911-0156",
      "access": "東急田園都市線「あざみ野駅」東口出口より徒歩約5分\n横浜市営地下鉄線「あざみ野駅」徒歩約5分",
      "showAccess": true,
      "map": "maps/od304.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od305",
      "office": "tachikawa",
      "name": "寺尾会堂",
      "rooms": [],
      "address": "神奈川県横浜市神奈川区松見町2-418",
      "tel": "045-421-0850",
      "access": "東急東横線「妙蓮寺駅」より徒歩10分\nJR横浜線「大口駅」西口より徒歩15分",
      "showAccess": true,
      "map": "maps/od305.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od306",
      "office": "tachikawa",
      "name": "親縁寺テンプル斎場",
      "rooms": [],
      "address": "神奈川県横浜市戸塚区戸塚町461",
      "tel": "045-864-0011",
      "access": "JR・横浜市営地下鉄「戸塚駅」より徒歩約15分\n「戸塚駅」西口よりバス「東電前」下車 徒歩3分\n横浜方面から車の場合 横浜新道小田原方面⇒国道1号線戸塚警察署前交差点左折⇒T字路左折⇒旧東海道戸塚駅方面⇒下郷入口交差点右折⇒東京電力戸塚営業所・10m先左折\n小田原方面から車の場合 国道1号線横浜方面⇒戸塚駅方面左へ下る⇒旧東海道戸塚駅方面⇒下郷入口交差点右折⇒東京電力戸塚営業所・10m先左折",
      "showAccess": true,
      "map": "maps/od306.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od307",
      "office": "tachikawa",
      "name": "曹洞宗長谷山 祥泉院",
      "rooms": [],
      "address": "神奈川県横浜市青葉区みたけ台32-17",
      "tel": "045-973-3661",
      "access": "お車でお越しの場合•東名高速でお越しの場合は、青葉インターの料金所を出て、一番左側の「市ヶ尾・青葉台方面」出口をご利用ください。\n電車とバスでお越しの場合•東急田園都市線、藤が丘駅下車→東急コーチ青葉台行き乗車、祥泉院前にて降車徒歩1分急田園都市線、青葉台駅下車→東急コーチ藤が丘行き乗車、祥泉院前にて降車徒歩1分\n東急田園都市線、青葉台駅下車→東急コーチ藤が丘行き乗車、祥泉院前にて降車徒歩1分",
      "showAccess": true,
      "map": "maps/od307.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od308",
      "office": "tachikawa",
      "name": "大明寺斎場",
      "rooms": [],
      "address": "神奈川県横須賀市衣笠栄町3-77",
      "tel": "046-851-1760",
      "access": "JR横須賀線衣笠駅より徒歩10分\nバスをご利用の場合JR横須賀線衣笠駅前1番乗り場京急バス横須賀駅行「三浦高校前」下車徒歩4分",
      "showAccess": true,
      "map": "maps/od308.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "od309",
      "office": "tachikawa",
      "name": "東漸寺斎場",
      "rooms": [],
      "address": "神奈川県横須賀市武2-12-13",
      "tel": "046-856-0221",
      "access": "JR横須賀線「衣笠駅」京浜急行線「YRP野比駅」よりタクシーで約10分",
      "showAccess": true,
      "map": "maps/od309.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "od310",
      "office": "tachikawa",
      "name": "美松苑会館",
      "rooms": [],
      "address": "神奈川県横須賀市小矢部3-13-2",
      "tel": "046-834-2600",
      "access": "お車の場合横浜横須賀道路衣笠インターより約15分\nJR横須賀線「衣笠駅」徒歩15分、タクシー約5分\nバス京浜急行横須賀中央駅より4番乗り場三崎口駅行、5番乗り場:市民病院行、大楠芦名行、三浦海岸行、「衣笠山公園」下車徒歩6分",
      "showAccess": true,
      "map": "maps/od310.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "chiba-magome-saijo",
      "office": "tachikawa",
      "name": "馬込斎場",
      "rooms": [
        "第１式場",
        "第２式場",
        "第３式場",
        "第４式場"
      ],
      "address": "千葉県船橋市馬込町1102番地1",
      "tel": "047-438-1151",
      "access": "東武アーバンパークライン（東武野田線）「馬込沢駅」より約1.5km\nJR「船橋駅」北口6番乗場よりバス「馬込斎場前」下車\n京成松戸線「鎌ケ谷大仏駅」バス乗り場よりバス「馬込斎場前」下車",
      "map": "maps/chiba-magome-saijo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 81.1,
        "y": 27.1,
        "keep": [
          [
            71.7,
            13.2
          ]
        ]
      }
    },
    {
      "id": "chiba-shiokaze-akanehama",
      "office": "tachikawa",
      "name": "しおかぜホール茜浜",
      "rooms": [
        "第１式場",
        "第２式場",
        "第３式場",
        "第４式場"
      ],
      "address": "千葉県習志野市茜浜3丁目7番6号",
      "tel": "047-409-9270",
      "access": "JR京葉線「新習志野駅」より約3km\nJR総武線「津田沼駅」より約6.3km\n京成本線「京成津田沼駅」より約5.2km",
      "map": "maps/chiba-shiokaze-akanehama_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 63.3,
        "keep": [
          [
            93.1,
            10.2
          ],
          [
            93.1,
            10.1
          ]
        ]
      },
      "pos": [
        35.6559757,
        139.9926831
      ]
    },
    {
      "id": "chiba-ichikawa-saijo",
      "office": "tachikawa",
      "name": "市川市斎場",
      "rooms": [
        "第１式場",
        "第２式場",
        "第３式場"
      ],
      "address": "千葉県市川市大野町4丁目2610番地の1",
      "tel": "047-338-2941",
      "access": "JR総武線「本八幡駅」北口またはJR武蔵野線「市川大野駅」より市営霊園経由市川営業所行きバス「市営霊園」下車\nJR総武線「下総中山駅」北口より市営霊園行きバス終点下車",
      "map": "maps/chiba-ichikawa-saijo.png",
      "notes": [],
      "parking": "none"
    },
    {
      "id": "chiba-inzai-saijo",
      "office": "tachikawa",
      "name": "印西斎場",
      "rooms": [],
      "address": "千葉県印西市平岡1538番地",
      "tel": "0476-42-1700",
      "access": "JR成田線「木下駅」より約4km、「小林駅」より約3km\n北総線「印西牧の原駅」より約4km（タクシーのご利用をおすすめします）",
      "map": "maps/chiba-inzai-saijo.png",
      "notes": [],
      "farStation": true,
      "parking": "none"
    },
    {
      "id": "chiba-yatomi-narita",
      "office": "tachikawa",
      "name": "八富成田斎場",
      "rooms": [],
      "address": "千葉県成田市吉倉124番地-11",
      "tel": "0476-23-4511",
      "access": "JR成田線「成田駅」・京成本線「京成成田駅」東口よりタクシー約10分\nJR成田駅東口よりJRバス関東（多古・八日市場方面）「八富成田斎場」下車（乗車約15分）\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-yatomi-narita_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 45.0,
        "keep": [
          [
            10.0,
            65.1
          ],
          [
            6.9,
            59.9
          ]
        ]
      },
      "pos": [
        35.7821746,
        140.3410025
      ]
    },
    {
      "id": "chiba-noda-saijo",
      "office": "tachikawa",
      "name": "野田市斎場",
      "rooms": [],
      "address": "千葉県野田市目吹7-1",
      "tel": "04-7122-3017",
      "access": "東武野田線「野田市駅」・「愛宕駅」よりタクシー約10分\nまめバス（中ルート）「東部小前」下車 徒歩約10分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-noda-saijo_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 35.6,
        "keep": [
          [
            18.8,
            65.9
          ],
          [
            18.8,
            66.1
          ],
          [
            6.9,
            50.5
          ]
        ]
      },
      "pos": [
        35.9573156,
        139.8939401
      ]
    },
    {
      "id": "chiba-noda-sekiyado",
      "office": "tachikawa",
      "name": "野田市関宿斎場",
      "rooms": [],
      "address": "千葉県野田市中戸496",
      "tel": "04-7196-3301",
      "access": "東武野田線「川間駅」よりタクシー約30分\nまめバス（関宿城ルート）「諏訪橋」下車 徒歩約8分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-noda-sekiyado_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 39.6,
        "keep": [
          [
            6.9,
            50.5
          ],
          [
            15.4,
            81.3
          ],
          [
            15.3,
            81.3
          ]
        ]
      },
      "pos": [
        36.06106,
        139.7963
      ]
    },
    {
      "id": "chiba-sakura-saijo",
      "office": "tachikawa",
      "name": "さくら斎場",
      "rooms": [],
      "address": "千葉県佐倉市大蛇町790-4",
      "tel": "043-484-0846",
      "access": "京成本線「京成佐倉駅」南口よりタクシー約10分\n京成佐倉駅南口2番乗り場より「京成酒々井駅」行きバス（約15分）「さくら斎場入口」下車 徒歩約6分\nJR「佐倉駅」北口よりタクシー約15分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-sakura-saijo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 60.1,
        "y": 25.8,
        "keep": [
          [
            69.9,
            13.2
          ],
          [
            70.0,
            13.2
          ]
        ]
      }
    },
    {
      "id": "chiba-ichihara-seien",
      "office": "tachikawa",
      "name": "いちはら聖苑",
      "rooms": [],
      "address": "千葉県市原市今富1088-8",
      "tel": "0436-36-3389",
      "access": "JR内房線「姉ヶ崎駅」よりタクシー約10分\nJR内房線・小湊鉄道「五井駅」よりタクシー約13分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-ichihara-seien_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 37.7,
        "keep": [
          [
            76.3,
            86.9
          ],
          [
            76.4,
            86.9
          ],
          [
            93.1,
            30.7
          ]
        ]
      },
      "pos": [
        35.462805,
        140.0838349
      ]
    },
    {
      "id": "chiba-kimisarazu-seien",
      "office": "tachikawa",
      "name": "きみさらず聖苑",
      "rooms": [],
      "address": "千葉県木更津市大久保843-1",
      "tel": "0438-37-3874",
      "access": "JR内房線「木更津駅」よりタクシー約20分\nJR内房線「君津駅」よりタクシー約15分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-kimisarazu-seien_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 64.4,
        "keep": [
          [
            6.9,
            73.8
          ],
          [
            50.9,
            6.9
          ],
          [
            50.8,
            6.9
          ]
        ]
      },
      "pos": [
        35.3403798,
        139.9356874
      ]
    },
    {
      "id": "chiba-sanbu-saijo",
      "office": "tachikawa",
      "name": "山武郡市広域斎場",
      "rooms": [],
      "address": "千葉県東金市堀上1357",
      "tel": "0475-55-6360",
      "access": "JR東金線「東金駅」よりタクシー約10分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-sanbu-saijo_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 63.6,
        "keep": [
          [
            6.9,
            9.2
          ]
        ]
      },
      "pos": [
        35.547532,
        140.3856629
      ]
    },
    {
      "id": "chiba-omigawa-seien",
      "office": "tachikawa",
      "name": "おみがわ聖苑",
      "rooms": [],
      "address": "千葉県香取市小見川1797-1",
      "tel": "0478-82-3293",
      "access": "JR成田線「小見川駅」より徒歩約10分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-omigawa-seien_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 13.3,
        "y": 47.6,
        "keep": [
          [
            14.3,
            37.9
          ],
          [
            14.3,
            37.8
          ]
        ]
      }
    },
    {
      "id": "chiba-hokuso-saijo",
      "office": "tachikawa",
      "name": "北総斎場",
      "rooms": [],
      "address": "千葉県香取郡神崎町神崎神宿1009-2",
      "tel": "0478-72-3166",
      "access": "JR成田線「下総神崎駅」よりタクシー約7分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-hokuso-saijo_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "pos": [
        35.905199,
        140.393952
      ],
      "focus": {
        "x": 35.7,
        "y": 35.6,
        "keep": [
          [
            93.1,
            93.1
          ]
        ]
      }
    },
    {
      "id": "chiba-mitamaen-asahi",
      "office": "tachikawa",
      "name": "みたま苑 旭",
      "rooms": [],
      "address": "千葉県旭市ニ5935-10",
      "tel": "0479-64-0409",
      "access": "JR総武本線「干潟駅」よりタクシー約5分（徒歩約25分）\nJR総武本線「旭駅」よりタクシー約8分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-mitamaen-asahi_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 43.3,
        "y": 38.6,
        "keep": [
          [
            13.2,
            47.9
          ],
          [
            86.7,
            39.8
          ],
          [
            86.8,
            39.8
          ]
        ]
      }
    },
    {
      "id": "chiba-choshi-saijo",
      "office": "tachikawa",
      "name": "銚子市斎場",
      "rooms": [],
      "address": "千葉県銚子市西小川町4732",
      "tel": "0479-25-1593",
      "access": "JR総武本線「銚子駅」よりタクシー約5分\n銚子電鉄「仲ノ町駅」より徒歩約20分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-choshi-saijo_osm.png",
      "notes": [],
      "parking": "limited",
      "pos": [
        35.7187493,
        140.8294583
      ],
      "focus": {
        "x": 35.6,
        "y": 64.4,
        "keep": [
          [
            57.3,
            9.9
          ],
          [
            57.1,
            9.7
          ],
          [
            57.3,
            9.7
          ]
        ]
      },
      "parkingText": "※駐車台数に限りがございますので、タクシーなどをご利用ください"
    },
    {
      "id": "chiba-yamakuwa",
      "office": "tachikawa",
      "name": "山桑メモリアルホール",
      "rooms": [],
      "address": "千葉県匝瑳市山桑730番地",
      "tel": "0479-73-8000",
      "access": "JR総武本線「八日市場駅」よりタクシー約10分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-yamakuwa_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "pos": [
        35.7221107,
        140.5492095
      ],
      "focus": {
        "x": 48.1,
        "y": 35.6,
        "keep": [
          [
            55.8,
            93.1
          ],
          [
            55.9,
            93.1
          ],
          [
            55.9,
            93.2
          ]
        ]
      }
    },
    {
      "id": "chiba-chonan-seien",
      "office": "tachikawa",
      "name": "長南聖苑",
      "rooms": [],
      "address": "千葉県長生郡長南町報恩寺579",
      "tel": "0475-46-3525",
      "access": "JR外房線「茂原駅」よりタクシー約20分\n茂原駅より長南行きバス「長南聖苑入口」下車 徒歩約3分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-chonan-seien_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 54.6,
        "y": 60.4,
        "keep": [
          [
            13.0,
            61.7
          ],
          [
            13.0,
            61.9
          ],
          [
            6.9,
            74.8
          ]
        ]
      },
      "pos": [
        35.3828895,
        140.2372057
      ]
    },
    {
      "id": "chiba-ichinomiya-seien",
      "office": "tachikawa",
      "name": "一宮聖苑",
      "rooms": [],
      "address": "千葉県長生郡一宮町一宮7459-4",
      "tel": "0475-42-5445",
      "access": "JR外房線「上総一ノ宮駅」よりタクシー約10分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-ichinomiya-seien_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 35.6,
        "y": 64.4,
        "keep": [
          [
            93.1,
            62.4
          ],
          [
            72.9,
            6.9
          ]
        ]
      },
      "pos": [
        35.346231,
        140.343368
      ]
    },
    {
      "id": "chiba-katsuura-seien",
      "office": "tachikawa",
      "name": "かつうら聖苑",
      "rooms": [],
      "address": "千葉県勝浦市松部116-1",
      "tel": "0470-76-2950",
      "access": "JR外房線「勝浦駅」よりタクシー約7分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-katsuura-seien_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 35.6,
        "keep": [
          [
            20.0,
            93.1
          ],
          [
            93.1,
            61.1
          ],
          [
            93.1,
            61.3
          ]
        ]
      },
      "pos": [
        35.162928,
        140.28584
      ]
    },
    {
      "id": "chiba-otaki-musoen",
      "office": "tachikawa",
      "name": "大多喜斎場無相苑",
      "rooms": [],
      "address": "千葉県夷隅郡大多喜町田丁238",
      "tel": "0470-82-3831",
      "access": "いすみ鉄道「大多喜駅」より徒歩約17分（タクシー約5分）\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-otaki-musoen_osm.png",
      "notes": [],
      "parking": "none",
      "pos": [
        35.2905265,
        140.2344394
      ],
      "focus": {
        "x": 35.7,
        "y": 40.6,
        "keep": [
          [
            93.1,
            78.3
          ]
        ]
      }
    },
    {
      "id": "chiba-ohara-seien",
      "office": "tachikawa",
      "name": "大原聖苑",
      "rooms": [],
      "address": "千葉県いすみ市大原4891-1",
      "tel": "0470-63-1667",
      "access": "JR外房線・いすみ鉄道「大原駅」よりタクシー約5分\nJR外房線「浪花駅」より徒歩約20分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-ohara-seien_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 46.1,
        "y": 52.7,
        "keep": [
          [
            30.7,
            93.1
          ],
          [
            69.2,
            6.8
          ],
          [
            69.3,
            6.8
          ]
        ]
      },
      "pos": [
        35.235902,
        140.384017
      ]
    },
    {
      "id": "chiba-awa-seien",
      "office": "tachikawa",
      "name": "安房聖苑",
      "rooms": [],
      "address": "千葉県南房総市山名345",
      "tel": "0470-36-3360",
      "access": "JR内房線「九重駅」よりタクシー約15分\n日東交通バス「山名」下車 徒歩約6分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-awa-seien_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "pos": [
        35.0379274,
        139.9302024
      ],
      "focus": {
        "x": 35.6,
        "y": 35.6,
        "keep": [
          [
            13.2,
            85.6
          ],
          [
            93.1,
            56.6
          ],
          [
            78.1,
            93.0
          ]
        ]
      }
    },
    {
      "id": "chiba-nagasa-kasoujo",
      "office": "tachikawa",
      "name": "長狭地区火葬場",
      "rooms": [],
      "address": "千葉県鴨川市東町1850-17",
      "tel": "04-7094-1170",
      "access": "JR外房線「安房天津駅」よりタクシー約8分\n※地図アプリなどから予想した所要時間です。実際にかかる時間と異なる場合がございます",
      "showAccess": true,
      "map": "maps/chiba-nagasa-kasoujo_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 65.1,
        "y": 18.5,
        "keep": [
          [
            86.7,
            39.2
          ],
          [
            86.8,
            39.2
          ]
        ]
      }
    },
    {
      "id": "morinoie-adachi-yazaike",
      "office": "tachikawa",
      "name": "小さな森の家 足立谷在家",
      "rooms": [],
      "address": "東京都足立区谷在家3-25-17",
      "tel": "",
      "access": "日暮里・舎人ライナー「谷在家駅」より徒歩5分\n首都高速川口線「加賀出口」より鳩ヶ谷街道・五色桜通り経由で4分",
      "map": "maps/morinoie-adachi-yazaike_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 63.6,
        "keep": [
          [
            77.8,
            76.1
          ]
        ]
      }
    },
    {
      "id": "morinoie-rokugatsu",
      "office": "tachikawa",
      "name": "小さな森の家 足立六月",
      "rooms": [],
      "address": "東京都足立区六月2-1-17",
      "tel": "",
      "access": "東武伊勢崎線「竹ノ塚駅」よりタクシーで5分\n旧日光街道沿い「島根鷲神社前」交差点より北に70m",
      "map": "maps/morinoie-rokugatsu_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 59.7,
        "y": 50.9,
        "keep": [
          [
            21.2,
            93.1
          ],
          [
            21.1,
            93.1
          ],
          [
            21.1,
            93.2
          ]
        ]
      }
    },
    {
      "id": "morinoie-iriya",
      "office": "tachikawa",
      "name": "小さな森の家 足立入谷",
      "rooms": [],
      "address": "東京都足立区入谷3-7-11",
      "tel": "",
      "access": "日暮里・舎人ライナー「舎人駅」よりタクシーで5分\n入谷大橋通り沿い",
      "map": "maps/morinoie-iriya_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 50.5,
        "keep": [
          [
            89.7,
            90.2
          ],
          [
            89.7,
            90.3
          ],
          [
            93.1,
            9.7
          ]
        ]
      }
    },
    {
      "id": "morinoie-ozone",
      "office": "saitama",
      "name": "小さな森の家 八潮大曽根",
      "rooms": [],
      "address": "埼玉県八潮市大曽根49-7",
      "tel": "",
      "access": "つくばエクスプレス「八潮駅」北口よりタクシーで6分\n「八潮PA」より県道115号経由で約5分",
      "map": "maps/morinoie-ozone_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 42.1,
        "keep": [
          [
            93.1,
            63.8
          ]
        ]
      }
    },
    {
      "id": "morinoie-osugi",
      "office": "tachikawa",
      "name": "小さな森の家 江戸川大杉",
      "rooms": [],
      "address": "東京都江戸川区大杉5-36-9",
      "tel": "",
      "access": "一之江駅より新小20[都営バス/京成タウンバス]に乗車 「大杉四丁目」バス停より徒歩2分\n「一之江IC」より環七通り経由で3分",
      "map": "maps/morinoie-osugi_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 47.6,
        "y": 39.3,
        "keep": [
          [
            6.7,
            13.5
          ],
          [
            93.1,
            47.0
          ],
          [
            81.4,
            86.7
          ]
        ]
      },
      "pos": [
        35.7085961,
        139.8796945
      ]
    },
    {
      "id": "morinoie-higashi-koiwa",
      "office": "tachikawa",
      "name": "小さな森の家 江戸川東小岩",
      "rooms": [],
      "address": "東京都江戸川区東小岩5-33-24",
      "tel": "",
      "access": "京成本線「江戸川駅」より徒歩12分\n首都高速7号小松川線「篠崎IC」より篠崎街道経由で9分",
      "map": "maps/morinoie-higashi-koiwa_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 63.4,
        "y": 64.0,
        "keep": [
          [
            93.1,
            8.1
          ],
          [
            93.1,
            8.0
          ],
          [
            6.9,
            53.7
          ]
        ]
      }
    },
    {
      "id": "morinoie-nishi-mizue",
      "office": "tachikawa",
      "name": "小さな森の家 江戸川西瑞江",
      "rooms": [],
      "address": "東京都江戸川区江戸川6-9-6",
      "tel": "",
      "access": "都営新宿線「一之江駅」A1出口より徒歩15分\n「コモディイイダ 西瑞江環七店」様向かい",
      "map": "maps/morinoie-nishi-mizue_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 41.3,
        "y": 64.4,
        "keep": [
          [
            76.1,
            6.8
          ]
        ]
      }
    },
    {
      "id": "morinoie-kasukabe-chuo",
      "office": "saitama",
      "name": "小さな森の家 春日部中央",
      "rooms": [],
      "address": "埼玉県春日部市中央2-27-17",
      "tel": "",
      "access": "東武伊勢崎線「春日部駅」西口より市役所通り沿い徒歩7分\n「岩槻IC」より国道16号経由で約17分",
      "map": "maps/morinoie-kasukabe-chuo_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 49.8,
        "y": 52.5,
        "keep": [
          [
            6.9,
            62.0
          ],
          [
            93.1,
            38.0
          ]
        ]
      }
    },
    {
      "id": "morinoie-fujitsuka",
      "office": "saitama",
      "name": "小さな森の家 春日部藤塚",
      "rooms": [],
      "address": "埼玉県春日部市藤塚1140-1",
      "tel": "",
      "access": "東武野田線「藤の牛島駅」より県道10号沿い徒歩16分\n「岩槻IC」より国道16号・ユリノキ通り経由で約23分",
      "map": "maps/morinoie-fujitsuka_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 61.6,
        "keep": [
          [
            59.1,
            6.8
          ],
          [
            6.9,
            93.1
          ]
        ]
      },
      "pos": [
        35.9700848,
        139.7792395
      ]
    },
    {
      "id": "morinoie-takesato",
      "office": "saitama",
      "name": "小さな森の家 メモリアルホール武里",
      "rooms": [],
      "address": "埼玉県春日部市大場990-6",
      "tel": "",
      "access": "東武伊勢崎線「武里駅」西口より県道80号沿い徒歩5分\n「岩槻IC」より国道16号・県道80号経由で約19分",
      "map": "maps/morinoie-takesato_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 41.6,
        "y": 54.9,
        "keep": [
          [
            75.1,
            35.5
          ]
        ]
      }
    },
    {
      "id": "morinoie-toyoharu",
      "office": "saitama",
      "name": "小さな森の家 春日部豊春",
      "rooms": [],
      "address": "埼玉県春日部市上蛭田642-2",
      "tel": "",
      "access": "東武野田線「豊春駅」東口より徒歩9分\n県道2号沿い「ブックオフ 春日部豊春店」様向かい",
      "map": "maps/morinoie-toyoharu_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 57.5,
        "keep": [
          [
            67.5,
            27.5
          ]
        ]
      }
    },
    {
      "id": "morinoie-minami-sakurai",
      "office": "saitama",
      "name": "小さな森の家 春日部南桜井",
      "rooms": [],
      "address": "埼玉県春日部市大衾406-20",
      "tel": "",
      "access": "東武野田線「南桜井駅」北口より徒歩3分\n「ドラッグストアセキ 春日部米島店」様となり",
      "map": "maps/morinoie-minami-sakurai_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 40.8,
        "y": 50.9,
        "keep": [
          [
            77.5,
            47.5
          ],
          [
            77.8,
            47.5
          ]
        ]
      }
    },
    {
      "id": "morinoie-higashi-iwatsuki",
      "office": "saitama",
      "name": "小さな森の家 東岩槻駅前",
      "rooms": [],
      "address": "埼玉県さいたま市岩槻区東岩槻4-2-2",
      "tel": "",
      "access": "東武鉄道野田線「東岩槻駅」南口より徒歩1分\n「岩槻IC」より国道16号経由、岩槻大橋方面へ車で12分",
      "map": "maps/morinoie-higashi-iwatsuki_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 52.2,
        "y": 49.9,
        "keep": [
          [
            43.4,
            50.1
          ],
          [
            43.4,
            50.2
          ]
        ]
      }
    },
    {
      "id": "morinoie-misato-togasaki",
      "office": "saitama",
      "name": "小さな森の家 三郷戸ヶ崎",
      "rooms": [],
      "address": "埼玉県三郷市戸ヶ崎2-732",
      "tel": "",
      "access": "つくばエクスプレス「八潮駅」よりタクシーで5分\n「三郷南IC」より県道54号／67号経由で5分",
      "map": "maps/morinoie-misato-togasaki_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 60.1,
        "keep": [
          [
            6.9,
            19.9
          ]
        ]
      }
    },
    {
      "id": "morinoie-hatogaya",
      "office": "saitama",
      "name": "小さな森の家 川口鳩ヶ谷",
      "rooms": [],
      "address": "埼玉県川口市里1770",
      "tel": "",
      "access": "埼玉高速鉄道線「鳩ヶ谷駅」より徒歩3分\n「川口中央IC」よりイオンモール川口店方面へ車で8分",
      "map": "maps/morinoie-hatogaya_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 44.8,
        "y": 64.4,
        "keep": [
          [
            52.6,
            77.3
          ],
          [
            52.6,
            77.4
          ]
        ]
      }
    },
    {
      "id": "morinoie-tozuka-higashi",
      "office": "saitama",
      "name": "小さな森の家 川口戸塚東",
      "rooms": [],
      "address": "埼玉県川口市戸塚東3-6-17",
      "tel": "",
      "access": "埼玉高速鉄道線「戸塚安行駅」よりタクシー3分\n「川口東IC」より国道298号と東川口駅前通り経由で7分",
      "map": "maps/morinoie-tozuka-higashi_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 54.4,
        "y": 35.6
      }
    },
    {
      "id": "morinoie-higashi-hongo",
      "office": "saitama",
      "name": "小さな森の家 川口東本郷",
      "rooms": [],
      "address": "埼玉県川口市東本郷1117-1",
      "tel": "",
      "access": "日暮里・舎人ライナー「見沼代親水公園駅」西口より タクシーで8分\n「新郷IC」より県道239号経由で約3分",
      "map": "maps/morinoie-higashi-hongo_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 37.9,
        "y": 35.6,
        "keep": [
          [
            86.1,
            93.1
          ],
          [
            86.2,
            93.1
          ],
          [
            86.2,
            93.2
          ]
        ]
      }
    },
    {
      "id": "morinoie-shibashimo",
      "office": "saitama",
      "name": "小さな森の家 川口芝下",
      "rooms": [],
      "address": "埼玉県川口市芝下1-1-11",
      "tel": "",
      "access": "JR京浜東北線「蕨駅」東口よりタクシーで5分\n「トレファクスタイル 川口芝産業道路店」様となり",
      "map": "maps/morinoie-shibashimo_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 61.8,
        "y": 54.4,
        "keep": [
          [
            14.6,
            93.1
          ],
          [
            14.6,
            93.2
          ]
        ]
      }
    },
    {
      "id": "morinoie-choei",
      "office": "saitama",
      "name": "小さな森の家 草加長栄",
      "rooms": [],
      "address": "埼玉県草加市長栄1-837-2",
      "tel": "",
      "access": "東武伊勢崎線「新田駅」より徒歩約16分\n「草加IC」より日光街道経由で約3分",
      "map": "maps/morinoie-choei_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 43.2,
        "y": 37.4,
        "keep": [
          [
            93.1,
            44.6
          ]
        ]
      }
    },
    {
      "id": "morinoie-kukiyoshiba",
      "office": "saitama",
      "name": "小さな森の家 久喜吉羽",
      "rooms": [],
      "address": "埼玉県久喜市吉羽2-3-25",
      "tel": "",
      "access": "東武伊勢崎線「久喜駅」東口より徒歩11分\n東北自動車道「久喜IC」より8分",
      "map": "maps/morinoie-kukiyoshiba_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 36.8,
        "keep": [
          [
            6.9,
            89.7
          ]
        ]
      }
    },
    {
      "id": "morinoie-sugito",
      "office": "saitama",
      "name": "小さな森の家 杉戸",
      "rooms": [],
      "address": "埼玉県北葛飾郡杉戸町清地1-3-16",
      "tel": "",
      "access": "東武伊勢崎線「東武動物公園駅」東口より日光街道沿い徒歩12分\n「五霞IC」より国道468号経由で約14分",
      "map": "maps/morinoie-sugito_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 37.8,
        "keep": [
          [
            6.9,
            86.4
          ],
          [
            6.9,
            86.7
          ]
        ]
      },
      "pos": [
        36.0287246,
        139.7338883
      ]
    },
    {
      "id": "morinoie-koshigaya",
      "office": "saitama",
      "name": "小さな森の家 越ヶ谷",
      "rooms": [],
      "address": "埼玉県越谷市越ヶ谷3-6-3",
      "tel": "",
      "access": "東武伊勢崎線「越谷駅」より県道49号沿い徒歩8分\n「草加IC」より日光街道経由で約13分",
      "map": "maps/morinoie-koshigaya_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 56.4,
        "y": 35.7,
        "keep": [
          [
            30.8,
            93.1
          ]
        ]
      }
    },
    {
      "id": "morinoie-minami-koshigaya",
      "office": "saitama",
      "name": "小さな森の家 南越谷",
      "rooms": [],
      "address": "埼玉県越谷市谷中町1-3-1",
      "tel": "",
      "access": "東武伊勢崎線「新越谷駅」西口より徒歩16分\n赤山通り（県道161号）沿い",
      "map": "maps/morinoie-minami-koshigaya_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 35.6,
        "y": 64.4,
        "keep": [
          [
            86.7,
            87.3
          ],
          [
            86.9,
            87.3
          ],
          [
            93.1,
            83.8
          ]
        ]
      },
      "pos": [
        35.8791515,
        139.780972
      ]
    },
    {
      "id": "morinoie-kita-koshigaya",
      "office": "saitama",
      "name": "小さな森の家 北越谷",
      "rooms": [],
      "address": "埼玉県越谷市北越谷2-17-11",
      "tel": "",
      "access": "東武伊勢崎線「北越谷駅」西口より徒歩4分\n「浦和IC」より越谷街道経由で約14分",
      "map": "maps/morinoie-kita-koshigaya_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 46.1,
        "y": 57.4,
        "keep": [
          [
            61.6,
            27.9
          ],
          [
            61.7,
            27.9
          ],
          [
            61.6,
            27.8
          ]
        ]
      }
    },
    {
      "id": "morinoie-laketown",
      "office": "saitama",
      "name": "小さな森の家 越谷レイクタウン",
      "rooms": [],
      "address": "埼玉県越谷市レイクタウン2-16-10",
      "tel": "",
      "access": "JR武蔵野線「越谷レイクタウン駅」北口より県道52号沿い徒歩17分\n県道52号線沿い イオンレイクタウン近く",
      "map": "maps/morinoie-laketown_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 46.5,
        "y": 35.6,
        "keep": [
          [
            60.6,
            93.1
          ]
        ]
      }
    },
    {
      "id": "morinoie-yajuro",
      "office": "saitama",
      "name": "小さな森の家 越谷弥十郎",
      "rooms": [],
      "address": "埼玉県越谷市弥十郎323-1",
      "tel": "",
      "access": "東武伊勢崎線「大袋駅」より弥栄通り経由で徒歩25分\n「浦和IC」より国道463号と国道4号経由で約18分",
      "map": "maps/morinoie-yajuro_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 50.6,
        "keep": [
          [
            6.9,
            48.3
          ]
        ]
      }
    },
    {
      "id": "morinoie-sengendai",
      "office": "saitama",
      "name": "小さな森の家 越谷せんげん台",
      "rooms": [],
      "address": "埼玉県越谷市千間台東1-24-25",
      "tel": "",
      "access": "東武伊勢崎線「せんげん台駅」東口より旧日光街道沿い徒歩7分\n「浦和IC」より越谷浦和バイパスと日光街道経由で約19分",
      "map": "maps/morinoie-sengendai_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 55.7,
        "y": 35.6,
        "keep": [
          [
            32.9,
            12.9
          ]
        ]
      }
    },
    {
      "id": "morinoie-yoshikawa-minami",
      "office": "saitama",
      "name": "小さな森の家 吉川美南",
      "rooms": [],
      "address": "埼玉県吉川市美南4-19-1",
      "tel": "",
      "access": "JR武蔵野線「吉川美南駅」より美南小学校方面へ徒歩8分\n「三郷IC」より国道298号・県道67号経由で約10分",
      "map": "maps/morinoie-yoshikawa-minami_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 60.9,
        "keep": [
          [
            93.1,
            17.4
          ]
        ]
      }
    },
    {
      "id": "morinoie-ichodori",
      "office": "saitama",
      "name": "小さな森の家 吉川いちょう通り",
      "rooms": [],
      "address": "埼玉県吉川市吉川1-15-1",
      "tel": "",
      "access": "JR武蔵野線「吉川駅」より いちょう通り沿い徒歩17分\n「三郷スマートIC」より県道52号経由で約12分",
      "map": "maps/morinoie-ichodori_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 50.4,
        "y": 35.6,
        "keep": [
          [
            48.8,
            93.1
          ],
          [
            48.7,
            93.1
          ]
        ]
      }
    },
    {
      "id": "morinoie-nanasato",
      "office": "saitama",
      "name": "小さな森の家 さいたま七里",
      "rooms": [],
      "address": "埼玉県さいたま市見沼区東門前211-1",
      "tel": "",
      "access": "東武野田線「七里駅」より県道2号沿い徒歩10分\n「岩槻IC」より県道2号経由で約6分",
      "map": "maps/morinoie-nanasato_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 53.7,
        "y": 64.4,
        "keep": [
          [
            38.9,
            6.9
          ],
          [
            38.8,
            6.9
          ],
          [
            38.9,
            6.8
          ]
        ]
      }
    },
    {
      "id": "morinoie-tajima",
      "office": "saitama",
      "name": "小さな森の家 さいたま桜区田島",
      "rooms": [],
      "address": "埼玉県さいたま市桜区田島1-5-4",
      "tel": "",
      "access": "JR武蔵野線「西浦和駅」よりタクシーで4分\n田島通り沿い「くるまやラーメン 浦和田島店」様となり",
      "map": "maps/morinoie-tajima_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 62.7,
        "y": 35.6,
        "keep": [
          [
            12.1,
            13.9
          ],
          [
            11.9,
            13.9
          ],
          [
            11.9,
            13.8
          ]
        ]
      }
    },
    {
      "id": "morinoie-urawa-misono",
      "office": "saitama",
      "name": "小さな森の家 浦和美園",
      "rooms": [],
      "address": "埼玉県さいたま市緑区美園5-48-9",
      "tel": "",
      "access": "埼玉高速鉄道「浦和美園駅」より徒歩12分\n東北自動車道「浦和IC」上り出口より3分",
      "map": "maps/morinoie-urawa-misono_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 60.6,
        "keep": [
          [
            6.9,
            18.0
          ]
        ]
      }
    },
    {
      "id": "morinoie-kishicho",
      "office": "saitama",
      "name": "小さな森の家 さいたま浦和岸町",
      "rooms": [],
      "address": "埼玉県さいたま市浦和区岸町6-1-2",
      "tel": "",
      "access": "JR各線「浦和駅」西口より徒歩10分\n旧中山道沿い「調（つきのみや）公園」近く",
      "map": "maps/morinoie-kishicho_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 63.9,
        "y": 40.2,
        "keep": [
          [
            80.8,
            7.0
          ],
          [
            80.8,
            6.8
          ]
        ]
      }
    },
    {
      "id": "morinoie-minami-yono",
      "office": "saitama",
      "name": "小さな森の家 さいたま南与野",
      "rooms": [],
      "address": "埼玉県さいたま市中央区大戸6-11-13",
      "tel": "",
      "access": "JR埼京線「南与野駅」東口より徒歩7分\n県道463号沿い「やまや 北浦和店」様ちかく",
      "map": "maps/morinoie-minami-yono_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 48.4,
        "keep": [
          [
            17.9,
            67.5
          ]
        ]
      }
    },
    {
      "id": "morinoie-satte",
      "office": "saitama",
      "name": "小さな森の家 幸手",
      "rooms": [],
      "address": "埼玉県幸手市中4-15-25",
      "tel": "",
      "access": "東武日光線「幸手駅」東口より徒歩8分\n日光御成街道 / 旧日光街道 / 中央通り沿い",
      "map": "maps/morinoie-satte_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "parking": "none",
      "focus": {
        "x": 61.5,
        "y": 43.9,
        "keep": [
          [
            15.5,
            68.4
          ]
        ]
      }
    },
    {
      "id": "morinoie-soka-yahata",
      "office": "saitama",
      "name": "小さな森の家 草加八幡",
      "rooms": [],
      "address": "埼玉県草加市八幡町658",
      "tel": "",
      "access": "東武伊勢崎線「新田駅」東口よりタクシーで6分\n産業道路沿い「マルエツ 草加八幡店」様近く",
      "map": "maps/morinoie-soka-yahata_osm.png",
      "notes": [
        "1日1組貸切の家族葬式場"
      ],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 35.6,
        "keep": [
          [
            6.9,
            32.0
          ],
          [
            31.2,
            93.1
          ],
          [
            30.9,
            93.1
          ]
        ]
      },
      "pos": [
        35.8534704,
        139.8077226
      ]
    },
    {
      "id": "nagasaka-higashi-nakagami",
      "office": "tachikawa",
      "name": "家族葬の長坂 昭島東中神",
      "rooms": [],
      "address": "東京都昭島市玉川町1-10-11",
      "tel": "",
      "access": "JR青梅線「東中神駅」より徒歩5分\nJR青梅線「中神駅」より徒歩11分",
      "map": "maps/nagasaka-higashi-nakagami_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 62.4,
        "keep": [
          [
            85.0,
            49.2
          ],
          [
            85.2,
            49.2
          ]
        ]
      },
      "pos": [
        35.7054074,
        139.3821388
      ]
    },
    {
      "id": "nagasaka-maesawa",
      "office": "tachikawa",
      "name": "家族葬の長坂 東久留米前沢",
      "rooms": [],
      "address": "東京都東久留米市前沢5-34-18",
      "tel": "",
      "access": "西武新宿線「花小金井駅」北口より小金井街道経由で徒歩20分\n西武池袋線「東久留米駅」西口より＜西武バス＞ 「新青梅街道」バス停降車、徒歩3分",
      "map": "maps/nagasaka-maesawa_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 48.4,
        "y": 35.6,
        "keep": [
          [
            54.9,
            93.1
          ],
          [
            55.1,
            93.1
          ],
          [
            54.9,
            93.2
          ]
        ]
      }
    },
    {
      "id": "nagasaka-nagasaka-shikiten",
      "office": "tachikawa",
      "name": "長坂式典センター本店",
      "rooms": [],
      "address": "東京都東村山市本町2-19-36",
      "tel": "",
      "access": "西武国分寺線「東村山駅」東口より府中街道沿い徒歩3分\n西武新宿線「東村山駅」東口より府中街道沿い徒歩3分",
      "map": "maps/nagasaka-nagasaka-shikiten_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 54.0,
        "y": 52.5,
        "keep": [
          [
            38.0,
            42.5
          ],
          [
            38.0,
            42.4
          ]
        ]
      }
    },
    {
      "id": "nagasaka-higashiyamato",
      "office": "tachikawa",
      "name": "家族葬の長坂 東大和上北台",
      "rooms": [],
      "address": "東京都東大和市蔵敷3-808-1",
      "tel": "",
      "access": "多摩モノレール「上北台駅」より空堀川沿いを東に徒歩11分\n西武拝島線「東大和市駅」よりタクシーで7分\n西武多摩湖線「武蔵大和駅」よりタクシーで8分",
      "map": "maps/nagasaka-higashiyamato_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 41.2,
        "keep": [
          [
            6.9,
            76.4
          ],
          [
            6.9,
            76.5
          ]
        ]
      }
    },
    {
      "id": "nagasaka-mukohara",
      "office": "tachikawa",
      "name": "家族葬の長坂 東大和向原",
      "rooms": [],
      "address": "東京都東大和市向原6-1171-1",
      "tel": "",
      "access": "西武拝島線「東大和市駅」より徒歩5分\n西武拝島線／多摩モノレール「玉川上水駅」よりタクシーで7分",
      "map": "maps/nagasaka-mukohara_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 58.7,
        "y": 42.2,
        "keep": [
          [
            23.9,
            73.5
          ]
        ]
      }
    },
    {
      "id": "nagasaka-kiyosematsuyama",
      "office": "tachikawa",
      "name": "家族葬の長坂 清瀬松山",
      "rooms": [],
      "address": "東京都清瀬市松山1-45-16",
      "tel": "",
      "access": "西武池袋線「清瀬駅」南口より新小金井街道沿い 徒歩9分\n西武新宿線「花小金井駅」北口よりタクシーで13分",
      "map": "maps/nagasaka-kiyosematsuyama_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 42.7,
        "y": 64.4,
        "keep": [
          [
            71.9,
            6.9
          ]
        ]
      }
    },
    {
      "id": "nagasaka-kiyosenakazato",
      "office": "tachikawa",
      "name": "家族葬の長坂 清瀬中里",
      "rooms": [],
      "address": "東京都清瀬市中里5-2-16",
      "tel": "",
      "access": "西武池袋線「清瀬駅」北口よりタクシーで8分\nJR武蔵野線「東所沢駅」よりタクシーで8分\n清瀬駅北口より西武バス（清62系統）志木駅南口方面 「台田」下車すぐ",
      "map": "maps/nagasaka-kiyosenakazato_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 55.2,
        "keep": [
          [
            6.9,
            34.4
          ]
        ]
      }
    },
    {
      "id": "nagasaka-kodairanakamachi",
      "office": "tachikawa",
      "name": "家族葬の長坂 小平仲町",
      "rooms": [],
      "address": "東京都小平市仲町423-1",
      "tel": "",
      "access": "西武新宿線「小平駅」南口より あかしあ通り沿い徒歩10分\n西武多摩湖線「青梅街道駅」より青梅街道沿い徒歩15分\nJR武蔵野線「新小平駅」南口より＜西武バス＞ 「小平駅入り口」降車、徒歩1分",
      "map": "maps/nagasaka-kodairanakamachi_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 63.8,
        "keep": [
          [
            66.5,
            8.6
          ],
          [
            6.9,
            62.3
          ]
        ]
      }
    },
    {
      "id": "nagasaka-musashimurayama",
      "office": "tachikawa",
      "name": "家族葬の長坂 武蔵村山",
      "rooms": [],
      "address": "東京都武蔵村山市三ツ木1-35-1",
      "tel": "",
      "access": "JR八高線「箱根ヶ崎駅」東口よりタクシーで7分\n西武拝島線「西武立川駅」北口よりタクシーで10分\n多摩モノレール「上北台駅」よりタクシーで8分",
      "map": "maps/nagasaka-musashimurayama_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.2,
        "y": 39.8,
        "keep": [
          [
            93.1,
            88.0
          ],
          [
            93.1,
            88.1
          ],
          [
            51.8,
            93.1
          ]
        ]
      },
      "pos": [
        35.7541391,
        139.3769966
      ]
    },
    {
      "id": "nagasaka-niiza-nobitome",
      "office": "saitama",
      "name": "家族葬の長坂 新座野火止",
      "rooms": [],
      "address": "埼玉県新座市野火止8-15-5",
      "tel": "",
      "access": "武蔵野線「新座駅」よりタクシー5分\n平林寺大門通り沿い\n「ダイソー ヤオコー新座店」様向かい",
      "map": "maps/nagasaka-niiza-nobitome_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 57.3,
        "keep": [
          [
            6.9,
            28.1
          ]
        ]
      }
    },
    {
      "id": "nagasaka-higashi-tokorozawa",
      "office": "saitama",
      "name": "家族葬の長坂 東所沢",
      "rooms": [],
      "address": "埼玉県所沢市下安松1518-1",
      "tel": "",
      "access": "JR武蔵野線「東所沢駅」より県道179号経由で徒歩20分\n西武池袋線「秋津駅」北口よりタクシーで9分\n西武新宿線「所沢駅」よりバスで「安松」降車、徒歩3分",
      "map": "maps/nagasaka-higashi-tokorozawa_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.6,
        "y": 35.6,
        "keep": [
          [
            93.1,
            20.3
          ],
          [
            93.1,
            20.1
          ],
          [
            21.3,
            92.4
          ]
        ]
      },
      "pos": [
        35.7914213,
        139.5001857
      ]
    },
    {
      "id": "nagasaka-tokorozawa-kamiarai",
      "office": "saitama",
      "name": "家族葬の長坂 所沢上新井",
      "rooms": [],
      "address": "埼玉県所沢市上新井2-60-19",
      "tel": "",
      "access": "西武池袋線「小手指駅」南口より徒歩16分\n西武池袋線・西武狭山線「西所沢駅」よりタクシーで5分",
      "map": "maps/nagasaka-tokorozawa-kamiarai_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 64.4,
        "keep": [
          [
            6.9,
            6.9
          ]
        ]
      }
    },
    {
      "id": "ngs-chorakujikaikan",
      "office": "tachikawa",
      "name": "長楽寺会館",
      "rooms": [],
      "address": "東京都足立区鹿浜1-13-16",
      "tel": "",
      "access": "東武伊勢崎線「西新井駅」よりバスで「鹿浜三丁目」下車後 徒歩2分\n首都川口線「鹿浜橋出入口」下り出口より車で5分",
      "map": "maps/ngs-chorakujikaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 50.3,
        "y": 48.6,
        "keep": [
          [
            92.6,
            35.5
          ],
          [
            6.9,
            49.1
          ],
          [
            93.1,
            64.4
          ]
        ]
      },
      "pos": [
        35.7780432,
        139.7515459
      ]
    },
    {
      "id": "ngs-genchoji",
      "office": "tachikawa",
      "name": "源長寺",
      "rooms": [],
      "address": "東京都足立区千住仲町4-1",
      "tel": "",
      "access": "京成本線「千住大橋駅」より徒歩6分\n首都中央環状線「扇大橋出入口」内回り出口より車で15分",
      "map": "maps/ngs-genchoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.6,
        "y": 64.4,
        "keep": [
          [
            10.1,
            84.8
          ],
          [
            10.1,
            85.0
          ]
        ]
      }
    },
    {
      "id": "ngs-risyoinkaikan",
      "office": "tachikawa",
      "name": "理性院会館",
      "rooms": [],
      "address": "東京都足立区柳原2-5-1",
      "tel": "",
      "access": "JR常磐線/東京メトロ日比谷線/東京メトロ千代田線/東武線「北千住駅」より徒歩7分\n東武線「牛田駅」より徒歩7分\n東武線「関屋駅」より徒歩7分\n首都中央環状線「千住新橋」内回り出口より車で約20分",
      "map": "maps/ngs-risyoinkaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 43.3,
        "y": 46.8,
        "keep": [
          [
            6.9,
            46.1
          ],
          [
            4.7,
            45.6
          ],
          [
            2.4,
            51.1
          ]
        ]
      },
      "pos": [
        35.7494115,
        139.8107077
      ]
    },
    {
      "id": "ngs-shoanjinehan",
      "office": "tachikawa",
      "name": "正安寺 ねはん会館",
      "rooms": [],
      "address": "東京都足立区東伊興4-14-3",
      "tel": "",
      "access": "東武伊勢崎線「竹ノ塚」駅より徒歩20分\n東武伊勢崎線「竹ノ塚」駅よりタクシー5分\n首都高速6号三郷線「八潮PA」上りより車で20分",
      "map": "maps/ngs-shoanjinehan_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 47.8,
        "y": 35.6,
        "keep": [
          [
            56.8,
            93.1
          ]
        ]
      }
    },
    {
      "id": "ngs-syooji-kiamari",
      "office": "tachikawa",
      "name": "性翁寺 木余堂会館",
      "rooms": [],
      "address": "東京都足立区扇2-19-3",
      "tel": "",
      "access": "日暮里・舎人ライナー 「扇大橋駅」より徒歩5分\n首都中央環状線「扇大橋出入口」内回り出口より車で5分",
      "map": "maps/ngs-syooji-kiamari_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 37.1,
        "y": 64.4,
        "keep": [
          [
            88.6,
            60.5
          ]
        ]
      }
    },
    {
      "id": "ngs-syosenji-akamonkaikan",
      "office": "tachikawa",
      "name": "勝専寺 赤門会館",
      "rooms": [],
      "address": "東京都足立区千住2-11",
      "tel": "",
      "access": "東武伊勢崎線/JR常磐線/千代田線/日比谷線「北千住駅」から徒歩7分\n首都中央環状線「扇大橋出入口」内回り出口より車で15分",
      "map": "maps/ngs-syosenji-akamonkaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 53.4,
        "y": 35.6,
        "keep": [
          [
            83.6,
            34.5
          ],
          [
            83.6,
            34.4
          ],
          [
            85.9,
            40.5
          ]
        ]
      }
    },
    {
      "id": "ngs-zenojikaikan",
      "office": "tachikawa",
      "name": "善応寺会館",
      "rooms": [],
      "address": "東京都足立区興野2-20-5",
      "tel": "",
      "access": "日暮里・舎人ライナー「高野駅」より徒歩13分\n首都中央環状線 「扇大橋出入口」内回り出口より車で12分",
      "map": "maps/ngs-zenojikaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 37.5,
        "keep": [
          [
            6.9,
            36.5
          ],
          [
            6.9,
            36.4
          ],
          [
            7.8,
            87.8
          ]
        ]
      }
    },
    {
      "id": "ngs-hozoji",
      "office": "saitama",
      "name": "宝蔵寺",
      "rooms": [],
      "address": "埼玉県朝霞市宮戸4-2-1",
      "tel": "",
      "access": "JR武蔵野線「北朝霞駅」からタクシーで12分\n「和光北IC」より車で14分",
      "map": "maps/ngs-hozoji_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 35.6,
        "keep": [
          [
            53.1,
            93.0
          ],
          [
            52.9,
            93.0
          ],
          [
            53.1,
            93.1
          ]
        ]
      },
      "pos": [
        35.8266979,
        139.5897679
      ]
    },
    {
      "id": "ngs-sengawasaijo",
      "office": "tachikawa",
      "name": "仙川斎場 正善寺別院",
      "rooms": [],
      "address": "東京都調布市若葉町1-42-5",
      "tel": "",
      "access": "京王線「仙川駅」より徒歩5分\n京王線「千歳烏山駅」より車で約4分",
      "map": "maps/ngs-sengawasaijo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 63.2,
        "keep": [
          [
            61.2,
            30.8
          ]
        ]
      }
    },
    {
      "id": "ngs-honzoji",
      "office": "tachikawa",
      "name": "本蔵寺",
      "rooms": [],
      "address": "東京都江戸川区北小岩3-22-19",
      "tel": "",
      "access": "京成本線「江戸川駅」から徒歩3分\nJR総武線「小岩駅」から徒歩約15分\n市川中央IC（東京外環自動車道）→国道14号線→市川橋を越えて最初の信号を右折（時間帯規制有）→本蔵寺\n一之江IC（首都高速7号小松川線）→環七通り（都道318号線）を北上→鹿本中学校前を右折、しばらく直進→本蔵寺",
      "map": "maps/ngs-honzoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 54.6,
        "keep": [
          [
            41.2,
            36.2
          ]
        ]
      }
    },
    {
      "id": "ngs-manpukuji-kaikan",
      "office": "tachikawa",
      "name": "萬福寺会館",
      "rooms": [],
      "address": "東京都江戸川区東小岩2-2-4",
      "tel": "",
      "access": "京成本線「京成小岩駅」より徒歩2分\nJR総武線「小岩駅」より徒歩15分\n東京外環自動車道「市川中央IC」内回り出口より車で16分",
      "map": "maps/ngs-manpukuji-kaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 39.5,
        "y": 64.4,
        "keep": [
          [
            6.9,
            26.5
          ],
          [
            52.8,
            6.9
          ],
          [
            93.1,
            45.8
          ]
        ]
      },
      "pos": [
        35.7246131,
        139.8917825
      ]
    },
    {
      "id": "ngs-mizuesosaijo",
      "office": "tachikawa",
      "name": "瑞江葬儀所",
      "rooms": [],
      "address": "東京都江戸川区春江町3-26-1",
      "tel": "",
      "access": "都営地下鉄新宿線「瑞江駅」より徒歩13分\n首都高速6号向島線「箱崎PA」上りより車で15分\n羽田空港第二ターミナルより、リムジンバス（都営新宿線 一之江駅行き）乗車。一之江駅よりタクシー7分。",
      "map": "maps/ngs-mizuesosaijo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 50.6,
        "y": 35.6,
        "keep": [
          [
            93.1,
            46.4
          ],
          [
            93.2,
            46.4
          ]
        ]
      }
    },
    {
      "id": "ngs-tomyoji-meisei",
      "office": "tachikawa",
      "name": "燈明寺",
      "rooms": [],
      "address": "東京都江戸川区平井6-17-30",
      "tel": "",
      "access": "JR中央/総武線「平井駅」より徒歩4分\n首都7号小松川線「小松川JCT」下りより車で15分",
      "map": "maps/ngs-tomyoji-meisei_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 43.3,
        "keep": [
          [
            84.2,
            70.2
          ]
        ]
      }
    },
    {
      "id": "ngs-tosenji",
      "office": "tachikawa",
      "name": "唐泉寺",
      "rooms": [],
      "address": "東京都江戸川区北小岩7-10-10",
      "tel": "",
      "access": "京成線「小岩駅」北口より徒歩10分\n北総線「新柴又駅」より徒歩15分\n京成小岩駅北口より「亀有行き」バスにて3つ目、「江戸川不動尊唐泉寺」下車\n東京外環自動車道「松戸IC」内回り出口より車で20分\n東京外環自動車道「市川北IC」外回り出口より車で20分",
      "map": "maps/ngs-tosenji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 57.4,
        "y": 35.6,
        "keep": [
          [
            6.9,
            61.4
          ],
          [
            6.9,
            61.6
          ],
          [
            93.1,
            93.0
          ]
        ]
      }
    },
    {
      "id": "ngs-tsubakichuokaikan",
      "office": "tachikawa",
      "name": "椿中央会館",
      "rooms": [],
      "address": "東京都江戸川区春江町3-26",
      "tel": "",
      "access": "都営地下鉄新宿線「瑞江駅」より徒歩10分\n首都中央環状線「船堀橋出入口」内回り出口より車で15分",
      "map": "maps/ngs-tsubakichuokaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 52.5,
        "y": 50.7,
        "keep": [
          [
            93.1,
            68.1
          ]
        ]
      }
    },
    {
      "id": "ngs-zenkeiji-joshoden",
      "office": "tachikawa",
      "name": "善慶寺 常照殿",
      "rooms": [],
      "address": "東京都江戸川区北小岩6-34-20",
      "tel": "",
      "access": "京成本線「京成小岩駅」より徒歩2分",
      "map": "maps/ngs-zenkeiji-joshoden_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 56.3,
        "y": 35.6,
        "keep": [
          [
            41.8,
            33.7
          ],
          [
            41.6,
            33.7
          ]
        ]
      }
    },
    {
      "id": "ngs-tamadera",
      "office": "tachikawa",
      "name": "多磨寺",
      "rooms": [],
      "address": "東京都府中市紅葉丘2-33-2",
      "tel": "",
      "access": "西武多摩川線「多磨駅」より徒歩7分",
      "map": "maps/ngs-tamadera_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 45.5,
        "keep": [
          [
            93.1,
            63.4
          ],
          [
            93.1,
            63.5
          ]
        ]
      }
    },
    {
      "id": "ngs-daizenin",
      "office": "tachikawa",
      "name": "大善院 大善院会館",
      "rooms": [],
      "address": "東京都東村山市野口町4-16-1",
      "tel": "",
      "access": "西武新宿線「東村山駅」より徒歩6分\n西武多摩湖線「武蔵大和駅」より車で8分",
      "map": "maps/ngs-daizenin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 37.7,
        "y": 42.4,
        "keep": [
          [
            86.9,
            72.8
          ]
        ]
      }
    },
    {
      "id": "ngs-shokoji",
      "office": "tachikawa",
      "name": "照光寺 多摩湖町別院",
      "rooms": [],
      "address": "東京都東村山市多摩湖町1-12-2",
      "tel": "",
      "access": "西武多摩湖「武蔵大和駅」より徒歩12分\n西武西武沿線「西武園駅」より徒歩12分\n西武多摩湖「武蔵大和駅」よりタクシー4分",
      "map": "maps/ngs-shokoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 63.4,
        "y": 52.8,
        "keep": [
          [
            59.2,
            6.8
          ],
          [
            22.9,
            93.1
          ],
          [
            10.0,
            20.0
          ]
        ]
      },
      "pos": [
        35.7616603,
        139.4492903
      ]
    },
    {
      "id": "ngs-chosenji",
      "office": "saitama",
      "name": "長泉寺 甲子会館",
      "rooms": [],
      "address": "埼玉県入間市豊岡2-2-8",
      "tel": "",
      "access": "西武池袋線「入間市」駅より徒歩12分\n「入間IC」より車で9分",
      "map": "maps/ngs-chosenji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 40.5,
        "y": 64.4,
        "keep": [
          [
            78.5,
            7.0
          ],
          [
            78.4,
            6.8
          ],
          [
            78.5,
            6.8
          ]
        ]
      }
    },
    {
      "id": "ngs-kosoji",
      "office": "saitama",
      "name": "高倉寺",
      "rooms": [],
      "address": "埼玉県入間市高倉3-2-21",
      "tel": "",
      "access": "西武池袋線「入間市駅」より徒歩 15分\n「入間IC」より車で10分",
      "map": "maps/ngs-kosoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 56.6,
        "keep": [
          [
            93.1,
            30.2
          ]
        ]
      },
      "pos": [
        35.8394413,
        139.3785416
      ]
    },
    {
      "id": "ngs-rengein",
      "office": "saitama",
      "name": "蓮花院会館",
      "rooms": [],
      "address": "埼玉県入間市春日町2-9-1",
      "tel": "",
      "access": "西武新宿線「入間市駅」よりタクシー 10分\n「狭山日高IC」より車で15分",
      "map": "maps/ngs-rengein_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 39.2,
        "keep": [
          [
            48.5,
            82.5
          ]
        ]
      },
      "pos": [
        35.8476776,
        139.3876873
      ]
    },
    {
      "id": "ngs-hokkaijijorakuin",
      "office": "tachikawa",
      "name": "常楽院ホール",
      "rooms": [],
      "address": "東京都板橋区前野町4-20-8",
      "tel": "",
      "access": "都営三田線「志村坂上」駅より、徒歩7分\n東武東上線「ときわ台」駅より徒歩8分",
      "map": "maps/ngs-hokkaijijorakuin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 56.4,
        "y": 64.4,
        "keep": [
          [
            93.1,
            23.8
          ],
          [
            18.5,
            6.8
          ],
          [
            18.5,
            6.7
          ]
        ]
      }
    },
    {
      "id": "ngs-kanmyojikaikan",
      "office": "tachikawa",
      "name": "観明寺",
      "rooms": [],
      "address": "東京都板橋区板橋3-25-1",
      "tel": "",
      "access": "都営三田線「板橋区役所前駅」より徒歩5分",
      "map": "maps/ngs-kanmyojikaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 37.6,
        "y": 43.5,
        "keep": [
          [
            6.9,
            34.8
          ],
          [
            6.9,
            34.6
          ]
        ]
      }
    },
    {
      "id": "ngs-nanzoin",
      "office": "tachikawa",
      "name": "南蔵院 福聚殿",
      "rooms": [],
      "address": "東京都板橋区蓮沼町48-8",
      "tel": "",
      "access": "都営三田線「本蓮沼」駅より徒歩3分\n首都高速5号池袋線「志村PA」上りより車で10分",
      "map": "maps/ngs-nanzoin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 64.4,
        "keep": [
          [
            72.5,
            90.9
          ],
          [
            72.6,
            90.9
          ],
          [
            72.5,
            91.0
          ]
        ]
      }
    },
    {
      "id": "ngs-daishouji",
      "office": "tachikawa",
      "name": "大聖寺",
      "rooms": [],
      "address": "東京都葛飾区水元5-13-5",
      "tel": "",
      "access": "バス停(水元五丁目／京成バス)徒歩2分\n東京外環自動車道 三郷南ICより約5分",
      "map": "maps/ngs-daishouji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 57.9,
        "y": 44.9,
        "keep": [
          [
            19.3,
            6.8
          ],
          [
            80.2,
            93.1
          ],
          [
            80.2,
            93.2
          ]
        ]
      },
      "pos": [
        35.7905356,
        139.8610798
      ]
    },
    {
      "id": "ngs-ohanachayasaijo",
      "office": "tachikawa",
      "name": "四ツ木･お花茶屋会館",
      "rooms": [],
      "address": "東京都葛飾区白鳥2-5-5",
      "tel": "",
      "access": "京成本線「お花茶屋駅」より徒歩5分\n都営バス(浅草寿町～金町)「白鳥1丁目」より徒歩5分\n京王バス(亀有～葛飾区役所または奥戸車庫)「お花茶屋」より徒歩3分",
      "map": "maps/ngs-ohanachayasaijo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 41.0,
        "y": 35.6,
        "keep": [
          [
            23.2,
            37.6
          ],
          [
            23.2,
            37.7
          ]
        ]
      }
    },
    {
      "id": "ngs-reitsujikaikan",
      "office": "tachikawa",
      "name": "霊通寺会館",
      "rooms": [],
      "address": "東京都葛飾区東金町4-20-11",
      "tel": "",
      "access": "JR常磐線「金町駅」より徒歩7分",
      "map": "maps/ngs-reitsujikaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 63.0,
        "y": 35.6,
        "keep": [
          [
            13.5,
            83.4
          ],
          [
            13.4,
            83.4
          ],
          [
            11.1,
            93.1
          ]
        ]
      }
    },
    {
      "id": "ngs-zenpukuin",
      "office": "tachikawa",
      "name": "善福院 密厳堂会館",
      "rooms": [],
      "address": "東京都葛飾区四つ木3-4-29",
      "tel": "",
      "access": "京成押上線「四ツ木駅」より徒歩12分",
      "map": "maps/ngs-zenpukuin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 37.8,
        "keep": [
          [
            90.4,
            86.7
          ],
          [
            6.9,
            67.5
          ]
        ]
      }
    },
    {
      "id": "ngs-enryuin",
      "office": "tachikawa",
      "name": "円隆院",
      "rooms": [],
      "address": "東京都江東区三好1-2-11",
      "tel": "",
      "access": "都営地下鉄大江戸線 「清澄白河駅」A3出口より徒歩5分\n東京メトロ半蔵門線「清澄白河駅」A３出口より徒歩5分\n箱崎IC「清洲橋出口」右折→清澄交差点右折→天ぷら「片山」左折",
      "map": "maps/ngs-enryuin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 61.2,
        "y": 35.6,
        "keep": [
          [
            50.4,
            14.7
          ]
        ]
      }
    },
    {
      "id": "ngs-jishoin",
      "office": "tachikawa",
      "name": "自性院",
      "rooms": [],
      "address": "東京都江東区亀戸6-35-23",
      "tel": "",
      "access": "JR 総武線「亀戸駅」より徒歩10分\n都営新宿線「大島駅」徒歩10分\n首都7号小松川線 [錦糸町出入口]下り出口より車で6分",
      "map": "maps/ngs-jishoin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 42.1,
        "keep": [
          [
            44.7,
            18.1
          ],
          [
            44.6,
            18.1
          ],
          [
            87.7,
            81.9
          ]
        ]
      },
      "pos": [
        35.6944882,
        139.8305412
      ]
    },
    {
      "id": "ngs-jyomyoji-ziondo",
      "office": "tachikawa",
      "name": "上妙寺 慈恩堂",
      "rooms": [],
      "address": "東京都江東区東砂1-4-6",
      "tel": "",
      "access": "都営新宿線「大島駅」または「東大島駅」より徒歩15分\n首都7号小松川線「小松川JCT」下りより車で16分",
      "map": "maps/ngs-jyomyoji-ziondo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 52.5,
        "y": 64.4,
        "keep": [
          [
            6.9,
            11.3
          ],
          [
            6.9,
            11.1
          ],
          [
            93.1,
            6.9
          ]
        ]
      }
    },
    {
      "id": "ngs-oshoin",
      "office": "tachikawa",
      "name": "雄松院",
      "rooms": [],
      "address": "東京都江東区白河1-1-8",
      "tel": "",
      "access": "半蔵門線「清澄白河駅」より徒歩2分\n都営大江戸線「森下駅」より徒歩約10分\n首都9号深川線「福住出入口」上り出口より車で6分",
      "map": "maps/ngs-oshoin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 64.4,
        "keep": [
          [
            60.6,
            55.9
          ]
        ]
      }
    },
    {
      "id": "ngs-semmeiinkaikan",
      "office": "tachikawa",
      "name": "宣明院会館",
      "rooms": [],
      "address": "東京都江東区平野2-3-4",
      "tel": "",
      "access": "大江戸線/半蔵門線「清澄白河駅」より徒歩8分\n首都9号深川線「福住出入口」上り出口より車で6分",
      "map": "maps/ngs-semmeiinkaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 43.8,
        "keep": [
          [
            41.8,
            6.9
          ],
          [
            41.6,
            6.9
          ],
          [
            41.8,
            6.8
          ]
        ]
      }
    },
    {
      "id": "ngs-supportcenter-koto",
      "office": "tachikawa",
      "name": "サポートセンター江東",
      "rooms": [],
      "address": "東京都江東区大島1-36-12",
      "tel": "",
      "access": "都営新宿線「西大島駅」徒歩5分\n首都9号深川線「木場出入口」下り出口より車で12分",
      "map": "maps/ngs-supportcenter-koto_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 42.5,
        "y": 63.9,
        "keep": [
          [
            46.8,
            43.5
          ]
        ]
      }
    },
    {
      "id": "ngs-saihoji",
      "office": "tachikawa",
      "name": "西方寺三鷹大沢別院",
      "rooms": [],
      "address": "東京都三鷹市大沢1-15-2",
      "tel": "",
      "access": "西武多摩川線「多磨駅」よりタクシーで10分\n「調布IC」より車で8分",
      "map": "maps/ngs-saihoji_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 35.6,
        "keep": [
          [
            6.9,
            31.3
          ],
          [
            40.7,
            93.1
          ],
          [
            22.9,
            83.0
          ]
        ]
      },
      "pos": [
        35.6752279,
        139.5394355
      ]
    },
    {
      "id": "ngs-choenzenji",
      "office": "tachikawa",
      "name": "長圓禅寺斎場",
      "rooms": [],
      "address": "東京都武蔵村山市本町3-40-1",
      "tel": "",
      "access": "西武拝島線「武蔵砂川駅」よりタクシーで約17分\n多摩モノレール「上北台駅」よりタクシーで約10分",
      "map": "maps/ngs-choenzenji_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 50.8,
        "y": 35.7,
        "keep": [
          [
            93.1,
            60.3
          ],
          [
            63.7,
            93.1
          ],
          [
            6.9,
            11.1
          ]
        ]
      },
      "pos": [
        35.7586122,
        139.3819497
      ]
    },
    {
      "id": "ngs-anyoji",
      "office": "tachikawa",
      "name": "安養寺",
      "rooms": [],
      "address": "東京都武蔵野市吉祥寺東町1-1-21",
      "tel": "",
      "access": "JR中央本線「吉祥寺駅」より徒歩5分\n京王井の頭線「吉祥寺駅」 徒歩5分\n「調布IC」より車で24分",
      "map": "maps/ngs-anyoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 46.5,
        "y": 35.6,
        "keep": [
          [
            44.9,
            60.6
          ],
          [
            46.0,
            65.9
          ],
          [
            45.8,
            65.9
          ]
        ]
      }
    },
    {
      "id": "ngs-emmeiji",
      "office": "tachikawa",
      "name": "延命寺斎場",
      "rooms": [],
      "address": "東京都武蔵野市八幡町1-1-2",
      "tel": "",
      "access": "JR中央本線「三鷹駅」よりタクシー9分\n「調布IC」より車で23分",
      "map": "maps/ngs-emmeiji_osm.png",
      "notes": [],
      "farStation": true,
      "parking": "none",
      "focus": {
        "x": 47.9,
        "y": 53.7,
        "keep": [
          [
            59.1,
            93.1
          ],
          [
            29.1,
            7.1
          ],
          [
            70.9,
            6.8
          ]
        ]
      },
      "pos": [
        35.7145973,
        139.5578149
      ]
    },
    {
      "id": "ngs-shofukuji",
      "office": "tachikawa",
      "name": "正福寺",
      "rooms": [],
      "address": "東京都武蔵野市吉祥寺南町2-9-4",
      "tel": "",
      "access": "JR中央本線「吉祥寺駅」より徒歩4分\n京王井の頭線「吉祥寺駅」 徒歩4分\n「高井戸IC」より車で17分",
      "map": "maps/ngs-shofukuji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 56.9,
        "y": 35.6,
        "keep": [
          [
            29.4,
            36.0
          ],
          [
            29.4,
            36.1
          ],
          [
            28.6,
            25.0
          ]
        ]
      }
    },
    {
      "id": "ngs-araiyakushi",
      "office": "tachikawa",
      "name": "新井薬師梅照院 大悲殿",
      "rooms": [],
      "address": "東京都中野区新井5-3-5",
      "tel": "",
      "access": "西武新宿線「新井薬師前駅」より徒歩6分\nJR「中野駅」より徒歩13分\n「中野長者橋IC」より車で15分",
      "map": "maps/ngs-araiyakushi_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 40.5,
        "y": 64.4,
        "keep": [
          [
            93.1,
            44.0
          ],
          [
            93.1,
            43.9
          ],
          [
            93.2,
            44.0
          ]
        ]
      }
    },
    {
      "id": "ngs-jissouin",
      "office": "tachikawa",
      "name": "実相院 如意ホール",
      "rooms": [],
      "address": "東京都中野区沼袋4-1-1",
      "tel": "",
      "access": "西武新宿線 「沼袋駅」より徒歩3分\n「西池袋IC」より車で15分",
      "map": "maps/ngs-jissouin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 45.5,
        "keep": [
          [
            77.7,
            63.5
          ]
        ]
      }
    },
    {
      "id": "ngs-joganji",
      "office": "tachikawa",
      "name": "成願寺 長者閣",
      "rooms": [],
      "address": "東京都中野区本町2-26-6",
      "tel": "",
      "access": "丸ノ内線・大江戸線「中野坂上駅」より徒歩3分",
      "map": "maps/ngs-joganji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 42.9,
        "y": 47.6,
        "keep": [
          [
            40.6,
            6.9
          ],
          [
            40.6,
            6.8
          ],
          [
            53.6,
            4.8
          ]
        ]
      }
    },
    {
      "id": "ngs-kongoji",
      "office": "tachikawa",
      "name": "金剛寺",
      "rooms": [],
      "address": "東京都中野区上高田4-9-8",
      "tel": "",
      "access": "東西線「落合駅」より徒歩8分\n西武新宿線「新井薬師前駅」より徒歩10分\n大江戸線「中井駅」より徒歩10分",
      "map": "maps/ngs-kongoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 35.6,
        "keep": [
          [
            89.3,
            56.0
          ],
          [
            89.3,
            56.1
          ],
          [
            93.1,
            17.9
          ]
        ]
      },
      "pos": [
        35.7124892,
        139.6797701
      ]
    },
    {
      "id": "ngs-nakano-jigenji",
      "office": "tachikawa",
      "name": "慈眼寺",
      "rooms": [],
      "address": "東京都中野区中央3-33-3",
      "tel": "",
      "access": "丸ノ内線「新中野駅」より徒歩4分\n「中野長者橋IC」より車で10分",
      "map": "maps/ngs-nakano-jigenji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 36.0,
        "keep": [
          [
            17.0,
            42.2
          ],
          [
            17.0,
            42.3
          ],
          [
            16.9,
            42.2
          ]
        ]
      }
    },
    {
      "id": "ngs-reimyoji",
      "office": "tachikawa",
      "name": "霊妙寺",
      "rooms": [],
      "address": "東京都中野区本町2-6-9",
      "tel": "",
      "access": "JR「東中野駅」より約6分\n大江戸線「中野坂上駅」下車、約10分",
      "map": "maps/ngs-reimyoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 56.6,
        "y": 62.7,
        "keep": [
          [
            93.1,
            93.1
          ],
          [
            93.1,
            93.2
          ],
          [
            70.8,
            6.8
          ]
        ]
      },
      "pos": [
        35.692437,
        139.679985
      ]
    },
    {
      "id": "ngs-rengesaijo",
      "office": "tachikawa",
      "name": "蓮華寺斎場",
      "rooms": [],
      "address": "東京都中野区江古田1-6-4",
      "tel": "",
      "access": "西武新宿線「新井薬師前駅」より徒歩15分\n「中野長者橋IC」「新板橋IC」より車で17分",
      "map": "maps/ngs-rengesaijo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 36.6,
        "y": 48.6,
        "keep": [
          [
            90.2,
            54.8
          ],
          [
            17.4,
            6.8
          ],
          [
            29.3,
            93.1
          ]
        ]
      },
      "pos": [
        35.7244324,
        139.6738925
      ]
    },
    {
      "id": "ngs-ryonenji",
      "office": "tachikawa",
      "name": "了然寺会館",
      "rooms": [],
      "address": "東京都中野区松が丘2-2-2",
      "tel": "",
      "access": "西武新宿線「新井薬師駅」より徒歩5分\n西武新宿線「沼袋駅」より徒歩8分\nJR「中野駅」より徒歩15分",
      "map": "maps/ngs-ryonenji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 56.1,
        "y": 41.1,
        "keep": [
          [
            6.9,
            28.4
          ],
          [
            93.1,
            76.8
          ],
          [
            93.1,
            76.9
          ]
        ]
      }
    },
    {
      "id": "ngs-sara-kaikan",
      "office": "tachikawa",
      "name": "明治寺 百観音沙羅会館",
      "rooms": [],
      "address": "東京都中野区沼袋2-28-20",
      "tel": "",
      "access": "西武新宿線 「沼袋駅」より徒歩4分",
      "map": "maps/ngs-sara-kaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 44.4,
        "keep": [
          [
            67.0,
            66.8
          ],
          [
            67.2,
            66.8
          ]
        ]
      }
    },
    {
      "id": "ngs-shozoin",
      "office": "tachikawa",
      "name": "正蔵院",
      "rooms": [],
      "address": "東京都中野区弥生町4-12-1",
      "tel": "",
      "access": "丸ノ内線「中野新橋駅」から徒歩5分",
      "map": "maps/ngs-shozoin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 37.6,
        "y": 57.2,
        "keep": [
          [
            45.0,
            28.5
          ]
        ]
      }
    },
    {
      "id": "ngs-enkoinkaikan",
      "office": "tachikawa",
      "name": "円光院会館",
      "rooms": [],
      "address": "東京都練馬区貫井5-7-3",
      "tel": "",
      "access": "西武池袋線「中村橋駅」より徒歩10分\n首都5号池袋線「中台出入口」下り出口より車で20分",
      "map": "maps/ngs-enkoinkaikan_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 61.4,
        "y": 35.6,
        "keep": [
          [
            85.6,
            85.7
          ],
          [
            85.6,
            85.9
          ],
          [
            14.4,
            93.1
          ]
        ]
      }
    },
    {
      "id": "ngs-fukuzenji-yuishindo",
      "office": "tachikawa",
      "name": "福泉禅寺 唯心堂",
      "rooms": [],
      "address": "東京都練馬区中村南2-19-9",
      "tel": "",
      "access": "西武新宿線「鷺ノ宮駅」「都立家政駅」より徒歩10分\n関越自動車道「練馬IC」上り出口より車で20分",
      "map": "maps/ngs-fukuzenji-yuishindo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 51.1,
        "y": 35.6,
        "keep": [
          [
            21.5,
            90.4
          ],
          [
            21.5,
            90.5
          ],
          [
            78.5,
            93.1
          ]
        ]
      }
    },
    {
      "id": "ngs-higashihonganji",
      "office": "tachikawa",
      "name": "東本願寺 真宗会館",
      "rooms": [],
      "address": "東京都練馬区谷原1-3-7",
      "tel": "",
      "access": "西武池袋線「練馬高野台駅」より徒歩約17分\n西武池袋線/都営大江戸線「練馬駅」より西武バス「成増町行」約15分、「高松三丁目」下車徒歩1分\n都営大江戸線「光が丘駅」より徒歩約20分\n東京外環自動車道「和光IC」外回り出口より車で20分",
      "map": "maps/ngs-higashihonganji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 36.1,
        "y": 52.6,
        "keep": [
          [
            53.7,
            6.9
          ],
          [
            6.9,
            93.0
          ],
          [
            6.9,
            93.2
          ]
        ]
      },
      "pos": [
        35.7492095,
        139.6244502
      ]
    },
    {
      "id": "ngs-honryuji",
      "office": "tachikawa",
      "name": "本立寺",
      "rooms": [],
      "address": "東京都練馬区関町北4-16-3",
      "tel": "",
      "access": "西武新宿線「武蔵関駅」より徒歩3分\n東京外環自動車道「大泉IC」内回り出口より車で25分",
      "map": "maps/ngs-honryuji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 48.2,
        "keep": [
          [
            75.8,
            55.6
          ],
          [
            75.9,
            55.6
          ]
        ]
      }
    },
    {
      "id": "ngs-saishojisaijo",
      "office": "tachikawa",
      "name": "最勝寺",
      "rooms": [],
      "address": "東京都練馬区関町東2-10-3",
      "tel": "",
      "access": "西武新宿線「武蔵関駅」より徒歩5分\n関越自動車道「練馬IC」上り出口より車で25分",
      "map": "maps/ngs-saishojisaijo_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 52.8,
        "keep": [
          [
            18.7,
            53.3
          ]
        ]
      }
    },
    {
      "id": "ngs-sosyuin",
      "office": "tachikawa",
      "name": "宗周院",
      "rooms": [],
      "address": "東京都練馬区練馬4-26-17",
      "tel": "",
      "access": "都営大江戸線「豊島園駅」より徒歩2分\n関越自動車道「練馬IC」上り出口より車で20分",
      "map": "maps/ngs-sosyuin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 37.3,
        "y": 37.5,
        "keep": [
          [
            32.6,
            28.6
          ],
          [
            32.5,
            28.6
          ]
        ]
      }
    },
    {
      "id": "ngs-syomyoin",
      "office": "tachikawa",
      "name": "稱名院",
      "rooms": [],
      "address": "東京都練馬区練馬4-26-21",
      "tel": "",
      "access": "西武豊島線「豊島園駅」より徒歩3分\n都営大江戸線「豊島園駅」A１出口より徒歩2分",
      "map": "maps/ngs-syomyoin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 39.3,
        "y": 36.9,
        "keep": [
          [
            26.5,
            30.5
          ],
          [
            26.5,
            30.2
          ]
        ]
      }
    },
    {
      "id": "ngs-renkoji",
      "office": "saitama",
      "name": "蓮光寺 聖天堂斎場",
      "rooms": [],
      "address": "埼玉県新座市馬場1-9-3",
      "tel": "",
      "access": "JR武蔵野線「新座駅」よりタクシー 15分\n西武池袋線「ひばりヶ丘」駅（北口）から「朝霞台駅」行き 「新座高校」または「蓮光寺前」下車 徒歩3分\nJR武蔵野線「北朝霞」駅/東武東上線「朝霞台」駅（南口）から「ひばりヶ丘駅北口」行き又は「新座営業所」行き「蓮光寺前」下車 徒歩3分",
      "map": "maps/ngs-renkoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 38.9,
        "y": 42.5,
        "keep": [
          [
            12.9,
            6.8
          ],
          [
            87.1,
            17.3
          ],
          [
            31.9,
            93.1
          ]
        ]
      },
      "pos": [
        35.780855,
        139.571599
      ]
    },
    {
      "id": "ngs-moresupport-musashino",
      "office": "tachikawa",
      "name": "モアサポートむさしの",
      "rooms": [],
      "address": "東京都西東京市保谷町3-24-6",
      "tel": "",
      "access": "西武新宿線「西武柳沢駅」より徒歩1分",
      "map": "maps/ngs-moresupport-musashino_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 48.9,
        "keep": [
          [
            37.4,
            53.4
          ]
        ]
      }
    },
    {
      "id": "ngs-jigenji",
      "office": "saitama",
      "name": "慈眼寺 誠心殿",
      "rooms": [],
      "address": "埼玉県狭山市入間川1-9-37",
      "tel": "",
      "access": "西武新宿線「狭山市駅」よりタクシーで約3分\n西武鉄道「狭山市駅」西口より徒歩約8分",
      "map": "maps/ngs-jigenji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 38.0,
        "y": 59.9,
        "keep": [
          [
            86.0,
            20.6
          ],
          [
            86.0,
            20.4
          ]
        ]
      }
    },
    {
      "id": "ngs-kofukuji",
      "office": "saitama",
      "name": "廣福寺",
      "rooms": [],
      "address": "埼玉県狭山市下奥富844",
      "tel": "",
      "access": "西武新宿線「新狭山駅」より徒歩 10分\n川越ICより 国道16号線 狭山方面へ15分",
      "map": "maps/ngs-kofukuji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 35.9,
        "keep": [
          [
            93.1,
            92.2
          ],
          [
            93.1,
            92.4
          ]
        ]
      }
    },
    {
      "id": "ngs-tokurinji",
      "office": "saitama",
      "name": "徳林寺",
      "rooms": [],
      "address": "埼玉県狭山市入間川2-3",
      "tel": "",
      "access": "西武新宿線「 狭山市駅」より徒歩5分\n「狭山PA」外回り出口より車で16分",
      "map": "maps/ngs-tokurinji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 42.1,
        "y": 42.5,
        "keep": [
          [
            73.5,
            72.4
          ]
        ]
      }
    },
    {
      "id": "ngs-azabusan-semmyoji",
      "office": "tachikawa",
      "name": "麻布山 泉明寺",
      "rooms": [],
      "address": "東京都渋谷区恵比寿南2-12-7",
      "tel": "",
      "access": "JR山手線「恵比寿駅」西口より徒歩8分\n日比谷線「恵比寿駅」5番出口より徒歩6分\n東急バス渋谷72系統「防衛省技術研究所」徒歩1分\n首都2号目黒線「天現寺出入口」下り出口より車で10分",
      "map": "maps/ngs-azabusan-semmyoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 37.5,
        "y": 47.8,
        "keep": [
          [
            50.9,
            21.3
          ],
          [
            40.8,
            16.9
          ]
        ]
      }
    },
    {
      "id": "ngs-chousenji",
      "office": "tachikawa",
      "name": "長泉寺",
      "rooms": [],
      "address": "東京都渋谷区神宮前6-25-12",
      "tel": "",
      "access": "副都心線・千代田線「明治神宮前駅」より徒歩4分\nJR山手線「原宿駅」より徒歩11分\n首都高速「代々木PA」上り出口より車で約8分",
      "map": "maps/ngs-chousenji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 45.1,
        "y": 36.7,
        "keep": [
          [
            64.6,
            19.8
          ],
          [
            57.0,
            15.8
          ],
          [
            41.9,
            7.0
          ]
        ]
      }
    },
    {
      "id": "ngs-daizenji",
      "office": "tachikawa",
      "name": "大善寺",
      "rooms": [],
      "address": "東京都渋谷区本町5-31-5",
      "tel": "",
      "access": "京王線「幡ヶ谷駅」より徒歩10分",
      "map": "maps/ngs-daizenji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 35.9,
        "keep": [
          [
            34.5,
            92.3
          ],
          [
            34.4,
            92.3
          ],
          [
            34.5,
            92.5
          ]
        ]
      }
    },
    {
      "id": "ngs-joguji",
      "office": "tachikawa",
      "name": "上宮寺会館",
      "rooms": [],
      "address": "東京都渋谷区広尾5-2-29",
      "tel": "",
      "access": "東京メトロ日比谷線「広尾駅」より徒歩3分",
      "map": "maps/ngs-joguji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 51.6,
        "y": 42.5,
        "keep": [
          [
            60.9,
            31.1
          ]
        ]
      }
    },
    {
      "id": "ngs-oukeiji",
      "office": "tachikawa",
      "name": "應慶寺",
      "rooms": [],
      "address": "東京都渋谷区元代々木町24-3",
      "tel": "",
      "access": "小田急線「代々木八幡駅」より徒歩4分",
      "map": "maps/ngs-oukeiji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 38.1,
        "y": 57.0,
        "keep": [
          [
            71.4,
            68.5
          ]
        ]
      }
    },
    {
      "id": "ngs-risshoji",
      "office": "tachikawa",
      "name": "立正寺",
      "rooms": [],
      "address": "東京都渋谷区代々木4-23-13",
      "tel": "",
      "access": "小田急線「参宮橋駅」より徒歩5分",
      "map": "maps/ngs-risshoji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 41.3,
        "keep": [
          [
            77.9,
            76.0
          ]
        ]
      }
    },
    {
      "id": "ngs-seiganji",
      "office": "tachikawa",
      "name": "清岸寺会館",
      "rooms": [],
      "address": "東京都渋谷区幡ヶ谷2-36-1",
      "tel": "",
      "access": "京王線「笹塚駅」より徒歩6分",
      "map": "maps/ngs-seiganji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 37.0,
        "y": 38.1,
        "keep": [
          [
            81.0,
            40.6
          ],
          [
            6.9,
            85.7
          ]
        ]
      }
    },
    {
      "id": "ngs-shorinji",
      "office": "tachikawa",
      "name": "聖輪寺",
      "rooms": [],
      "address": "東京都渋谷区千駄ケ谷1-13-11",
      "tel": "",
      "access": "都営大江戸線「国立競技場駅」A3出口より徒歩5分\nJR総武線「千駄ヶ谷駅」出口より徒歩7分\n首都4号新宿線「外苑出入口」下り出口より車で7分\n首都4号新宿線「外苑出入口」上り出口より車で7分",
      "map": "maps/ngs-shorinji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 63.7,
        "keep": [
          [
            86.5,
            25.0
          ],
          [
            62.4,
            9.1
          ],
          [
            62.4,
            9.0
          ]
        ]
      },
      "pos": [
        35.6772818,
        139.7115771
      ]
    },
    {
      "id": "ngs-cyoanji",
      "office": "tachikawa",
      "name": "長安寺",
      "rooms": [],
      "address": "東京都新宿区信濃町2-8",
      "tel": "",
      "access": "東京メトロ丸の内線「四谷三丁目駅」より徒歩5分\nJR総武線「信濃町駅」より徒歩8分\n「代々木PA」上り出口より皇居方面に車で5分",
      "map": "maps/ngs-cyoanji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 42.1,
        "y": 43.5,
        "keep": [
          [
            57.1,
            6.8
          ],
          [
            57.3,
            6.8
          ],
          [
            56.4,
            89.0
          ]
        ]
      }
    },
    {
      "id": "ngs-daihizan-kannonji",
      "office": "tachikawa",
      "name": "観音寺",
      "rooms": [],
      "address": "東京都新宿区高田馬場3-37-26",
      "tel": "",
      "access": "JR山手線「高田馬場駅」より徒歩12分\n首都高速「代々木PA」上りより高田馬場方面へ車で24分",
      "map": "maps/ngs-daihizan-kannonji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 63.2,
        "keep": [
          [
            37.6,
            10.4
          ],
          [
            37.7,
            10.4
          ]
        ]
      }
    },
    {
      "id": "ngs-shinjoin",
      "office": "tachikawa",
      "name": "真成院 四谷霊廟",
      "rooms": [],
      "address": "東京都新宿区若葉2-7-8",
      "tel": "",
      "access": "JR中央線「四ツ谷駅」より徒歩7分\n丸の内線「四谷三丁目駅」より徒歩11分\n首都高速「代々木PA」上り出口より皇居方面へ車で約8分",
      "map": "maps/ngs-shinjoin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 47.0,
        "y": 38.0,
        "keep": [
          [
            93.1,
            31.5
          ],
          [
            93.2,
            31.5
          ],
          [
            97.2,
            37.8
          ]
        ]
      }
    },
    {
      "id": "ngs-wakamatsucenter",
      "office": "tachikawa",
      "name": "若松地域センター",
      "rooms": [],
      "address": "東京都新宿区若松町12-6",
      "tel": "",
      "access": "都営大江戸線「若松河田駅」より徒歩2分\n「宿75」新宿駅西口発 東京女子医大行き(抜弁天経由)「余丁町」下車1分\n「高71」高田馬場駅発 九段下行き「余丁町」下車1分\n「代々木PA」上り出口より皇居方面に道なりに進み、信濃町駅手前を左折。車で15分\n「南池袋PA」 上り出口より皇居方面に道なりに進み、飯田橋を右折。車で20分",
      "map": "maps/ngs-wakamatsucenter_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 50.5,
        "keep": [
          [
            77.5,
            48.1
          ],
          [
            77.5,
            48.0
          ],
          [
            77.5,
            48.1
          ]
        ]
      }
    },
    {
      "id": "ngs-zenkokuji",
      "office": "tachikawa",
      "name": "善国寺 毘沙門天",
      "rooms": [],
      "address": "東京都新宿区神楽坂5-36",
      "tel": "",
      "access": "中央線「飯田橋駅」より徒歩7分\n大江戸線「牛込神楽坂駅」より徒歩5分\n首都高速「南池袋PA」上り出口より車で約6分",
      "map": "maps/ngs-zenkokuji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 46.3,
        "y": 64.4,
        "keep": [
          [
            7.3,
            70.9
          ],
          [
            91.4,
            64.0
          ],
          [
            93.5,
            64.8
          ]
        ]
      }
    },
    {
      "id": "ngs-kannonji",
      "office": "tachikawa",
      "name": "観音寺",
      "rooms": [],
      "address": "東京都杉並区高円寺南2-35-1",
      "tel": "",
      "access": "東京メトロ丸ノ内線「東高円寺駅」 徒歩5分\n関東バス「杉並車庫前」下車 徒歩３分",
      "map": "maps/ngs-kannonji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 59.5,
        "y": 46.9,
        "keep": [
          [
            6.9,
            59.3
          ],
          [
            6.9,
            59.5
          ]
        ]
      }
    },
    {
      "id": "ngs-tyouryuji",
      "office": "tachikawa",
      "name": "長龍寺斎場",
      "rooms": [],
      "address": "東京都杉並区高円寺南2-31-2",
      "tel": "",
      "access": "東京メトロ丸の内線「新高円寺駅」一番出口より徒歩5分\nJR中央線・西武線「高円寺駅」南口から徒歩8分\n「永福IC」上り出口より車で13分",
      "map": "maps/ngs-tyouryuji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 38.4,
        "y": 43.7,
        "keep": [
          [
            6.9,
            69.0
          ]
        ]
      }
    },
    {
      "id": "ngs-anrakuji",
      "office": "tachikawa",
      "name": "安楽寺",
      "rooms": [],
      "address": "東京都墨田区東向島4-36-3",
      "tel": "",
      "access": "東武伊勢崎線「東向島駅」より徒歩2分",
      "map": "maps/ngs-anrakuji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 64.4,
        "keep": [
          [
            67.1,
            81.6
          ],
          [
            67.2,
            81.6
          ]
        ]
      }
    },
    {
      "id": "ngs-ekoin",
      "office": "tachikawa",
      "name": "回向院 念仏堂",
      "rooms": [],
      "address": "東京都墨田区両国2-8-10",
      "tel": "",
      "access": "JR総武線「両国駅」西口より徒歩3分\n大江戸線「両国駅」より徒歩10分",
      "map": "maps/ngs-ekoin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 60.5,
        "y": 35.6,
        "keep": [
          [
            72.2,
            7.2
          ],
          [
            72.2,
            7.1
          ]
        ]
      }
    },
    {
      "id": "ngs-fukugonji",
      "office": "tachikawa",
      "name": "福厳寺",
      "rooms": [],
      "address": "東京都墨田区東駒形3-21-3",
      "tel": "",
      "access": "都営浅草線「本所吾妻橋駅」より徒歩3分",
      "map": "maps/ngs-fukugonji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 51.0,
        "keep": [
          [
            71.9,
            39.2
          ],
          [
            72.0,
            39.2
          ]
        ]
      }
    },
    {
      "id": "ngs-hoseiji",
      "office": "tachikawa",
      "name": "法性寺",
      "rooms": [],
      "address": "東京都墨田区業平5-7-7",
      "tel": "",
      "access": "都営浅草線・東京メトロ半蔵門線「押上駅」より徒歩6分\n首都高「駒形IC」より車で7分\n首都高「錦糸町IC」より車で8分",
      "map": "maps/ngs-hoseiji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 64.4,
        "y": 60.5,
        "keep": [
          [
            12.8,
            27.7
          ],
          [
            6.9,
            18.5
          ]
        ]
      }
    },
    {
      "id": "ngs-jikouin",
      "office": "tachikawa",
      "name": "慈光院",
      "rooms": [],
      "address": "東京都墨田区立花1-29-3",
      "tel": "",
      "access": "東武亀戸線「東あずま駅」より徒歩6分\n首都高「駒形出口」より4分\n首都高「錦糸町IC」より7分",
      "map": "maps/ngs-jikouin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 42.6,
        "y": 47.5,
        "keep": [
          [
            53.1,
            7.0
          ],
          [
            52.9,
            6.9
          ],
          [
            53.1,
            6.9
          ]
        ]
      }
    },
    {
      "id": "ngs-syunkeiji",
      "office": "tachikawa",
      "name": "春慶寺",
      "rooms": [],
      "address": "東京都墨田区業平2-14-9",
      "tel": "",
      "access": "都営浅草線・東京メトロ半蔵門線「押上駅」より徒歩1分\n東武スカイツリーライン「とうきょうスカイツリー駅」より徒歩5分\nＪＲ総武線「錦糸町駅」から徒歩13分\n首都高速6号 向島線「向島出口」 から約7分\n首都高速6号 向島線「駒形出口」 から約5分",
      "map": "maps/ngs-syunkeiji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 49.5,
        "y": 56.6,
        "keep": [
          [
            62.8,
            40.5
          ],
          [
            62.9,
            40.5
          ],
          [
            56.5,
            31.4
          ]
        ]
      },
      "pos": [
        35.7087639,
        139.8121324
      ]
    },
    {
      "id": "ngs-toseiji",
      "office": "tachikawa",
      "name": "東清寺斎場",
      "rooms": [],
      "address": "東京都墨田区墨田3-10-2",
      "tel": "",
      "access": "東武スカイツリーライン「鐘ケ淵駅」より徒歩6分",
      "map": "maps/ngs-toseiji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 58.1,
        "y": 47.3,
        "keep": [
          [
            52.8,
            9.6
          ],
          [
            46.5,
            90.4
          ],
          [
            46.4,
            90.4
          ]
        ]
      },
      "pos": [
        35.7293523,
        139.8215399
      ]
    },
    {
      "id": "ngs-kozasa-hall",
      "office": "tachikawa",
      "name": "こざさホール",
      "rooms": [],
      "address": "東京都豊島区雑司が谷1-53-11",
      "tel": "",
      "access": "東京メトロ有楽町線 「護国寺駅」より徒歩7分\n都電荒川線「東池袋4丁目駅」より徒歩6分",
      "map": "maps/ngs-kozasa-hall_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 52.6,
        "y": 51.4,
        "keep": [
          [
            93.1,
            80.8
          ],
          [
            93.1,
            80.9
          ],
          [
            15.3,
            10.8
          ]
        ]
      },
      "pos": [
        35.721682,
        139.723663
      ]
    },
    {
      "id": "ngs-shohoin",
      "office": "tachikawa",
      "name": "正法院",
      "rooms": [],
      "address": "東京都豊島区西巣鴨4-8-1",
      "tel": "",
      "access": "都営三田線「西巣鴨駅」より徒歩3分",
      "map": "maps/ngs-shohoin_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 48.1,
        "y": 44.8,
        "keep": [
          [
            39.2,
            37.9
          ]
        ]
      }
    },
    {
      "id": "ngs-taisouji",
      "office": "tachikawa",
      "name": "泰宗寺",
      "rooms": [],
      "address": "東京都豊島区駒込7-1-1",
      "tel": "",
      "access": "JR山手線「巣鴨駅」より徒歩10分\n「板橋JCT」より車で11分",
      "map": "maps/ngs-taisouji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 35.7,
        "y": 35.6,
        "keep": [
          [
            26.5,
            93.1
          ],
          [
            35.9,
            97.4
          ],
          [
            36.0,
            97.4
          ]
        ]
      }
    },
    {
      "id": "ngs-toshima-seiganji",
      "office": "tachikawa",
      "name": "誓願寺",
      "rooms": [],
      "address": "東京都豊島区南長崎1-3-8",
      "tel": "",
      "access": "西武池袋線「椎名町駅」より徒歩8分\n大江戸線「落合南長崎駅」より徒歩10分",
      "map": "maps/ngs-toshima-seiganji_osm.png",
      "notes": [],
      "parking": "none",
      "focus": {
        "x": 63.9,
        "y": 60.1,
        "keep": [
          [
            93.1,
            19.8
          ],
          [
            93.1,
            19.6
          ],
          [
            6.9,
            60.1
          ]
        ]
      }
    }
  ]
};
