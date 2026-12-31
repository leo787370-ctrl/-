/* 名古屋美食投票 — 程式
 *
 * API_URL：貼上 Google Apps Script 部署後的網址（結尾是 /exec）。
 * 留空 "" 的話是單機模式，票只存在這台裝置的瀏覽器裡。
 */
const API_URL = "";

/* 餐廳資料：c = 餐別（b 早餐、l 午餐、d 晚餐、n 宵夜），r = Google 評分，n = 評論數，a = 區域 */
const DATA = [
{"id":"b-popeye","c":"b","zh":"大力水手咖啡","ja":"Popeye（ポパイ）","r":4.5,"n":861,"dish":"豐盛早午餐套餐，開門前就有人排隊","price":"¥1,000–2,000","a":"sakae","spot":"伏見（榮2丁目）","url":"https://www.google.com/maps/search/?api=1&query=Popeye&query_place_id=ChIJ75UdoKt3A2AR2s1j5yzSBHc"},
{"id":"b-devan","c":"b","zh":"DEVAN 咖啡","ja":"DEVAN COFFEE","r":4.7,"n":220,"dish":"現烘巴西豆手沖咖啡、吐司早餐盤","price":"¥800–1,500","a":"meieki","spot":"名古屋站（名駅4丁目）","url":"https://www.google.com/maps/search/?api=1&query=DEVAN%20COFFEE&query_place_id=ChIJ1Vkd_3Z3A2ARE-Tbn3MWVR0"},
{"id":"b-still","c":"b","zh":"STILL THINKING 咖啡","ja":"STILL THINKING COFFEE","r":4.5,"n":336,"dish":"小倉紅豆吐司配香草冰淇淋、蜂蜜冰咖啡","price":"¥800–1,500","a":"sakae","spot":"伏見（錦2丁目）","url":"https://www.google.com/maps/search/?api=1&query=STILL%20THINKING%20COFFEE&query_place_id=ChIJe33z4op3A2ARlSYy6vbNDYk"},
{"id":"b-shrub","c":"b","zh":"SHRUB 咖啡","ja":"SHRUB COFFEE NAGOYA","r":4.6,"n":131,"dish":"手沖精品咖啡、義式濃縮（咖啡站，沒有正餐）","price":"¥500–900","a":"meieki","spot":"名古屋站南（納屋橋）","url":"https://www.google.com/maps/search/?api=1&query=SHRUB%20COFFEE%20NAGOYA&query_place_id=ChIJEeSc9h53A2AR34-DrArhd-c"},
{"id":"b-piro","c":"b","zh":"Piro 麵包店","ja":"ぴろ","r":4.7,"n":123,"dish":"咖哩麵包，外酥內Q","price":"¥300–800","a":"sakae","spot":"伏見（榮1丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E3%81%B4%E3%82%8D&query_place_id=ChIJM2ydWQB3A2ARm7eCh1tXtz8"},
{"id":"b-tashi","c":"b","zh":"米店手作飯糰 多司","ja":"米屋の手作りおにぎり 多司 広小路伏見店","r":4.5,"n":103,"dish":"現捏大飯糰，炸蝦天婦羅口味最紅","price":"¥300–800","a":"sakae","spot":"伏見（榮1丁目）","url":"https://www.google.com/maps/search/?api=1&query=Komeyanotezukurionigiritashi%20Hirokoji%20Fushimiten&query_place_id=ChIJ2yQiNCh3A2ARNq3Y9kTCPSs"},
{"id":"b-hayashiya","c":"b","zh":"Hayashiya 喫茶","ja":"はやしや（Hayashiya）","r":4.5,"n":96,"dish":"名古屋式早餐：點飲料就送吐司，7 點開","price":"¥500–900","a":"osu","spot":"大須（大須2丁目）","url":"https://www.google.com/maps/search/?api=1&query=Hayashiya&query_place_id=ChIJeYZ9yTN3A2ARIUnP9ZrWDUM"},
{"id":"b-hirugao","c":"b","zh":"晝顏食堂","ja":"ひるがお食堂","r":4.6,"n":76,"dish":"日式定食早餐，7 點開（只收現金）","price":"¥800–1,300","a":"osu","spot":"大須觀音","url":"https://www.google.com/maps/search/?api=1&query=%E3%81%B2%E3%82%8B%E3%81%8C%E3%81%8A%E9%A3%9F%E5%A0%82&query_place_id=ChIJB4bIHBp3A2ARyaIiJ1kDw0g"},
{"id":"b-kissablack","c":"b","zh":"KISSA BLACK 咖啡","ja":"KISSA BLACK COFFEE","r":4.5,"n":65,"dish":"法式吐司配冰淇淋，堀川河畔","price":"¥900–1,600","a":"sakae","spot":"伏見（榮1丁目）","url":"https://www.google.com/maps/search/?api=1&query=KISSA%20BLACK%20COFFEE&query_place_id=ChIJm714Atp3A2AR_FkJVn99Qvk"},
{"id":"b-benzene","c":"b","zh":"Benzene 咖啡","ja":"Benzene Coffee","r":5.0,"n":20,"dish":"燕麥奶拿鐵、蜜桃抹茶","price":"¥600–1,000","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Benzene%20Coffee&query_place_id=ChIJe-bAP8dxA2AR8esh35OoWAY"},
{"id":"b-shigure","c":"b","zh":"朝之時雨","ja":"朝ノしぐれ","r":4.6,"n":548,"dish":"炭火烤魚的和式早餐御膳，常要排隊","price":"¥2,500–3,000","a":"sakae","spot":"久屋大通（榮北側）","url":"https://www.google.com/maps/search/?api=1&query=Asanoshigure&query_place_id=ChIJASTuUgBxA2ARQY-J_VYr0gE"},
{"id":"b-cavanon","c":"b","zh":"CAVANON","ja":"CAVANON（カバノン）","r":4.9,"n":259,"dish":"墨爾本風咖啡與早午餐，7:30 開","price":"¥800–1,500","a":"sakae","spot":"伏見（榮2丁目）","url":"https://www.google.com/maps/search/?api=1&query=CAVANON&query_place_id=ChIJj5QcB3B3A2ARh0jhmomTI5w"},
{"id":"b-hotjam","c":"b","zh":"Hot Jam 咖啡屋","ja":"coffee house Hot Jam","r":4.5,"n":37,"dish":"昭和喫茶早餐套餐、焗飯（只收現金）","price":"¥600–1,200","a":"meieki","spot":"名古屋站西口（則武）","url":"https://www.google.com/maps/search/?api=1&query=coffee%20house%20Hot%20Jam&query_place_id=ChIJw_XrQu52A2ARQeJbz-hUyow"},
{"id":"b-sumire","c":"b","zh":"Sumire 喫茶","ja":"すみれ（Sumire）","r":4.6,"n":25,"dish":"火腿吐司早餐，7 點開的老喫茶","price":"¥500–800","a":"meieki","spot":"名古屋站西口（則武）","url":"https://www.google.com/maps/search/?api=1&query=Sumire&query_place_id=ChIJ7y4dZO52A2ARItJk9Y3Xpd8"},
{"id":"b-pocket","c":"b","zh":"早晨口袋","ja":"モーニングポケット","r":4.7,"n":12,"dish":"炸蝦口袋三明治","price":"¥600–1,200","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E3%83%A2%E3%83%BC%E3%83%8B%E3%83%B3%E3%82%B0%E3%83%9D%E3%82%B1%E3%83%83%E3%83%88&query_place_id=ChIJteu2HPdxA2ARI8lDU91UEh8"},
{"id":"b-nonnon","c":"b","zh":"Nonnon 喫茶","ja":"Nonnon（ノンノン）","r":4.5,"n":41,"dish":"早餐 A 套餐：奶油吐司＋水煮蛋＋咖啡","price":"¥500–900","a":"osu","spot":"大須（大須3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Nonnon&query_place_id=ChIJDYueSKV3A2ARUOQypqBqp_s"},
{"id":"l-hirudake","c":"l","zh":"只做午餐的鰻魚屋","ja":"昼だけうなぎ屋","r":4.5,"n":4807,"dish":"鰻魚飯、鰻魚蛋捲；只開午餐、只收現金","price":"¥2,000–3,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Unagi%20restaurant%20Hirudake%20Unagiya&query_place_id=ChIJhYLbdOBxA2ARm2oaa4YAOxA"},
{"id":"l-hanaoka","c":"l","zh":"鰻魚三吃 花岡","ja":"ひつまぶし花岡","r":4.6,"n":2393,"dish":"皮脆的鰻魚三吃，要先抽號碼牌","price":"¥4,500–6,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Hitsumabushi%20Hanaoka&query_place_id=ChIJg0JQc9NwA2ARC5DfxY31uWw"},
{"id":"l-ichiha","c":"l","zh":"鰻魚三吃 一葉","ja":"ひつまぶし 一葉","r":4.6,"n":973,"dish":"炭烤鰻魚三吃，有包廂、可訂位","price":"¥4,000–7,000","a":"sakae","spot":"榮（錦3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Ichiha&query_place_id=ChIJB7hOCw9xA2AR6brEx1Vf6J4"},
{"id":"l-dungeon","c":"l","zh":"大須地下城食堂","ja":"大須ダンジョン食堂","r":4.6,"n":810,"dish":"RPG 主題食堂：半熟烤牛肉丼、龍火雞腿","price":"¥1,200–2,500","a":"osu","spot":"大須（大須3丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%A0%88%E3%83%80%E3%83%B3%E3%82%B8%E3%83%A7%E3%83%B3%E9%A3%9F%E5%A0%82&query_place_id=ChIJL2109913A2AROI2ajix2foA"},
{"id":"l-unaki","c":"l","zh":"炭火燒鰻 鰻輝 本店","ja":"炭火焼 鰻のうな輝 名古屋本店","r":4.8,"n":585,"dish":"鰻魚三吃配蛋黃醬油（週日公休）","price":"¥4,000–6,000","a":"sakae","spot":"伏見（錦2丁目）","url":"https://www.google.com/maps/search/?api=1&query=Unaki%20Nagoya%20Main%20Store&query_place_id=ChIJoZoHeb93A2ARin8cBXsX1os"},
{"id":"l-porta","c":"l","zh":"Porta Bianca","ja":"Porta Bianca（ポルタビアンカ）","r":4.7,"n":151,"dish":"義式午間套餐，藏在吐司店深處","price":"¥1,500–3,000","a":"sakae","spot":"伏見（榮2丁目）","url":"https://www.google.com/maps/search/?api=1&query=Porta%20Bianca&query_place_id=ChIJudzKFPR3A2ARYgtJtMUTPNQ"},
{"id":"l-buveur","c":"l","zh":"Bistro Buveur","ja":"Bistro Buveur（ビストロ ビュベール）","r":4.5,"n":107,"dish":"和法融合的小酒館午餐","price":"¥1,200–2,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Bistro%20Buveur&query_place_id=ChIJCUq1bgBxA2ARWXk2Tzf3CD4"},
{"id":"l-wadafuku","c":"l","zh":"炸豬排 和田福","ja":"HAERA栄 とんかつ わだ福","r":4.6,"n":484,"dish":"厚切炸豬排定食，菲力最嫩","price":"¥1,800–3,000","a":"sakae","spot":"榮（錦3丁目）","url":"https://www.google.com/maps/search/?api=1&query=HAERA%E6%A0%84%20%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4%20%E3%82%8F%E3%81%A0%E7%A6%8F&query_place_id=ChIJU-qeRgBxA2ARZUF4WuUc1H8"},
{"id":"l-bellbee","c":"l","zh":"BELLBEE","ja":"BELLBEE","r":4.5,"n":109,"dish":"牛排三明治，店在大樓深處","price":"¥1,500–2,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=BELLBEE&query_place_id=ChIJF8Uz_X9xA2ARMlmnNtUQJLE"},
{"id":"l-aki","c":"l","zh":"AKI 麵包工坊","ja":"L'atelier de AKI","r":4.5,"n":51,"dish":"法式麵包、鹹點、布朗尼（外帶輕食）","price":"¥400–1,000","a":"osu","spot":"大須觀音南側","url":"https://www.google.com/maps/search/?api=1&query=L%27atelier%20de%20AKI&query_place_id=ChIJkUBNmYF3A2AR79OVxzUzhO4"},
{"id":"l-gaburi","c":"l","zh":"Gaburi Chicken 大須店","ja":"がブリチキン。大須3丁目店","r":4.6,"n":4077,"dish":"帶骨烤雞、唐揚炸雞","price":"¥1,000–2,500","a":"osu","spot":"大須（大須3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Gaburi%20Chicken%20Osu%203-Chome&query_place_id=ChIJuR57bctwA2ARa8DWRGsa1n0"},
{"id":"l-sayulita","c":"l","zh":"Sayulita 墨西哥餐","ja":"Sayulita（サユリタ）","r":4.6,"n":438,"dish":"份量大的墨西哥塔可","price":"¥900–1,800","a":"osu","spot":"大須（門前町）","url":"https://www.google.com/maps/search/?api=1&query=Sayulita&query_place_id=ChIJYcJQEgB3A2ARGHe_lr8CKAw"},
{"id":"l-pocha","c":"l","zh":"弘大布帳馬車 大須店","ja":"ホンデポチャ 名古屋大須店","r":4.6,"n":381,"dish":"厚切韓式五花肉、韓式午餐","price":"¥1,000–2,500","a":"osu","spot":"大須（大須3丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E3%83%9B%E3%83%B3%E3%83%87%E3%83%9D%E3%83%81%E3%83%A3%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%A4%A7%E9%A0%88%E5%BA%97&query_place_id=ChIJN8QQ0-FxA2ARrOBgn1pxJH4"},
{"id":"l-karishma","c":"l","zh":"Karishma 印度尼泊爾餐廳","ja":"Karishma（カリシュマ）","r":4.7,"n":348,"dish":"印度咖哩配烤餅，辣度可選","price":"¥900–1,500","a":"sakae","spot":"伏見（錦1丁目）","url":"https://www.google.com/maps/search/?api=1&query=Karishma&query_place_id=ChIJkT9oSDx3A2ART4eh4_tXzqc"},
{"id":"l-mori","c":"l","zh":"森之咖哩","ja":"森のカレー","r":4.7,"n":222,"dish":"有機蔬菜咖哩；只有 7 席，建議預約","price":"¥1,300–2,000","a":"sakae","spot":"榮（榮4丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E6%A3%AE%E3%81%AE%E3%82%AB%E3%83%AC%E3%83%BC&query_place_id=ChIJo98tdrVxA2ARYZ8My2QQ0So"},
{"id":"l-kh","c":"l","zh":"KH 甜點咖啡","ja":"pâtisserie KH café / root coffee","r":4.6,"n":116,"dish":"蛋糕、馬卡龍配咖啡（午茶輕食）","price":"¥800–1,500","a":"osu","spot":"大須（大須3丁目）","url":"https://www.google.com/maps/search/?api=1&query=p%C3%A2tisserie%20KH%20caf%C3%A9%20/%20root%20coffee&query_place_id=ChIJi3s8TAxxA2ARXzijCUujdXc"},
{"id":"d-gonbei","c":"d","zh":"權兵衛 名駅店","ja":"権兵衛 名駅店","r":4.8,"n":4278,"dish":"全包廂吃到飽喝到飽：肉壽司、串燒、海鮮","price":"¥3,000–4,500","a":"meieki","spot":"名古屋站（名駅4丁目）","url":"https://www.google.com/maps/search/?api=1&query=Gonbei&query_place_id=ChIJd90UPYB3A2AR-LjU9DzINC8"},
{"id":"d-tokiwaya","c":"d","zh":"常盤屋 名古屋站西口店","ja":"ときわ屋 名古屋駅西口店","r":4.8,"n":3644,"dish":"肉料理大眾酒場，包廂吃到飽喝到飽","price":"¥3,000–4,000","a":"meieki","spot":"名古屋站西口（椿町）","url":"https://www.google.com/maps/search/?api=1&query=Tokiwaya%20Nagoya%20Nishiguchi&query_place_id=ChIJP9Y9w413A2ARN9l_51PTq8I"},
{"id":"d-gotoni","c":"d","zh":"鮨食人 五與二 榮店","ja":"鮨食人 五と二 栄店","r":4.9,"n":3604,"dish":"紅醋飯握壽司、活車蝦","price":"¥3,500–5,000","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Gotoni%20Sakae&query_place_id=ChIJrclJzvJxA2ARfWC_fJlqQfM"},
{"id":"d-hachibe","c":"d","zh":"魚之八兵衛 名駅4丁目店","ja":"サカナのハチベエ 名駅4丁目店","r":4.8,"n":2528,"dish":"整尾烤大腹鯖魚、關東煮、生魚片","price":"¥3,000–4,500","a":"meieki","spot":"名古屋站（名駅4丁目）","url":"https://www.google.com/maps/search/?api=1&query=Sakananohachibe%20Meieki%204-Chome&query_place_id=ChIJle66RMl3A2ARuH81WTrPhtI"},
{"id":"d-jack","c":"d","zh":"燒肉 Jack 名古屋站前店","ja":"焼肉ジャック 名古屋駅前店","r":4.6,"n":2062,"dish":"燒肉吃到飽，自己烤","price":"¥3,000–5,000","a":"meieki","spot":"名古屋站西口（椿町）","url":"https://www.google.com/maps/search/?api=1&query=Jack&query_place_id=ChIJyQcxLAB3A2ARZRIeOvL_L_Y"},
{"id":"d-kokokara","c":"d","zh":"燒肉 Kokokara 名駅店","ja":"焼肉ここから 名古屋名駅店","r":4.7,"n":623,"dish":"和牛燒肉，特選部位入口即化","price":"¥4,000–6,000","a":"meieki","spot":"名古屋站（名駅3丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E7%84%BC%E8%82%89%E3%81%93%E3%81%93%E3%81%8B%E3%82%89%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%90%8D%E9%A7%85%E5%BA%97&query_place_id=ChIJ2wyCyC13A2ARyes73o1kgFA"},
{"id":"d-nimono","c":"d","zh":"Nimono 居酒屋","ja":"Nimono","r":4.6,"n":808,"dish":"吧台為主的居酒屋，店小建議預約","price":"¥3,000–4,000","a":"meieki","spot":"名古屋站南（名駅南）","url":"https://www.google.com/maps/search/?api=1&query=Nimono&query_place_id=ChIJKRgHW_13A2AR8T6UmzU1O0g"},
{"id":"d-brother","c":"d","zh":"炭火燒鳥 Brother","ja":"炭火焼鳥 Brother","r":4.8,"n":685,"dish":"炭火燒鳥，年輕人多、很難訂","price":"¥3,000–4,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Brother&query_place_id=ChIJ1cr9rbJxA2ARLrx4-29u2C8"},
{"id":"d-linda","c":"d","zh":"Linda 自然酒餐酒館","ja":"Linda（リンダ）","r":4.6,"n":572,"dish":"義式小盤料理配自然酒","price":"¥4,000–6,000","a":"sakae","spot":"榮（榮5丁目）","url":"https://www.google.com/maps/search/?api=1&query=Linda&query_place_id=ChIJg8f4KPBxA2ARadmSbzV5dgA"},
{"id":"d-uoki","c":"d","zh":"大眾壽司酒場 魚喜","ja":"大衆すし酒場 魚喜","r":4.7,"n":360,"dish":"握壽司、鮭魚與鮪魚，有英文菜單（週日公休）","price":"¥3,000–5,000","a":"sakae","spot":"榮（錦3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Uoki&query_place_id=ChIJb6XdFsFxA2AR9swS_LF25L4"},
{"id":"d-heidon","c":"d","zh":"併吞 名古屋站店","ja":"併呑 名古屋駅店","r":4.7,"n":356,"dish":"創作居酒屋料理","price":"¥3,000–4,500","a":"meieki","spot":"名古屋站南（名駅南）","url":"https://www.google.com/maps/search/?api=1&query=%E4%BD%B5%E5%91%91%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E9%A7%85%E5%BA%97&query_place_id=ChIJqdMOiTN3A2ARXiQkQII5l-4"},
{"id":"d-naru","c":"d","zh":"鮨 成琉","ja":"鮨 成琉","r":4.9,"n":242,"dish":"無菜單握壽司套餐（高價位，想奢侈一餐再選）","price":"¥10,000 以上","a":"sakae","spot":"榮（錦3丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E9%AE%A8%20%E6%88%90%E7%90%89&query_place_id=ChIJjTQpfAB3A2ARI_yR6bX2oII"},
{"id":"d-torizo","c":"d","zh":"燒鳥屋 鳥藏","ja":"焼とり屋 鳥蔵","r":4.6,"n":238,"dish":"手羽先、燒鳥，母子經營的小店（週日公休）","price":"¥2,500–3,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Torizo&query_place_id=ChIJm82Ryix3A2ARivKbtOd0qUk"},
{"id":"d-torinya","c":"d","zh":"烤雞酒場 鶏ん家 榮住吉店","ja":"とりやき酒場 鶏ん家 栄住吉店","r":4.9,"n":232,"dish":"博多式烤雞、雞肉丸沾蛋黃醬","price":"¥3,000–4,000","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Toriyaki%20Sakabe%20Torin-ya&query_place_id=ChIJw0tVRqRxA2ARHf1xr_kORUg"},
{"id":"d-korikyu","c":"d","zh":"文字燒 KORIKYU","ja":"もんじゃ焼きKORIKYU サカエヒロバス店","r":4.8,"n":202,"dish":"明太子文字燒、大阪燒、炒麵","price":"¥2,500–3,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E3%82%82%E3%82%93%E3%81%98%E3%82%83%E7%84%BC%E3%81%8DKORIKYU%20%E3%82%B5%E3%82%AB%E3%82%A8%E3%83%92%E3%83%AD%E3%83%90%E3%82%B9%E5%BA%97&query_place_id=ChIJQ51faQBxA2ARWIJg4qJXWgE"},
{"id":"d-kamura","c":"d","zh":"New Kamura 榮公主通店","ja":"ニューカムラ 栄プリンセス通り店","r":4.7,"n":972,"dish":"煎餃、豬舌等平價下酒菜，學生很多","price":"¥2,000–3,000","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=New%20Kamura%20Sakae%20Princessdori&query_place_id=ChIJr_agwMBxA2AROVTzjwxHdRw"},
{"id":"n-okoge","c":"n","zh":"月島文字燒 Okoge 榮店","ja":"月島もんじゃ おこげ 栄店","r":4.9,"n":6686,"dish":"文字燒、鐵板炒麵，店員幫忙煎；到凌晨 4 點","price":"¥2,500–3,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Tsukishima%20Monja%20Okoge&query_place_id=ChIJjwi3GwBxA2ARNvgsyRf5Y58"},
{"id":"n-yotteba","c":"n","zh":"居酒屋革命 醉手羽 名駅3丁目店","ja":"居酒屋革命 酔っ手羽 名駅3丁目店","r":4.7,"n":6578,"dish":"多種口味的手羽先；到凌晨 5:30","price":"¥1,500–3,000","a":"meieki","spot":"名古屋站（名駅3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Izakaya%20Revolution%20Yotteba%20Meieki%203%20Chome&query_place_id=ChIJO4DZMdd3A2AR6Cin9fiFPyA"},
{"id":"n-kacchan","c":"n","zh":"餃子的 Kacchan","ja":"餃子のかっちゃん","r":4.7,"n":6308,"dish":"煎餃配喝到飽，可吸菸；到凌晨 3 點","price":"¥1,500–3,000","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Gyoza-no-Kacchan&query_place_id=ChIJxRRGl9NxA2ARb9PU0vS7_t4"},
{"id":"n-kazan","c":"n","zh":"拉麵 華山","ja":"らぁ麺 華山","r":4.5,"n":1346,"dish":"淡麗醬油拉麵、和牛拉麵、純素拉麵；到凌晨 1:30","price":"¥1,000–1,800","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Kazan&query_place_id=ChIJ-apVBQJxA2ARgo1O8HzmXec"},
{"id":"n-strike","c":"n","zh":"一口餃子 Strike 榮總本店","ja":"ひとくち餃子ストライク 栄総本店","r":4.7,"n":891,"dish":"一口煎餃、黑胡椒蜂蜜雞翅；週末到凌晨 4 點","price":"¥1,500–3,000","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=%E3%81%B2%E3%81%A8%E3%81%8F%E3%81%A1%E9%A4%83%E5%AD%90%E3%82%B9%E3%83%88%E3%83%A9%E3%82%A4%E3%82%AF%20%E6%A0%84%E7%B7%8F%E6%9C%AC%E5%BA%97&query_place_id=ChIJW-R2VSpxA2ARJmQQfHHTTRw"},
{"id":"n-ichihachi","c":"n","zh":"拉麵居酒屋 一八","ja":"らーめん居酒屋 一八","r":4.6,"n":412,"dish":"夜鳴拉麵、煎餃；到凌晨 5 點，深夜有加成","price":"¥1,500–3,000","a":"sakae","spot":"榮（錦3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Ramen%20Ichi%20Hachi&query_place_id=ChIJ1zxTdABxA2ARRTVOQ6Mbr-o"},
{"id":"n-nanyo","c":"n","zh":"南陽俱樂部 錦三丁目店","ja":"南陽倶楽部 錦三丁目店","r":4.5,"n":398,"dish":"炒飯、擔擔麵、台灣拉麵；到凌晨 2 點","price":"¥2,000–3,500","a":"sakae","spot":"榮（錦3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Nan%27yo%20Club%20Nishiki%203-Chome&query_place_id=ChIJYd4XjINxA2ARXgHjX_WIOqY"},
{"id":"n-caravan","c":"n","zh":"Caravan 披薩酒吧","ja":"Caravan","r":4.8,"n":548,"dish":"薄皮披薩、精釀琴酒與啤酒；到凌晨 2 點","price":"¥2,500–4,000","a":"sakae","spot":"伏見（榮1丁目）","url":"https://www.google.com/maps/search/?api=1&query=Caravan&query_place_id=ChIJCQeDeSR3A2ARriQD5RjlEzU"},
{"id":"n-pbk","c":"n","zh":"Perfect Beer Kitchen 榮","ja":"PERFECT BEER KITCHEN 名古屋栄","r":4.8,"n":486,"dish":"泡沫綿密的生啤配炸物；到凌晨 1 點","price":"¥2,000–3,500","a":"sakae","spot":"榮（榮4丁目）","url":"https://www.google.com/maps/search/?api=1&query=PERFECT%20BEER%20KITCHEN%2Cnagoyasakae&query_place_id=ChIJJ9Z-jXdxA2ARgvCdOPeWOEI"},
{"id":"n-issei","c":"n","zh":"Isseicidai 榮","ja":"Isseicidai Sakae","r":4.6,"n":169,"dish":"一口煎餃配酒；週末到凌晨 3 點","price":"¥2,000–3,500","a":"sakae","spot":"榮（榮4丁目）","url":"https://www.google.com/maps/search/?api=1&query=Isseicidai%20Sakae&query_place_id=ChIJrX2jXE9xA2ARIG9iLa6Kh1s"},
{"id":"n-ten","c":"n","zh":"teN 夜間芭菲","ja":"teN｜parfait depth","r":4.8,"n":179,"dish":"每月更換的季節水果芭菲；到 24 點","price":"¥2,500–3,500","a":"sakae","spot":"新榮（榮東側）","url":"https://www.google.com/maps/search/?api=1&query=teN%EF%BD%9Cparfait%20depth&query_place_id=ChIJR6ebtfdxA2ARD_f-aFfCoN0"},
{"id":"n-yaya","c":"n","zh":"yaya cafe 深夜咖啡","ja":"yaya cafe","r":4.8,"n":130,"dish":"布丁、起司蛋糕、義大利麵；21 點開到清晨 6 點","price":"¥1,200–2,000","a":"sakae","spot":"榮（榮4丁目）","url":"https://www.google.com/maps/search/?api=1&query=yaya%20cafe&query_place_id=ChIJEebGSEVxA2ARXq6eBeTKox4"},
{"id":"n-durbar","c":"n","zh":"Durbar 榮","ja":"Durbar Sakae（ダルバール）","r":4.7,"n":160,"dish":"印度尼泊爾咖哩、饃饃；到凌晨 4 點","price":"¥1,000–2,000","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Durbar%20Sakae&query_place_id=ChIJFQb6MA1xA2ARN_L1whuj3tA"},
{"id":"n-malk","c":"n","zh":"Malk 榮","ja":"Malk Sakae","r":4.5,"n":77,"dish":"提拉米蘇、季節水果塔、海鮮蛋包飯；到 24 點","price":"¥1,200–2,000","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=Malk%20Sakae&query_place_id=ChIJ7yekJgB3A2AR3fvVba7wE5I"},
{"id":"n-jiro","c":"n","zh":"bar Jiro 榮・錦","ja":"bar Jiro 栄・錦","r":4.9,"n":218,"dish":"放爵士樂的小酒吧，Highball；有座位費，到凌晨 4 點","price":"¥2,000–4,000","a":"sakae","spot":"榮（錦3丁目）","url":"https://www.google.com/maps/search/?api=1&query=bar%20Jiro%20%E6%A0%84%E3%83%BB%E9%8C%A6&query_place_id=ChIJTyk-iVpxA2ARNMZg2Nao9VA"},
{"id":"n-recit","c":"n","zh":"Récit 調酒吧","ja":"Récit","r":4.9,"n":78,"dish":"隱密的調酒吧，季節調酒；到凌晨 1 點","price":"¥2,500–4,000","a":"sakae","spot":"榮（錦3丁目）","url":"https://www.google.com/maps/search/?api=1&query=R%C3%A9cit&query_place_id=ChIJn-CWBGNxA2AR12XaUwur-sk"},
{"id":"n-sunday","c":"n","zh":"Sunday Fuller","ja":"Sunday Fuller（サンデーフラー）","r":4.9,"n":107,"dish":"日本琴酒種類很多的酒吧；週末到凌晨 2 點","price":"¥1,500–3,000","a":"meieki","spot":"名古屋站南（名駅南）","url":"https://www.google.com/maps/search/?api=1&query=Sunday%20Fuller&query_place_id=ChIJA6r2E-93A2ARyOzYvy8yof4"},
{"id":"n-kurolab","c":"n","zh":"BAR Kurolab","ja":"BAR クロラボ","r":4.7,"n":51,"dish":"芭菲配威士忌、鮮果調酒、義大利麵；到凌晨 3 點","price":"¥2,000–3,500","a":"sakae","spot":"榮（榮3丁目）","url":"https://www.google.com/maps/search/?api=1&query=BAR%20%E3%82%AF%E3%83%AD%E3%83%A9%E3%83%9C&query_place_id=ChIJDa0tfyZxA2ARkRyeI6zJvaE"}
];

(() => {
"use strict";
const CATS = [{k:"b",zh:"早餐"},{k:"l",zh:"午餐"},{k:"d",zh:"晚餐"},{k:"n",zh:"宵夜"}];
const AREAS = [{k:"all",zh:"全部區域"},{k:"meieki",zh:"名古屋站"},{k:"sakae",zh:"榮・伏見"},{k:"osu",zh:"大須"}];
const MAX = 3, NICK_KEY = "nagoya-food-vote:nick";
const BY_ID = new Map(DATA.map(r => [r.id, r]));
const $ = id => document.getElementById(id);

// ---------- 狀態 ----------
let S = {view:"vote", cat:"b", area:"all"};
let nick = "";                 // 目前暱稱
let ballots = new Map();       // key -> {name, picks}（伺服器上大家的票）
let mine = emptyPicks();       // 我的票（本機，立即反應）
let db = null, link = "connecting"; // connecting | ready | slow | offline | readonly | dead
let synced = false, writing = false, dirty = false, pendingNickKey = "";

function emptyPicks(){ return {b:[],l:[],d:[],n:[]}; }
function clonePicks(p){ const o = emptyPicks(); for (const c of CATS) o[c.k] = [...(p?.[c.k] || [])]; return o; }
function keyOf(name){ return "u-" + Array.from(name.trim().toLowerCase()).map(ch => ch.codePointAt(0).toString(36)).join("-"); }
function cleanName(v){ return String(v ?? "").replace(/\s+/g," ").trim().slice(0,12); }
function cleanPicks(raw){
  const o = emptyPicks();
  if (!raw || typeof raw !== "object") return o;
  for (const c of CATS){
    const arr = Array.isArray(raw[c.k]) ? raw[c.k] : [];
    for (const id of arr){
      const r = BY_ID.get(id);
      if (r && r.c === c.k && !o[c.k].includes(id) && o[c.k].length < MAX) o[c.k].push(id);
    }
  }
  return o;
}
const canVote = () => !!nick && link === "ready" && synced;

// ---------- 小工具 ----------
function h(tag, props, ...kids){
  const el = document.createElement(tag);
  if (props) for (const [k,v] of Object.entries(props)){
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
  return el;
}
let toastTimer = 0;
function toast(msg){
  const t = $("toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
}
function store(v){ try { v ? localStorage.setItem(NICK_KEY, v) : localStorage.removeItem(NICK_KEY); } catch(e){} }
function stored(){ try { return cleanName(localStorage.getItem(NICK_KEY)); } catch(e){ return ""; } }

// ---------- 計票 ----------
function effectiveBallots(){
  const m = new Map(ballots);
  if (nick && synced) m.set(keyOf(nick), {name:nick, picks:mine});
  return m;
}
function ranking(cat){
  const voters = new Map(DATA.filter(r => r.c === cat).map(r => [r.id, []]));
  for (const [key, b] of effectiveBallots()) for (const id of b.picks[cat]) voters.get(id)?.push({name:b.name, me: !!nick && key === keyOf(nick)});
  return DATA.filter(r => r.c === cat)
    .map(r => ({r, who: voters.get(r.id)}))
    // 票數高的在前；同票比 Google 評分，再比評論數
    .sort((x,y) => y.who.length - x.who.length || y.r.r - x.r.r || y.r.n - x.r.n || x.r.zh.localeCompare(y.r.zh, "zh-Hant"));
}

// ---------- 畫面 ----------
function renderChrome(){
  $("whoName").textContent = nick || "尚未設定";
  for (const b of document.querySelectorAll(".views button")) b.setAttribute("aria-selected", String(b.dataset.view === S.view));
  const cats = $("cats"); cats.replaceChildren(...CATS.map(c => {
    const used = mine[c.k].length;
    return h("button", {type:"button", role:"tab", "aria-selected": String(S.cat === c.k), class: used >= MAX ? "full" : "",
      onclick: () => { S.cat = c.k; render(); window.scrollTo({top:0}); }},
      c.zh, h("small", {text: nick && synced ? `已投 ${used}/${MAX}` : `${DATA.filter(r => r.c === c.k).length} 家`}));
  }));
  const areas = $("areas"); areas.hidden = S.view !== "vote";
  areas.replaceChildren(...AREAS.map(a => h("button", {type:"button", "aria-pressed": String(S.area === a.k),
    onclick: () => { S.area = a.k; render(); }, text: a.zh})));
  const banner = $("banner");
  const msg = {
    connecting: "", ready: "",
    slow: "還沒讀到大家的票，連上之後會自動更新，請稍等。",
    offline: "連不到投票資料，只能瀏覽餐廳。請檢查 script.js 裡的 API_URL，或重新整理再試一次。",
    readonly: "票存不進去，請重新整理頁面再試一次。",
    dead: "和投票資料的連線中斷了，請重新整理頁面。"
  }[link];
  const shown = localMode ? "還沒接上共用投票：票只存在這台裝置。把 Apps Script 網址填進 script.js 最上面的 API_URL，大家的票才會合在一起。" : msg;
  banner.hidden = !shown; banner.textContent = shown || "";
}
function renderVote(){
  const cat = CATS.find(c => c.k === S.cat), used = mine[S.cat].length, left = MAX - used;
  const rows = DATA.filter(r => r.c === S.cat && (S.area === "all" || r.a === S.area))
    .sort((x,y) => y.r - x.r || y.n - x.n);
  const st = $("status"); st.replaceChildren();
  if (!nick) st.append("先設定暱稱才能投票。");
  else if (link === "connecting") st.append("正在讀取大家的票…");
  else if (!canVote()) st.append("現在只能瀏覽，不能投票。");
  else if (left > 0) st.append(`${cat.zh}還可以投 `, h("b", {text: `${left} 票`}), `（共 ${rows.length} 家，依 Google 評分排列）`);
  else st.append(h("b", {text: `${cat.zh}已投滿 ${MAX} 票。`}), "想換的話，先取消一家。");
  const list = $("list");
  if (!rows.length){ list.replaceChildren(h("p", {class:"sep", text:"這個區域在這一類沒有 4.5 星以上的店，換個區域看看。"})); return; }
  list.replaceChildren(...rows.map(r => {
    const on = mine[S.cat].includes(r.id), blocked = !on && left <= 0;
    return h("article", {class: "card" + (on ? " on" : "")},
      h("div", {class:"head"},
        h("div", null, h("h2", {text:r.zh}), h("p", {class:"ja", lang:"ja", text:r.ja})),
        h("div", {class:"rate", "aria-label": `Google 評分 ${r.r.toFixed(1)}，${r.n} 則評論`},
          h("b", {text:r.r.toFixed(1)}), h("small", {text:`${r.n.toLocaleString("en-US")} 則評論`}))),
      h("dl", {class:"facts"},
        h("dt", {text:"招牌"}), h("dd", {text:r.dish}),
        h("dt", {text:"價位"}), h("dd", {text:`每人約 ${r.price}`}),
        h("dt", {text:"區域"}), h("dd", {text:r.spot})),
      h("div", {class:"acts"},
        h("button", {type:"button", class:"vbtn" + (on ? " on" : ""), "aria-pressed": String(on), disabled: !canVote() || blocked,
          onclick: () => toggle(r.id),
          text: on ? "已投這家（點一下取消）" : blocked ? `${cat.zh}已投滿 ${MAX} 票` : "投這家"}),
        h("a", {class:"map", href:r.url, target:"_blank", rel:"noopener", "aria-label": `在 Google 地圖打開 ${r.zh}`, text:"地圖"})));
  }));
}
function renderResults(){
  const cat = CATS.find(c => c.k === S.cat), rk = ranking(S.cat);
  const total = rk.reduce((s,x) => s + x.who.length, 0), top = rk[0]?.who.length || 0;
  const people = [...effectiveBallots().values()].filter(b => b.picks[S.cat].length).length;
  const st = $("status"); st.replaceChildren();
  if (link === "connecting") st.append("正在讀取大家的票…");
  else if (!synced) st.append("還沒讀到投票資料。");
  else if (!total) st.append(`${cat.zh}還沒有人投票。`);
  else st.append(`${cat.zh}：`, h("b", {text:`${people} 人投了 ${total} 票`}), "。同票時 Google 評分高的排前面。");
  const kids = []; let zeroShown = false;
  rk.forEach((x, i) => {
    const n = x.who.length, r = x.r;
    if (!n && !zeroShown){ zeroShown = true; if (total) kids.push(h("p", {class:"sep", text:"還沒有人投的店"})); }
    kids.push(h("article", {class: "row" + (n ? (i < 3 ? " lead" : "") : " zero")},
      h("div", {class:"rank", "aria-label": `第 ${i+1} 名`, text: String(i+1)}),
      h("div", null, h("h2", {text:r.zh}),
        h("p", {class:"sub"}, `★ ${r.r.toFixed(1)}・${r.spot}・`, h("a", {href:r.url, target:"_blank", rel:"noopener", text:"地圖"}))),
      h("div", {class:"cnt"}, String(n), h("small", {text:" 票"})),
      n ? h("div", {class:"bar", "aria-hidden":"true"}, h("i", {style:`width:${Math.round(n / top * 100)}%`})) : null,
      n ? h("div", {class:"names", "aria-label":"投票的人"}, x.who.map(w => h("span", {class: w.me ? "me" : "", text: w.name}))) : null));
  });
  $("list").replaceChildren(...kids);
}
function render(){
  renderChrome();
  S.view === "results" ? renderResults() : renderVote();
}

// ---------- 投票與儲存 ----------
function toggle(id){
  if (!canVote()) return;
  const r = BY_ID.get(id), arr = mine[r.c], i = arr.indexOf(id);
  if (i >= 0) arr.splice(i, 1);
  else if (arr.length >= MAX){ toast(`這一類最多 ${MAX} 票，先取消一家再投。`); return; }
  else arr.push(id);
  render(); save();
}
async function save(){
  if (writing){ dirty = true; return; }
  writing = true;
  const key = keyOf(nick);
  try {
    do { dirty = false; await db.doc("votes/" + key).set({name: nick, picks: clonePicks(mine), at: Date.now()}); } while (dirty);
  } catch (e) {
    dirty = false;
    if (e && e.code === "invalid_argument") link = "readonly";
    else if (e && (e.code === "revoked" || e.code === "not_granted")) link = "dead";
    else toast("這一票沒存成功，請再點一次。");
    mine = clonePicks(ballots.get(key)?.picks);   // 回到伺服器上的狀態
  } finally { writing = false; render(); }
}
function onSnap(snap){
  const m = new Map();
  for (const d of snap.docs){
    const v = d.data(); if (!v) continue;
    const name = cleanName(v.name); if (!name) continue;
    m.set(d.id, {name, picks: cleanPicks(v.picks)});
  }
  ballots = m;
  if (!snap.metadata || snap.metadata.fromCache === false){
    const first = !synced; synced = true; clearTimeout(slowTimer);
    if (link === "connecting" || link === "slow") link = "ready";
    if (first || (!writing && !dirty)) adoptMine();
  }
  render();
}
function adoptMine(){ mine = nick ? clonePicks(ballots.get(keyOf(nick))?.picks) : emptyPicks(); }
let slowTimer = 0, localMode = false;
// 共用模式：透過 API_URL（Google Apps Script）讀寫試算表，每 10 秒抓一次大家的票
function apiDb(){
  let cb = null, epoch = 0;
  const parse = async res => {
    if (!res.ok) throw new Error("http " + res.status);
    const j = await res.json();
    if (!j || !Array.isArray(j.ballots)) throw new Error("bad response");
    return j.ballots;
  };
  const getAll = () => fetch(API_URL, {cache: "no-store"}).then(parse);
  // 用 text/plain 送出，瀏覽器才不會先發預檢請求（Apps Script 不回應預檢）
  const post = body => fetch(API_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(body)}).then(parse);
  const snapOf = rows => ({docs: rows.map(r => ({id: r.key, data: () => ({name: r.name, picks: r.picks})})), metadata: {fromCache:false}});
  async function pull(){
    const at = epoch; let rows;
    try { rows = await getAll(); } catch(e){ return; }
    if (cb && at === epoch) cb(snapOf(rows));   // 抓的途中自己有存票，就丟掉這份舊資料
  }
  return {
    collection: () => ({onSnapshot: (next, err) => {
      cb = next;
      getAll().then(rows => next(snapOf(rows)), () => err && err({code:"unavailable"}));
      setInterval(() => { if (!document.hidden) pull(); }, 10000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) pull(); });
    }}),
    doc: path => ({set: async v => {
      epoch++; let rows;
      try { rows = await post({key: path.split("/")[1], name: v.name, picks: v.picks}); }
      catch(e){ epoch++; throw {code:"unavailable"}; }
      epoch++; if (cb) cb(snapOf(rows));
    }})
  };
}
// 單機模式：API_URL 還沒填時，票只存在這台裝置的瀏覽器裡
function localDb(){
  const K = "nagoya-food-vote:ballots"; let cb = null;
  const read = () => { try { return JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch(e){ return {}; } };
  const snap = () => ({docs: Object.entries(read()).map(([id, v]) => ({id, data: () => v})), metadata: {fromCache:false}});
  return {
    collection: () => ({onSnapshot: next => { cb = next; setTimeout(() => next(snap()), 0); }}),
    doc: path => ({set: async v => { const all = read(); all[path.split("/")[1]] = v;
      try { localStorage.setItem(K, JSON.stringify(all)); } catch(e){ throw {code:"unavailable"}; } if (cb) cb(snap()); }})
  };
}
async function connect(){
  localMode = !API_URL;
  db = localMode ? localDb() : apiDb();
  slowTimer = setTimeout(() => { if (!synced){ link = "slow"; render(); } }, 10000);
  db.collection("votes").onSnapshot(onSnap, () => { clearTimeout(slowTimer); link = synced ? "dead" : "offline"; render(); });
}

// ---------- 暱稱 ----------
function openSheet(first){
  $("sheetTitle").textContent = first ? "先告訴大家你是誰" : "更改暱稱";
  $("nickGo").textContent = first ? "開始投票" : "用這個暱稱";
  $("nickCancel").hidden = first; $("nickWarn").hidden = true; pendingNickKey = "";
  $("nick").value = nick; $("sheet").hidden = false;
  setTimeout(() => $("nick").focus(), 50);
}
function closeSheet(){ $("sheet").hidden = true; }
$("nickForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = cleanName($("nick").value), warn = $("nickWarn");
  if (!name){ warn.textContent = "請輸入暱稱。"; warn.hidden = false; $("nick").focus(); return; }
  const key = keyOf(name);
  if (nick && key !== keyOf(nick) && (writing || dirty)){ warn.textContent = "上一票還在儲存，請等一秒再改暱稱。"; warn.hidden = false; return; }
  const taken = ballots.get(key);
  if (taken && key !== (nick ? keyOf(nick) : "") && key !== keyOf(stored() || "\u0000") && pendingNickKey !== key){
    pendingNickKey = key;
    warn.textContent = `「${taken.name}」已經有投票紀錄。如果那是你，再按一次就會接著投；不是的話請換一個暱稱。`;
    warn.hidden = false; $("nickGo").textContent = "是我，繼續用這個暱稱"; return;
  }
  nick = name; store(nick); adoptMine(); closeSheet(); render();
});
$("nick").addEventListener("input", () => { $("nickWarn").hidden = true; pendingNickKey = ""; });
$("nickCancel").addEventListener("click", closeSheet);
$("whoBtn").addEventListener("click", () => openSheet(!nick));

// ---------- 導覽 ----------
for (const b of document.querySelectorAll(".views button")) b.addEventListener("click", () => {
  S.view = b.dataset.view; try { location.hash = S.view === "results" ? "results" : "vote"; } catch(e){}
  render(); window.scrollTo({top:0});
});
addEventListener("hashchange", () => { const v = location.hash === "#results" ? "results" : "vote"; if (v !== S.view){ S.view = v; render(); } });

// 匯出成文字時交出目前這一類的完整資料
addEventListener("claude:export", e => {
  const cat = CATS.find(c => c.k === S.cat);
  e.detail.setRows("#list", ranking(S.cat).map((x, i) => ({
    "餐別": cat.zh, "名次": String(i + 1), "店名": x.r.zh, "日文店名": x.r.ja, "Google 評分": x.r.r.toFixed(1),
    "招牌": x.r.dish, "價位": x.r.price, "區域": x.r.spot, "地圖": x.r.url,
    "票數": String(x.who.length), "誰投的": x.who.map(w => w.name).join("、")
  })));
});

function start(saved){
  if (saved && typeof saved === "object"){
    if (CATS.some(c => c.k === saved.cat)) S.cat = saved.cat;
    if (AREAS.some(a => a.k === saved.area)) S.area = saved.area;
    if (saved.view === "results" || saved.view === "vote") S.view = saved.view;
  }
  if (location.hash === "#results") S.view = "results";
  nick = stored();
  render();
  if (!nick) openSheet(true);
  connect();
}
start({});
})();
