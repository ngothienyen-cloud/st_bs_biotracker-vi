// Vietnamese Localization Engine for BS BioTracker (Hán-Việt nhẹ)
// Preserves all internal Chinese canonical keys, save data, and AI prompts untouched.
// Translates UI display text, attributes, race/derived names, stages, statuses, and toasts.

import { VI_EXACT, VI_TEMPLATES } from './i18n_vi_data.js';
import { TOOL_MESSAGE_RE, translateToolMessage } from './i18n_vi_tools.js';
import { fitCase } from './vi_case.js';

const CJK_RE = /[一-鿿]/;

const TRAD_SIMP_PAIRS = "塚冢歲岁凱凯單单烏乌類类靈灵爾尔獸兽諾诺馬马貓猫鳥鸟亞亚會会蟲虫觸触龜龟殼壳寶宝潛潜頭头魚鱼獨独蠍蝎羅罗華华蘊蕴歐欧龍龙東东獅狮鷲鹫惡恶鳳凤澤泽鯨鲸繭茧萊莱燭烛魘魇夢梦叢丛燈灯體体鎧铠偽伪煉炼導导際际機机變变異异縛缚愛爱溫温雞鸡賽赛蠑蝾燒烧鐮镰爐炉薩萨鮫鲛獄狱奪夺絨绒蠅蝇庫库瑪玛茲兹雙双聖圣寧宁鶴鹤梟枭電电圖图烏乌嚙啮齧啮齒齿陸陆鵝鹅脈脉鵑鹃蟬蝉鏡镜維维籠笼鵬鹏淵渊駝驼飛飞陽阳偉伟種种達达獵猎產产懷怀經经週周個个設设備备記记錄录資资訊讯連连線线選选擇择預预數数據据顯显頁页標标籤签調调試试啟启閉闭開开關关儲储無无為为與与從从對对於于這这裡里時时間间長长後后發发進进過过還还點点擊击確确認认刪删檢检測测狀状態态應应該该說说語语話话讀读寫写傳传輸输範范圍围單单複复雜杂簡简細细節节統统計计總总結结報报錯错誤误敗败動动靜静滿满補补釋释決决處处況况歷历檔档欄栏項项條条則则規规門门層层級级階阶換换轉转組组織织質质額额氣气養养護护復复癒愈傷伤熱热濕湿乾干軟软輕轻緩缓強强優优極极純纯實实虛虚隱隐鎖锁滲渗湧涌願愿戀恋親亲識识覺觉觀观聽听見见問问畫画紅红藍蓝綠绿黃黄銀银銅铜鐵铁鋼钢風风雲云島岛樹树葉叶莖茎蟻蚁鱷鳄鯊鲨貝贝鷹鹰鴉鸦豬猪國国鎮镇裝装褲裤襪袜飾饰環环鏈链劍剑槍枪書书紙纸筆笔藥药膚肤髮发頸颈臨临滯滞陰阴陽阳宮宫兒儿體体敘叙視视寫写譯译彙汇匯汇稱称號号術术醫医診诊斷断療疗劑剂針针壓压勞劳餓饿飢饥髒脏亂乱脫脱損损濕湿淨净掃扫載载運运蝦虾懶懒鱟鲎聶聂難难帶带";
const TRAD_TO_SIMP = new Map();
for (let i = 0; i < TRAD_SIMP_PAIRS.length; i += 2) {
  const t = TRAD_SIMP_PAIRS[i];
  const s = TRAD_SIMP_PAIRS[i + 1];
  if (t !== s) TRAD_TO_SIMP.set(t, s);
}

export function toSimplified(text) {
  let out = '';
  for (const ch of String(text || '')) {
    out += TRAD_TO_SIMP.get(ch) || ch;
  }
  return out;
}

export const RACE_NAMES_VI = Object.freeze({
  "虾蟹族": "Hà Giải tộc (Tôm cua)",
  "蚊魔": "Văn Ma (Muỗi)",
  "独眼族": "Độc Nhãn tộc (Cyclops)",
  "阿修罗": "A Tu La (Asura)",
  "侏儒": "Chu Nho (Gnome)",
  "树懒族": "Thụ Lại tộc (Lười)",
  "臭鼬族": "Xú Dứu tộc (Chồn hôi)",
  "树妖": "Thụ Yêu (Dryad)",
  "蝗魔": "Hoàng Ma (Châu chấu)",
  "长生民": "Trường Sinh Dân",
  "鳄族": "Ngạc tộc (Cá sấu)",
  "鲎族": "Hấu tộc (Sam biển)",
  "寄木族": "Ký Mộc tộc (Tầm gửi)",
  "海蝶族": "Hải Điệp tộc (Thiên thần biển)",
  "曼德拉草": "Mandrake",
  "聂法雷姆": "Nephalem",
  "獬豸": "Giải Trãi (Xiezhi)",
  "阿米特": "Ammit",
  "幽魂": "U Hồn (Ghost)",
  "星之彩": "Tinh Chi Thải (Colour Out of Space)",
  "布妖": "Bố Yêu (Yêu vải)",
  "三目族": "Tam Mục tộc (Triclops)",
  "翼人": "Dực Nhân (Avariel)",
  "沙番族": "Sa Phiên tộc (Hyrax)",
  "河狸族": "Hà Ly tộc (Hải ly)",
  "蚊族": "Văn tộc (Muỗi)",
  "足具虫族": "Túc Cụ Trùng tộc (Isopod)",
  "蚯蚓族": "Khâu Dẫn tộc (Giun đất)",
  "冢雉族": "Trủng Trĩ tộc (Megapode)",
  "本耶普": "Bunyip",
  "单卡拉比族": "Decarabia tộc",
  "卡律布狄斯": "Charybdis",
  "凯尔派": "Kelpie",
  "独角兔": "Độc Giác Thố (Al-mi'raj)",
  "八咫乌": "Bát Chỉ Ô (Yatagarasu)",
  "太岁": "Thái Tuế",
  "黑森幼体": "Dark Young (Hắc Sâm Ấu Thể)",
  "飞天水螅": "Flying Polyp",
  "人类": "Nhân tộc",
  "精灵": "Tinh Linh",
  "卓尔": "Drow (Ám Tinh Linh)",
  "兽耳族": "Thú Nhĩ tộc",
  "鬣狗族": "Liệp Cẩu tộc (Linh cẩu)",
  "米诺陶族": "Minotaur (Ngưu Nhân)",
  "萨堤尔族": "Satyr (Dương Nhân)",
  "乌尔萨": "Ursa (Hùng Nhân)",
  "怪兽类": "Quái Thú loại",
  "袋兽族": "Đại Thú tộc (Thú có túi)",
  "赛尔克族": "Selkie (Hải Báo nhân)",
  "哥布林": "Goblin",
  "欧克": "Orc",
  "矮人": "Ải Nhân (Người lùn)",
  "半身人": "Bán Thân Nhân (Halfling)",
  "半人马": "Nhân Mã (Centaur)",
  "半人鹿": "Nhân Lộc (Deer-taur)",
  "巨人": "Cự Nhân",
  "巨魔": "Cự Ma (Troll)",
  "媚魔": "Mị Ma (Succubus)",
  "雪族": "Tuyết tộc",
  "夜叉": "Dạ Xoa (Oni)",
  "妖狐": "Yêu Hồ (Kitsune)",
  "猫又": "Miêu Hựu (Nekomata)",
  "镰鼬": "Liêm Dữu (Kamaitachi)",
  "化狸": "Hóa Ly (Tanuki)",
  "梦貘": "Mộng Mô (Baku)",
  "月兔": "Nguyệt Thố",
  "杜拉罕": "Dullahan",
  "魔族": "Ma tộc",
  "卡玛佐兹": "Camazotz (Bức Thần tộc)",
  "啮齿族": "Gặm Nhấm tộc",
  "洪兽族": "Hồng Thú tộc (Behemoth)",
  "尼米亚族": "Nemean tộc (Sư Hổ)",
  "鲸豚族": "Kình Đồn tộc",
  "山魈": "Sơn Tiêu (Hầu Yêu)",
  "棘甲族": "Cức Giáp tộc",
  "半人驼": "Nhân Đà (Camelidtaur)",
  "狛犬": "Bạc Khuyển (Komainu)",
  "豕族": "Thỉ tộc (Trư Nhân)",
  "原兽族": "Nguyên Thú tộc (Đơn khổng)",
  "鸟族": "Điểu tộc (Harpy)",
  "怪鸟类": "Quái Điểu loại",
  "夜枭": "Dạ Kiêu (Strix)",
  "鸡蛇族": "Kê Xà tộc (Cockatrice)",
  "赛壬": "Siren (Hải Yêu)",
  "怪植类": "Quái Thực loại",
  "爱那温": "Alraune (Hoa Yêu)",
  "群居虫人": "Quần Cư Trùng Nhân",
  "怪虫类": "Quái Trùng loại",
  "沙虫族": "Sa Trùng tộc",
  "蜥蜴人": "Tích Dịch Nhân (Thằn lằn)",
  "怪爬虫类": "Quái Bò Sát loại",
  "触手怪": "Xúc Tu Quái",
  "蜻蛉族": "Thanh Linh tộc (Chuồn chuồn)",
  "怪蕈类": "Quái Khuẩn loại (Nấm)",
  "玛坦戈": "Matango (Khuẩn Nương)",
  "米戈": "Mi-go",
  "海蛞蝓族": "Hải Quát Du tộc (Sên biển)",
  "龟族": "Quy tộc",
  "甲壳族": "Giáp Xác tộc",
  "宝箱怪": "Bảo Tương Quái (Mimic)",
  "阿拉克涅": "Arachne (Nhện Nhân)",
  "百足氏": "Bách Túc thị (Ngô Công)",
  "天狗": "Thiên Cẩu (Tengu)",
  "深潜者": "Thâm Tiềm Giả (Deep One)",
  "拜亚基": "Byakhee",
  "修格斯": "Shoggoth",
  "狗头人": "Cẩu Đầu Nhân (Kobold)",
  "陆行鸟": "Lục Hành Điểu (Chocobo)",
  "企鹅族": "Xí Nga tộc (Chim cánh cụt)",
  "禾灵": "Hòa Linh (Linh Cốc)",
  "脉望": "Mạch Vọng (Đố Ngư)",
  "杜鹃族": "Đỗ Quyên tộc",
  "穹鹏族": "Khung Bằng tộc (Roc)",
  "怪鱼类": "Quái Ngư loại",
  "飞棍": "Phi Côn (Skyfish)",
  "蜂鸟": "Phong Điểu (Chim ruồi)",
  "人鱼": "Nhân Ngư (Mermaid)",
  "鱼人": "Ngư Nhân (Fishfolk)",
  "鲛人": "Giao Nhân",
  "斯库拉": "Scylla",
  "独居虫人": "Độc Cư Trùng Nhân",
  "双生螳螂": "Song Sinh Đường Lang",
  "蝇魔": "Dăng Ma (Beelzebub-kin)",
  "炉蚜": "Lô Nha (Ovenaphis)",
  "绒虫族": "Nhung Trùng tộc",
  "蛇人": "Xà Nhân (Lamia)",
  "蛙族": "Oa tộc (Ếch)",
  "蝾螈族": "Vinh Nguyên tộc (Kỳ nhông)",
  "眼魔": "Nhãn Ma (Gazer)",
  "水母族": "Thủy Mẫu tộc (Sứa)",
  "海马族": "Hải Mã tộc",
  "棘皮族": "Cức Bì tộc",
  "河童": "Hà Đồng (Kappa)",
  "梅杜莎": "Medusa",
  "蝎罗氏": "Hạt La thị (Bọ cạp)",
  "华根蕴果": "Hoa Căn Uẩn Quả",
  "灯笼鱼族": "Đăng Lung Ngư tộc",
  "蜃族": "Thận tộc (Trai khổng lồ)",
  "避役族": "Tị Dịch tộc (Tắc kè hoa)",
  "渊蛟族": "Uyên Giao tộc (Leviathan)",
  "腔棘鱼": "Xoang Cức Ngư (Cá vây tay)",
  "阳螺": "Dương Loa",
  "蜾捻族": "Quả Niêm tộc",
  "西方龙": "Tây Phương Long",
  "东方龙": "Đông Phương Long",
  "羽蛇": "Vũ Xà (Quetzalcoatl)",
  "海德拉": "Hydra",
  "狮鹫": "Sư Thứu (Griffin)",
  "斯芬克斯": "Sphinx",
  "天使": "Thiên Sứ",
  "恶魔": "Ác Ma",
  "奇美拉": "Chimera",
  "麒麟": "Kỳ Lân",
  "凤凰": "Phượng Hoàng",
  "圣甲虫": "Thánh Giáp Trùng (Scarab)",
  "白泽": "Bạch Trạch",
  "帝江": "Đế Giang",
  "鵺": "Dạ (Nue)",
  "独角兽": "Độc Giác Thú (Unicorn)",
  "天马": "Thiên Mã (Pegasus)",
  "空鲸": "Không Kình (Côn Bằng)",
  "星茧族": "Tinh Kiển tộc",
  "金蝉族": "Kim Thiền tộc",
  "貔貅": "Tỳ Hưu",
  "卡邦克尔": "Carbuncle",
  "景天族": "Cảnh Thiên tộc (Sen đá)",
  "妖精": "Yêu Tinh (Fairy)",
  "巴洛美兹": "Barometz (Thực Vật Dương)",
  "摩羯": "Ma Kết (Capricornus)",
  "史莱姆": "Slime",
  "菌毒族": "Khuẩn Độc tộc",
  "石像鬼": "Thạch Tượng Quỷ (Gargoyle)",
  "烛灵": "Chúc Linh",
  "人偶": "Nhân Ngẫu (Living Doll)",
  "魔像": "Ma Tượng (Golem)",
  "烧瓶小人": "Tiểu Nhân Bình Thí Nghiệm (Homunculus)",
  "墨灵": "Mặc Linh",
  "图帕": "Tulpa",
  "梦魔": "Mộng Ma (Incubus)",
  "宝石人": "Bảo Thạch Nhân",
  "奈米丛族": "Nano Tùng tộc",
  "元素灵": "Nguyên Tố Linh",
  "宁芙": "Nymph (Tuyền Linh)",
  "灯神": "Đăng Thần (Djinn)",
  "影魔": "Ảnh Ma",
  "活体铠甲": "Hoạt Thể Khải Giáp",
  "伪人": "Ngụy Nhân (Doppelganger)",
  "灰人": "Hôi Nhân (Grey)",
  "核焰族": "Hạch Diễm tộc",
  "镜灵": "Kính Linh",
  "律灵": "Luật Linh",
  "反迷因体": "Phản Meme thể",
  "高维体": "Cao Duy thể",
  "伊斯族": "Yith tộc",
  "伊斯之伟大种族": "Chủng tộc Vĩ đại của Yith",
  "廷达洛斯猎犬": "Săn Khuyển Tindalos",
  "地狱犬": "Địa Ngục Khuyển",
  "修炼": "Tu Luyện",
  "魔导": "Ma Đạo",
  "妖怪": "Yêu Quái",
  "神祇": "Thần Kỳ",
  "不死": "Bất Tử",
  "血族": "Huyết Tộc",
  "星际": "Tinh Tế",
  "机械": "Cơ Giới",
  "器灵": "Khí Linh",
  "变异": "Biến Dị",
  "序列": "Tự Liệt",
  "兽化": "Thú Hóa",
  "咒缚": "Chú Phược"
});

const EXACT_MAP = new Map(Object.entries({"三目族": "Tam Mục tộc (Triclops)", "翼人": "Dực Nhân (Avariel)", "沙番族": "Sa Phiên tộc (Hyrax)", "河狸族": "Hà Ly tộc (Hải ly)", "蚊族": "Văn tộc (Muỗi)", "足具虫族": "Túc Cụ Trùng tộc (Isopod)", "蚯蚓族": "Khâu Dẫn tộc (Giun đất)", "冢雉族": "Trủng Trĩ tộc (Megapode)", "本耶普": "Bunyip", "单卡拉比族": "Decarabia tộc", "卡律布狄斯": "Charybdis", "凯尔派": "Kelpie", "独角兔": "Độc Giác Thố (Al-mi'raj)", "八咫乌": "Bát Chỉ Ô (Yatagarasu)", "太岁": "Thái Tuế", "黑森幼体": "Dark Young (Hắc Sâm Ấu Thể)", "飞天水螅": "Flying Polyp", "人类": "Nhân tộc", "精灵": "Tinh Linh", "卓尔": "Drow (Ám Tinh Linh)", "兽耳族": "Thú Nhĩ tộc", "鬣狗族": "Liệp Cẩu tộc (Linh cẩu)", "米诺陶族": "Minotaur (Ngưu Nhân)", "萨堤尔族": "Satyr (Dương Nhân)", "乌尔萨": "Ursa (Hùng Nhân)", "怪兽类": "Quái Thú loại", "袋兽族": "Đại Thú tộc (Thú có túi)", "赛尔克族": "Selkie (Hải Báo nhân)", "哥布林": "Goblin", "欧克": "Orc", "矮人": "Ải Nhân (Người lùn)", "半身人": "Bán Thân Nhân (Halfling)", "半人马": "Nhân Mã (Centaur)", "半人鹿": "Nhân Lộc (Deer-taur)", "巨人": "Cự Nhân", "巨魔": "Cự Ma (Troll)", "媚魔": "Mị Ma (Succubus)", "雪族": "Tuyết tộc", "夜叉": "Dạ Xoa (Oni)", "妖狐": "Yêu Hồ (Kitsune)", "猫又": "Miêu Hựu (Nekomata)", "镰鼬": "Liêm Dữu (Kamaitachi)", "化狸": "Hóa Ly (Tanuki)", "梦貘": "Mộng Mô (Baku)", "月兔": "Nguyệt Thố", "杜拉罕": "Dullahan", "魔族": "Ma tộc", "卡玛佐兹": "Camazotz (Bức Thần tộc)", "啮齿族": "Gặm Nhấm tộc", "洪兽族": "Hồng Thú tộc (Behemoth)", "尼米亚族": "Nemean tộc (Sư Hổ)", "鲸豚族": "Kình Đồn tộc", "山魈": "Sơn Tiêu (Hầu Yêu)", "棘甲族": "Cức Giáp tộc", "半人驼": "Nhân Đà (Camelidtaur)", "狛犬": "Bạc Khuyển (Komainu)", "豕族": "Thỉ tộc (Trư Nhân)", "原兽族": "Nguyên Thú tộc (Đơn khổng)", "鸟族": "Điểu tộc (Harpy)", "怪鸟类": "Quái Điểu loại", "夜枭": "Dạ Kiêu (Strix)", "鸡蛇族": "Kê Xà tộc (Cockatrice)", "赛壬": "Siren (Hải Yêu)", "怪植类": "Quái Thực loại", "爱那温": "Alraune (Hoa Yêu)", "群居虫人": "Quần Cư Trùng Nhân", "怪虫类": "Quái Trùng loại", "沙虫族": "Sa Trùng tộc", "蜥蜴人": "Tích Dịch Nhân (Thằn lằn)", "怪爬虫类": "Quái Bò Sát loại", "触手怪": "Xúc Tu Quái", "蜻蛉族": "Thanh Linh tộc (Chuồn chuồn)", "怪蕈类": "Quái Khuẩn loại (Nấm)", "玛坦戈": "Matango (Khuẩn Nương)", "米戈": "Mi-go", "海蛞蝓族": "Hải Quát Du tộc (Sên biển)", "龟族": "Quy tộc", "甲壳族": "Giáp Xác tộc", "宝箱怪": "Bảo Tương Quái (Mimic)", "阿拉克涅": "Arachne (Nhện Nhân)", "百足氏": "Bách Túc thị (Ngô Công)", "天狗": "Thiên Cẩu (Tengu)", "深潜者": "Thâm Tiềm Giả (Deep One)", "拜亚基": "Byakhee", "修格斯": "Shoggoth", "狗头人": "Cẩu Đầu Nhân (Kobold)", "陆行鸟": "Lục Hành Điểu (Chocobo)", "企鹅族": "Xí Nga tộc (Chim cánh cụt)", "禾灵": "Hòa Linh (Linh Cốc)", "脉望": "Mạch Vọng (Đố Ngư)", "杜鹃族": "Đỗ Quyên tộc", "穹鹏族": "Khung Bằng tộc (Roc)", "怪鱼类": "Quái Ngư loại", "飞棍": "Phi Côn (Skyfish)", "蜂鸟": "Phong Điểu (Chim ruồi)", "人鱼": "Nhân Ngư (Mermaid)", "鱼人": "Ngư Nhân (Fishfolk)", "鲛人": "Giao Nhân", "斯库拉": "Scylla", "独居虫人": "Độc Cư Trùng Nhân", "双生螳螂": "Song Sinh Đường Lang", "蝇魔": "Dăng Ma (Beelzebub-kin)", "炉蚜": "Lô Nha (Ovenaphis)", "绒虫族": "Nhung Trùng tộc", "蛇人": "Xà Nhân (Lamia)", "蛙族": "Oa tộc (Ếch)", "蝾螈族": "Vinh Nguyên tộc (Kỳ nhông)", "眼魔": "Nhãn Ma (Gazer)", "水母族": "Thủy Mẫu tộc (Sứa)", "海马族": "Hải Mã tộc", "棘皮族": "Cức Bì tộc", "河童": "Hà Đồng (Kappa)", "梅杜莎": "Medusa", "蝎罗氏": "Hạt La thị (Bọ cạp)", "华根蕴果": "Hoa Căn Uẩn Quả", "灯笼鱼族": "Đăng Lung Ngư tộc", "蜃族": "Thận tộc (Trai khổng lồ)", "避役族": "Tị Dịch tộc (Tắc kè hoa)", "渊蛟族": "Uyên Giao tộc (Leviathan)", "腔棘鱼": "Xoang Cức Ngư (Cá vây tay)", "阳螺": "Dương Loa", "蜾捻族": "Quả Niêm tộc", "西方龙": "Tây Phương Long", "东方龙": "Đông Phương Long", "羽蛇": "Vũ Xà (Quetzalcoatl)", "海德拉": "Hydra", "狮鹫": "Sư Thứu (Griffin)", "斯芬克斯": "Sphinx", "天使": "Thiên Sứ", "恶魔": "Ác Ma", "奇美拉": "Chimera", "麒麟": "Kỳ Lân", "凤凰": "Phượng Hoàng", "圣甲虫": "Thánh Giáp Trùng (Scarab)", "白泽": "Bạch Trạch", "帝江": "Đế Giang", "鵺": "Dạ (Nue)", "独角兽": "Độc Giác Thú (Unicorn)", "天马": "Thiên Mã (Pegasus)", "空鲸": "Không Kình (Côn Bằng)", "星茧族": "Tinh Kiển tộc", "金蝉族": "Kim Thiền tộc", "貔貅": "Tỳ Hưu", "卡邦克尔": "Carbuncle", "景天族": "Cảnh Thiên tộc (Sen đá)", "妖精": "Yêu Tinh (Fairy)", "巴洛美兹": "Barometz (Thực Vật Dương)", "摩羯": "Ma Kết (Capricornus)", "史莱姆": "Slime", "菌毒族": "Khuẩn Độc tộc", "石像鬼": "Thạch Tượng Quỷ (Gargoyle)", "烛灵": "Chúc Linh", "人偶": "Nhân Ngẫu (Living Doll)", "魔像": "Ma Tượng (Golem)", "烧瓶小人": "Tiểu Nhân Bình Thí Nghiệm (Homunculus)", "墨灵": "Mặc Linh", "图帕": "Tulpa", "梦魔": "Mộng Ma (Incubus)", "宝石人": "Bảo Thạch Nhân", "奈米丛族": "Nano Tùng tộc", "元素灵": "Nguyên Tố Linh", "宁芙": "Nymph (Tuyền Linh)", "灯神": "Đăng Thần (Djinn)", "影魔": "Ảnh Ma", "活体铠甲": "Hoạt Thể Khải Giáp", "伪人": "Ngụy Nhân (Doppelganger)", "灰人": "Hôi Nhân (Grey)", "核焰族": "Hạch Diễm tộc", "镜灵": "Kính Linh", "律灵": "Luật Linh", "反迷因体": "Phản Meme thể", "高维体": "Cao Duy thể", "伊斯族": "Yith tộc", "伊斯之伟大种族": "Chủng tộc Vĩ đại của Yith", "廷达洛斯猎犬": "Săn Khuyển Tindalos", "地狱犬": "Địa Ngục Khuyển", "修炼": "Tu Luyện", "魔导": "Ma Đạo", "妖怪": "Yêu Quái", "神祇": "Thần Kỳ", "不死": "Bất Tử", "血族": "Huyết Tộc", "星际": "Tinh Tế", "机械": "Cơ giới", "器灵": "Khí Linh", "变异": "Biến Dị", "序列": "Tự Liệt", "兽化": "Thú Hóa", "咒缚": "Chú Phược", "卵泡期": "Giai đoạn nang noãn", "排卵期": "Kỳ rụng trứng", "黄体期": "Giai đoạn hoàng thể", "月经期": "Kỳ kinh nguyệt", "乏情期": "Kỳ nghỉ tình", "胚前期": "Tiền phôi kỳ", "孕早期": "Thai kỳ đầu", "孕中期": "Thai kỳ giữa", "孕晚期": "Thai kỳ cuối", "临产期": "Lâm bồn kỳ", "逾期": "Quá hạn", "延产期": "Diên sản kỳ", "假孕期": "Giả thai kỳ", "假孕": "Giả thai", "产后恢复": "Hồi phục hậu sản", "产兆前驱": "Tiền triệu chuyển dạ", "第一产程": "Giai đoạn chuyển dạ 1", "第二产程": "Giai đoạn chuyển dạ 2", "第三产程": "Giai đoạn chuyển dạ 3", "排卵／发情": "Rụng trứng / Động dục", "逾期／延产": "Quá hạn / Diên sản", "月经": "Kinh nguyệt", "孕期": "Thai kỳ", "胎生": "Thai sinh", "卵生": "Noãn sinh", "卵胎生": "Noãn thai sinh", "胎转卵生": "Thai chuyển noãn sinh", "不定型": "Bất định hình", "掌上": "Cỡ lòng bàn tay", "矮小": "Thấp bé", "偏小": "Hơi nhỏ", "高大": "Cao lớn", "巨大": "Khổng lồ", "巨兽": "Cự thú", "人形": "Nhân hình", "半人形": "Bán nhân hình", "非人形": "Phi nhân hình", "任意": "Tùy ý", "分离开口": "Mở tách biệt", "尿生殖共道（尿道与阴道共用外口，肛门分开）": "Niệu - sinh dục chung đường (niệu đạo và âm đạo chung lỗ ngoài, hậu môn riêng)", "泄殖腔（单一外口）": "Lỗ huyệt (một lỗ ngoài duy nhất)", "管状（产道末端是一根管）": "Dạng ống (cuối đường sinh là một ống)", "阴茎分娩（孕夫）": "Sinh qua dương vật (Nam mang thai)", "肛门分娩（孕夫）": "Sinh qua hậu môn (Nam mang thai)", "尿生殖共道": "Niệu - sinh dục chung đường", "泄殖腔": "Lỗ huyệt", "管状外口": "Ngoại khẩu dạng ống", "阴道、尿道与肛门各自分开，与人类相同。": "Âm đạo, niệu đạo và hậu môn tách biệt, giống Nhân tộc.", "尿生殖共道：尿道与阴道共用一个非管状外口（无独立可见尿道口，体内可有尿道），肛门另外分开。": "Niệu - sinh dục chung đường: niệu đạo và âm đạo dùng chung một lỗ ngoài không dạng ống, hậu môn tách riêng.", "泄殖腔：排泄与生殖共用一个外口，没有独立的肛门。": "Lỗ huyệt: bài tiết và sinh sản dùng chung một lỗ ngoài, không có hậu môn riêng.", "产道末端延伸成一根管，交配与生产都经过管口；肛门另外分开。": "Cuối đường sinh kéo dài thành một ống, giao phối và sinh nở đều qua miệng ống; hậu môn tách riêng.", "下身化为人形的个体，外口与人类一样分开。": "Cá thể hóa thân dưới thành người sẽ có ngoại khẩu tách biệt như Nhân tộc.", "保留兽类下半身或偏兽生理结构的个体，尿道与阴道可共用一个非管状外口、肛门独立。": "Cá thể giữ thân dưới dạng thú hoặc cấu trúc thiên thú có thể dùng chung lỗ niệu - sinh dục, hậu môn độc lập.", "以鸟、爬虫、虫或异星真身示人时，外口是泄殖腔。": "Khi hiện chân thân điểu, bò sát, trùng hoặc dị tinh, ngoại khẩu là lỗ huyệt.", "带产卵管或管状末端的个体，产道末端是一根管。": "Cá thể có ống đẻ trứng hoặc đầu cuối dạng ống sẽ có đường sinh kết thúc bằng một ống.", "水栖": "Thủy cư", "独居": "Độc cư", "储精": "Trữ tinh", "沉睡之种": "Hạt giống ngủ say", "有乏情": "Có kỳ nghỉ tình", "雌雄同体": "Lưỡng tính đồng thể", "无性": "Vô tính", "全雌": "Thuần nữ", "全雄": "Thuần nam", "体型可变": "Thể hình biến hóa", "大型": "Cỡ lớn", "小型": "Cỡ nhỏ", "生殖器": "Cơ quan sinh dục", "外口": "Ngoại khẩu", "外观": "Ngoại quan", "产道": "Đường sinh", "血肉": "Huyết nhục", "雄性": "Giới tính nam", "雌性": "Giới tính nữ", "与人类相仿。": "Tương tự Nhân tộc.", "内壁是柔软的肉褶。": "Vách trong là các nếp thịt mềm mại.", "育儿袋": "Túi ấp", "有": "Có", "无": "Không", "节律变速范例（参考）": "Ví dụ biến tốc tiết nhịp (tham khảo)", "预设步调（×1）": "Nhịp độ mặc định (×1)", "恒温": "Hằng nhiệt", "变温": "Biến nhiệt", "灵能": "Linh năng", "低代谢": "Chuyển hóa thấp", "高代谢": "Chuyển hóa cao", "死灵": "Tử linh", "无代谢": "Không chuyển hóa", "一般": "Thường", "雄核遗传": "Di truyền Hùng hạch", "雌核遗传": "Di truyền Thư hạch", "基础参数": "Tham số cơ bản", "生理周期": "Chu kỳ sinh lý", "妊娠与分娩": "Thai kỳ & Sinh nở", "体型与代谢": "Thể hình & Chuyển hóa", "特殊机制": "Cơ chế đặc biệt", "遗传规则": "Quy tắc di truyền", "胚型": "Phôi hình", "继承模式": "Chế độ kế thừa", "经期倍率": "Bội số kinh nguyệt", "乏情天数": "Số ngày nghỉ tình", "繁殖季轮数": "Số vòng mùa sinh sản", "孕速倍率": "Bội số tốc độ thai", "分娩难度": "Độ khó sinh nở", "承载耐受": "Khả năng chịu tải", "受精难度": "Độ khó thụ tinh", "高潮排卵": "Rụng trứng khi cao trào", "同卵分裂率": "Tỷ lệ tách cùng trứng", "伴生卵": "Noãn kèm", "胎量比例": "Tỷ lệ kích thước thai", "储精半衰期": "Bán rã trữ tinh", "性别比": "Tỷ lệ giới tính", "体型": "Thể hình", "体态": "Thể thái", "代谢类型": "Loại chuyển hóa", "胎儿生长型": "Dạng tăng trưởng thai", "胎儿": "Thai nhi", "营养器官": "Cơ quan dinh dưỡng", "产后组织": "Tổ chức hậu sản", "共生介质": "Môi chất cộng sinh", "卵内液": "Dịch trong trứng", "宫腔液": "Dịch buồng tử cung", "羊水": "Nước ối", "孕液": "Dịch thai", "子宫乳": "Sữa tử cung", "宫腔乳液": "Dịch sữa buồng tử cung", "胎盘": "Nhau thai", "卵黄": "Noãn hoàng", "共生核": "Nhân cộng sinh", "膜壳": "Màng / Vỏ", "供乳": "Cấp sữa", "供给": "Cung cấp", "存量": "Trữ lượng", "状态": "Trạng thái", "供养": "Nuôi dưỡng", "充足": "Đầy đủ", "正常": "Bình thường", "未知": "Chưa rõ", "卵内封存": "Phong kín trong trứng", "已在宫内破壳孵出": "Đã phá vỏ nở trong tử cung", "共生介质包裹": "Bao bọc bởi môi chất cộng sinh", "卵膜包裹，尚未孵出": "Bọc trong màng trứng, chưa nở", "结晶蛋壳封存": "Phong kín trong vỏ trứng kết tinh", "卵壳封存": "Phong kín trong vỏ trứng", "羊膜已破": "Màng ối đã vỡ", "羊膜完整": "Màng ối nguyên vẹn", "同壳": "Cùng vỏ", "同一介质": "Cùng môi chất", "共囊": "Cùng túi ối", "产后观察": "Theo dõi hậu sản", "已排净，产后观察": "Đã đẩy sạch, theo dõi hậu sản", "本轮已排出": "Đã đẩy ra lượt này", "排出": "Bài xuất", "排出受阻": "Bài xuất bị tắc nghẽn", "等待排出": "Đang chờ bài xuất", "受阻": "Tắc nghẽn", "排出中": "Đang bài xuất", "轻度滞留": "Ứ đọng nhẹ", "重度滞留": "Ứ đọng nặng", "三级滞留": "Ứ đọng cấp 3", "破水伴血丝": "Vỡ ối kèm tia máu", "破水涌出": "Vỡ ối tràn ra", "见红": "Ra máu báo", "羊水渗漏": "Rỉ nước ối", "宫腔液渗出": "Rỉ dịch buồng tử cung", "共生介质渗出": "Rỉ môi chất cộng sinh", "有液体渗出": "Có dịch rỉ ra", "羊水增多": "Nước ối tăng", "羊水减少": "Nước ối giảm", "已破水": "Đã vỡ ối", "外漏中": "Đang rỉ ra ngoài", "孵后正在补充": "Đang bổ sung sau khi nở", "近乎无液": "Gần như cạn dịch", "严重过少": "Thiếu nghiêm trọng", "偏少": "Hơi ít", "偏多": "Hơi nhiều", "过多": "Quá nhiều", "严重过多": "Thừa nghiêm trọng", "孕液与宫颈": "Dịch thai & Cổ tử cung", "宫颈封闭度 (%)": "Độ khép cổ tử cung (%)", "应用": "Áp dụng", "单项修改，不改变膜况，不触发事件。": "Sửa từng mục, không đổi tình trạng màng, không kích hoạt sự kiện.", "第三产程调试": "Gỡ lỗi giai đoạn chuyển dạ 3", "测试组织": "Tổ chức thử nghiệm", "替换为单件": "Thay bằng 1 tổ chức", "替换为混合测试组": "Thay bằng nhóm thử hỗn hợp", "队首有效时数": "Số giờ hiệu lực đầu hàng", "设置时数": "Đặt số giờ", "本轮": "Lượt này", "主观胎儿清单": "Danh sách thai nhi chủ quan", "主观胎儿看法": "Nhận định thai nhi chủ quan", "仅记录基础怀孕看法，其余细节未知。": "Chỉ ghi nhận nhận định mang thai cơ bản, các chi tiết khác chưa rõ.", "仅记录基础怀孕信念，其余细节尚属未知。": "Chỉ ghi nhận niềm tin mang thai cơ bản, các chi tiết khác chưa rõ.", "当前无结构化看法，仅留方向历史记录。": "Hiện chưa có nhận định có cấu trúc, chỉ còn lịch sử theo hướng này.", "尚未建立当前认知现况（旧存档或暂无明确认知）；未知不代表角色相信未孕。": "Chưa lập hiện trạng nhận thức (dữ liệu cũ hoặc chưa rõ); chưa rõ không đồng nghĩa nhân vật tin mình chưa mang thai.", "（未记录）": "(Chưa ghi nhận)", "暂无更多细节": "Chưa có thêm chi tiết", "未记时间": "Chưa ghi thời gian", "自认孕龄": "Tuổi thai tự nhận", "自认胎数": "Số thai tự nhận", "自认孕速": "Tốc độ thai tự nhận", "自认已逝／中止": "Tự nhận đã mất / chấm dứt", "自认存活": "Tự nhận còn sống", "GM 客观对照（truth・不代表任何人知情）": "Đối chiếu khách quan GM (truth · không đại diện ai biết)", "GM 阶段：假孕期": "Giai đoạn GM: Giả thai kỳ", "检查经过与口头诊断（checkup）": "Quá trình khám & chẩn đoán miệng (checkup)", "纯检查・不自动改认知": "Chỉ khám · không tự đổi nhận thức", "暂无最近检查记录。": "Chưa có ghi chép khám gần đây.", "暂无对他人的怀孕看法记录。": "Chưa có ghi chép nhận định về việc mang thai của người khác.", "暂无跨人怀孕看法记录（仅在剧情写明某人对他人怀孕形成看法时记录）。": "Chưa có ghi chép nhận định chéo về thai kỳ (chỉ ghi khi cốt truyện nêu rõ).", "暂无该方向的历史记录。": "Chưa có lịch sử theo hướng này.", "已关联": "Đã liên kết", "未关联": "Chưa liên kết", "陈旧待核": "Cũ, chờ xác minh", "纯精方": "Thuần tinh phương", "持有人未注册": "Người giữ chưa đăng ký", "持有人离场": "Người giữ vắng mặt", "对象未注册": "Đối tượng chưa đăng ký", "对象离场": "Đối tượng vắng mặt", "其他主观认定": "Nhận định chủ quan khác", "分娩认知": "Nhận thức sinh nở", "受精认知": "Nhận thức thụ tinh", "否认怀孕": "Phủ nhận mang thai", "告知": "Thông báo", "周期理解": "Hiểu biết chu kỳ", "怀疑怀孕": "Nghi ngờ mang thai", "感知": "Cảm nhận", "排卵理解": "Hiểu biết rụng trứng", "未察觉": "Chưa nhận ra", "检测": "Kiểm tra", "猜测": "Suy đoán", "生育力认知": "Nhận thức khả năng sinh sản", "确信怀孕": "Tin chắc mang thai", "经历": "Trải nghiệm", "自认孕期健康": "Sức khỏe thai kỳ tự nhận", "自认繁殖／胚型": "Sinh sản / Phôi hình tự nhận", "自认预产期": "Ngày dự sinh tự nhận", "诊察": "Chẩn khám", "避孕认知": "Nhận thức tránh thai", "记录": "Ghi chép", "认知来源已记录。": "Đã ghi nhận nguồn nhận thức.", "依种族配置": "Theo cấu hình chủng tộc", "双性体系": "Hệ lưỡng tính", "同种": "Cùng chủng tộc", "异种": "Khác chủng tộc", "契合度在这里固定不变；实际孕期中会按半衰期衰减，孕期再交合才会回升。": "Độ tương hợp ở đây giữ cố định; trong thai kỳ thực tế sẽ suy giảm theo bán rã và chỉ tăng lại khi giao hợp trong thai kỳ.", "拉平，停在原地": "Cân bằng, đứng yên tại chỗ", "按双方种族平均体型差": "Theo chênh lệch thể hình trung bình hai tộc", "按当前经过天数，尚未形成可判定的衍生遗传。": "Theo số ngày đã qua, chưa hình thành di truyền phái sinh có thể phán định.", "无性／非二元体系": "Hệ vô tính / phi nhị nguyên", "无法抵达（缺少对应衍生来源或当前速度为 0）": "Không thể đạt tới (thiếu nguồn phái sinh tương ứng hoặc tốc độ hiện tại bằng 0)", "有一方体型可变或依个体，改看承载耐受": "Có một bên thể hình biến đổi hoặc tùy cá thể, chuyển sang xét khả năng chịu tải", "母方（正轴）": "Mẫu phương (trục dương)", "父方（负轴）": "Phụ phương (trục âm)", "没有精液量大于 0 的有效精源。": "Không có nguồn tinh hợp lệ nào có lượng tinh dịch > 0.", "移除": "Gỡ bỏ", "精源种族": "Chủng tộc nguồn tinh", "精源种族调色盘": "Bảng phối chủng tộc nguồn tinh", "胚型不同 ×1.25 难度": "Khác phôi hình ×1.25 độ khó", "范围对应正式抽取的 ±10%；伴生卵不会发育，祖谱只记录那一位有效后代。": "Phạm vi tương ứng ±10% khi rút thật; noãn kèm không phát triển, gia phả chỉ ghi hậu duệ hữu hiệu.", "（这一方没有衍生，越线就是不遗传）": "(Bên này không có phái sinh, vượt ngưỡng tức là không di truyền)", "清空": "Xóa sạch", "汇出全部": "Xuất tất cả", "汇出这笔": "Xuất mục này", "设定 API": "Cài đặt API", "成功": "Thành công", "失败": "Thất bại", "进行中": "Đang xử lý", "最近 20 次调用，只存在这个分页": "20 lần gọi gần nhất, chỉ lưu tạm trên thẻ này", "还没有 API 请求。日志只保留在这个分页里，重新整理就会清空。": "Chưa có yêu cầu API nào. Nhật ký chỉ giữ trên thẻ này, tải lại trang sẽ xóa sạch.", "选一笔调用查看请求与原始回应。": "Chọn một lần gọi để xem yêu cầu và phản hồi gốc.", "这笔还没有发出请求（或在组请求时就失败了）。": "Mục này chưa gửi yêu cầu (hoặc lỗi ngay khi tạo yêu cầu).", "最后一个请求（决定成败的那一个）": "Yêu cầu cuối cùng (quyết định thành bại)", "最后一个请求": "Yêu cầu cuối cùng", "完整错误讯息": "Thông báo lỗi đầy đủ", "错误": "Lỗi", "原始回应": "Phản hồi gốc", "请求内容": "Nội dung yêu cầu", "前一跳（改道前那一站的回答，不是这次的错误）": "Bước trước (phản hồi trước khi chuyển hướng, không phải lỗi lần này)", "没有回应": "Không có phản hồi", "复制": "Sao chép", "复制失败": "Sao chép thất bại", "已复制": "Đã sao chép", "调适": "Điều chỉnh nhịp", "个体倍率": "Bội số cá thể", "重设为 1": "Đặt lại về 1", "新增或覆写状态": "Thêm hoặc ghi đè trạng thái", "没有生效中的状态。剧情写到加护、诅咒、蛰伏之类时，追踪模型会自己建立；也可以在下面手动加。": "Chưa có trạng thái nào đang hiệu lực. Khi cốt truyện nhắc đến gia hộ, nguyền rủa, ngủ đông... mô hình sẽ tự tạo; bạn cũng có thể thêm tay bên dưới.", "手动设的状态，追踪模型不能改也不能解除。": "Trạng thái đặt thủ công thì mô hình theo dõi không thể sửa hay gỡ bỏ.", "妊娠倍率": "Bội số thai kỳ", "或：足月要几天": "Hoặc: đủ tháng cần mấy ngày", "分娩与恢复倍率": "Bội số sinh nở & hồi phục", "需求倍率": "Bội số nhu cầu", "编辑": "Sửa", "解除": "Gỡ bỏ", "套用": "Áp dụng", "停住": "Dừng lại", "玩家设定": "Người chơi đặt", "到条件满足": "Đến khi thỏa điều kiện", "到这一胎的产后恢复结束": "Đến khi hết hồi phục hậu sản của thai này", "长期": "Dài hạn", "限时（小时）": "Giới hạn thời gian (giờ)", "个体倍率已重设为 1": "Đã đặt lại bội số cá thể về 1", "本人": "Bản thân", "母": "Mẹ", "父": "Cha", "子女": "Con cái", "父母辈": "Đời cha mẹ", "祖辈": "Đời ông bà", "曾祖辈": "Đời cụ", "孙辈": "Đời cháu", "曾孙辈": "Đời chắt", "婴儿": "Trẻ sơ sinh", "孩童": "Trẻ nhỏ", "少年": "Thiếu niên", "成人": "Trưởng thành", "中年": "Trung niên", "长者": "Trưởng lão", "前身": "Tiền thân", "承载": "Người mang thai", "未命名": "Chưa đặt tên", "卵方": "Noãn phương", "精方": "Tinh phương", "全域覆盖": "Ghi đè toàn cục", "内置": "Mặc định", "卡片覆盖": "Ghi đè theo thẻ", "载入中…": "Đang tải…", "一般（孕晚外凸）": "Thường (lồi ra vào cuối thai kỳ)", "下腹": "Bụng dưới", "不外凸": "Không lồi ra", "两者都有": "Có cả hai", "六股结环褶": "Nếp vòng 6 múi", "关": "Tắt", "开": "Bật", "冰蓝": "Lam băng", "千人斩": "Kinh nghiệm dày dạn", "四芒褶": "Nếp 4 cánh", "墨黑": "Đen mực", "外观痕迹": "Dấu vết ngoại quan", "大型・厚口缘": "Cỡ lớn · viền dày", "天生外凸": "Bẩm sinh lồi ra", "妖粉": "Hồng yêu mị", "小麦": "Da lúa mạch", "很大": "Rất lớn", "惨白": "Trắng bệch", "成熟度": "Độ trưởng thành", "放射褶": "Nếp tỏa tia", "未熟感": "Vẻ non nớt", "未经人事": "Chưa từng trải sự đời", "没有": "Không có", "浅褐": "Nâu nhạt", "淡（卵黄疤）": "Nhạt (sẹo noãn hoàng)", "深紫": "Tím đậm", "深褐": "Nâu đậm", "灰紫": "Tím xám", "熟成": "Chín muồi", "白皙": "Trắng mịn", "粉": "Hồng", "脐周": "Quanh rốn", "苔绿": "Xanh rêu", "血红": "Đỏ máu", "褐": "Nâu", "靛蓝": "Xanh chàm", "预设": "Mặc định", "魔红": "Đỏ ma mị", "公历（12 个月，平年 365 天，有闰年）": "Dương lịch (12 tháng, năm thường 365 ngày, có năm nhuận)", "周一": "T2", "周二": "T3", "周三": "T4", "周四": "T5", "周五": "T6", "周六": "T7", "周日": "CN", "概览": "Tổng quan", "描述": "Mô tả", "妊娠": "Thai kỳ", "心情": "Tâm trạng", "血缘": "Huyết thống", "存入角色库": "Lưu vào kho nhân vật", "在场": "Có mặt", "离场": "Vắng mặt", "已注册": "Đã đăng ký", "未注册": "Chưa đăng ký", "饥饿": "Cơn đói", "口渴": "Cơn khát", "睡眠": "Giấc ngủ", "排泄": "Bài tiết", "清洁": "Vệ sinh", "性欲": "Tình dục", "社交": "Giao tiếp", "娱乐": "Giải trí", "活力": "Sinh lực", "精力": "Tinh lực", "健康": "Sức khỏe", "营养": "Dinh dưỡng", "压力": "Áp lực", "疲劳": "Mệt mỏi", "泌乳": "Tiết sữa", "全裸": "Trần truồng", "整齐": "Chỉnh tề", "凌乱": "Xộc xệch", "半脱": "Cởi nửa", "破损": "Rách hỏng", "湿透": "Ướt sũng", "关闭": "Đóng", "确定": "Xác nhận", "确认": "Xác nhận", "取消": "Hủy", "保存": "Lưu", "删除": "Xóa", "重置": "Đặt lại", "刷新": "Làm mới", "展开": "Mở rộng", "收起": "Thu gọn", "详情": "Chi tiết", "返回": "Quay lại", "添加": "Thêm", "新增": "Thêm mới", "修改": "Chỉnh sửa", "查看": "Xem", "导出": "Xuất", "导入": "Nhập", "汇出": "Xuất", "汇入": "Nhập", "无数据": "Không có dữ liệu", "暂无数据": "Chưa có dữ liệu", "暂无记录": "Chưa có ghi chép", "暂无": "Chưa có", "已启用": "Đã bật", "已停用": "Đã tắt", "开启": "Bật", "停用": "Tắt", "异常": "Bất thường", "轻度": "Nhẹ", "中度": "Vừa", "重度": "Nặng", "极度": "Cực độ", "极低": "Cực thấp", "低": "Thấp", "中": "Trung bình", "高": "Cao", "极高": "Cực cao", "男": "Nam", "女": "Nữ", "扶她": "Futanari", "双性": "Lưỡng tính", "未知性别": "Chưa rõ giới tính", "设置已保存": "Đã lưu cài đặt", "已清除当前聊天状态": "Đã xóa trạng thái hội thoại hiện tại", "当前聊天状态已清除": "Đã xóa trạng thái hội thoại hiện tại", "没有可清除的聊天追踪状态": "Không có trạng thái theo dõi nào để xóa", "已推进所有角色的生理时间": "Đã đẩy thời gian sinh lý cho toàn bộ nhân vật", "请先选择角色": "Vui lòng chọn nhân vật trước", "请先选择种族": "Vui lòng chọn chủng tộc trước", "请先输入角色名": "Vui lòng nhập tên nhân vật trước", "请先加入至少一个种族 tag": "Vui lòng thêm ít nhất một tag chủng tộc", "开始手动发送分析请求...": "Bắt đầu gửi yêu cầu phân tích thủ công...", "已有一轮追踪正在执行，本次未重复发送": "Đang có một lượt theo dõi chạy, không gửi trùng lặp", "当前对话没有可分析的消息": "Hội thoại hiện tại không có tin nhắn nào để phân tích", "尚无已注册角色，无法发送追踪请求": "Chưa có nhân vật nào đăng ký, không thể gửi yêu cầu theo dõi", "已停用（系统页总开关），不会分析": "Đã tắt (công tắc tổng trang Hệ thống), sẽ không phân tích", "请求进行中…": "Đang gửi yêu cầu…", "对话历法已保存。": "Đã lưu lịch pháp hội thoại.", "已清除对话历法。": "Đã xóa lịch pháp hội thoại.", "已清除卡片历法，沿用全域。": "Đã xóa lịch pháp của thẻ, dùng lại thiết lập toàn cục.", "已清除药物名录。": "Đã xóa danh lục dược phẩm.", "生殖世界基准已保存。": "Đã lưu chuẩn thế giới sinh sản.", "世界基准提示词已保存": "Đã lưu Prompt chuẩn thế giới", "已清除卡片基准覆盖，沿用全域。": "Đã xóa ghi đè chuẩn của thẻ, dùng lại toàn cục.", "已将全部种族与衍生类型加入提示词名录": "Đã thêm toàn bộ chủng tộc và loại phái sinh vào danh lục Prompt", "已清空提示词名录勾选": "Đã bỏ chọn toàn bộ danh lục Prompt", "已清除全部种族与衍生参数覆写": "Đã xóa toàn bộ ghi đè tham số chủng tộc và phái sinh", "注册请求正在进行中，请等待完成": "Yêu cầu đăng ký đang xử lý, vui lòng đợi hoàn tất", "精方注册正在进行中，请等待完成": "Đăng ký tinh phương đang xử lý, vui lòng đợi hoàn tất", "繁育推演正在进行中，请等待完成": "Suy diễn sinh sản đang xử lý, vui lòng đợi hoàn tất", "技能／天赋生成正在进行中，请等待完成": "Đang tạo kỹ năng / thiên phú, vui lòng đợi hoàn tất", "备装正在进行中，请等待完成": "Đang chuẩn bị trang phục, vui lòng đợi hoàn tất", "着衣生成正在进行中，请等待完成": "Đang tạo trang phục, vui lòng đợi hoàn tất", "日记生成正在进行中，请等待完成": "Đang tạo nhật ký, vui lòng đợi hoàn tất", "备装需要已注册角色": "Chuẩn bị trang phục cần nhân vật đã đăng ký", "变量检查未通过": "Kiểm tra biến số không đạt", "切换失败": "Chuyển đổi thất bại", "注入失败": "Chèn trạng thái thất bại", "调试设置失败": "Cài đặt gỡ lỗi thất bại", "已更新产后组织": "Đã cập nhật tổ chức hậu sản", "已更新液量": "Đã cập nhật lượng dịch", "已更新宫颈封闭度": "Đã cập nhật độ khép cổ tử cung", "请先选择要删除的配置组": "Vui lòng chọn nhóm cấu hình cần xóa trước", "请填对象名字": "Vui lòng điền tên đối tượng", "Cultivator，东方修仙体系；吸收天地灵气、化为自身超凡力量的个体。": "Cultivator — Hệ thống tu tiên Đông phương; cá thể hấp thu linh khí thiên địa hóa thành sức mạnh siêu phàm.", "Magus，西方魔法体系：以魔力与术式为根基；巫师血脉、猎魔士与法师皆归此类，不限性别。": "Magus — Hệ thống ma pháp Tây phương: lấy ma lực và thuật thức làm gốc; huyết mạch phù thủy, thợ săn quỷ và pháp sư đều thuộc loại này, không phân biệt giới tính.", "Youkai，由执念生智、汲取世人畏惧与认知而存在的异类，遵循自身的怪谈规则。": "Youkai — Dị loại sinh trí từ chấp niệm, tồn tại nhờ nỗi sợ và nhận thức của thế nhân, tuân theo quy tắc quái đàm riêng.", "Deity，受凡人祈求与香火供奉而维持神格的存在，具明确神职领域。": "Deity — Thực thể duy trì thần cách nhờ lời cầu nguyện và hương hỏa nhân gian, có lĩnh vực thần chức rõ ràng.", "Undead，以死气驱动躯壳的亡者，保留生前记忆但情感淡漠。": "Undead — Vong linh vận hành thân xác bằng tử khí, giữ ký ức lúc sinh thời nhưng tình cảm nhạt nhòa.", "Vampire，以血为食的优雅掠食者，畏光。": "Vampire — Kẻ săn mồi tao nhã lấy máu làm nguồn sống, sợ ánh sáng.", "Xeno，具蜂群思维或高维精神体特质的星际物种，与母体网路心灵共鸣。": "Xeno — Chủng loài tinh tế mang tư duy bầy đàn hoặc tinh thần thể cao chiều, cộng hưởng tâm linh với mạng mẫu thể.", "Android，以核心能源与算力驱动的机械体，具拟似人格。": "Android — Cơ thể cơ giới vận hành bằng năng lượng lõi và năng lực tính toán, có nhân cách mô phỏng.", "Artifact Spirit，器物生智而成的灵体，与持有者共鸣。": "Artifact Spirit — Linh thể sinh trí từ khí vật, cộng hưởng với người sở hữu.", "Mutant，基因突变而获得超自然能力的个体。": "Mutant — Cá thể đột biến gen mà có được năng lực siêu nhiên.", "Secondary Dynamics，在原有性别与种族之外具有第二生理或精神序列的个体；涵盖 ABO、哨兵／向导与 Dom／Sub Universe。": "Secondary Dynamics — Cá thể mang tự liệt sinh lý hoặc tinh thần thứ hai ngoài giới tính và chủng tộc gốc; gồm ABO, Lính gác / Dẫn đường và Dom / Sub.", "Therian，原种族个体带有动物性身体特征与本能；程度可仅有兽耳、尾巴、敏锐感官与发情周期，也可进一步半兽化或化为完整兽形。": "Therian — Cá thể chủng tộc gốc mang đặc trưng cơ thể và bản năng động vật; có thể chỉ có tai thú, đuôi, giác quan nhạy bén và kỳ động dục, hoặc bán thú hóa / hóa thú hoàn toàn.", "Hexbound，先祖与某个存在立约、诅咒随血脉代代相传的一族，近似整个家系都签了约的邪术师（Warlock）；契约主常伴左右，无论本人意愿。": "Hexbound — Dòng tộc có tổ tiên lập khế ước với một thực thể, lời nguyền truyền theo huyết mạch qua nhiều đời, giống Warlock ký ước cả gia tộc; khế ước chủ thường kề cận bất kể ý muốn."}));

// Regex patterns for dynamic interpolated UI strings (applied on Simplified-normalized text)
const PATTERN_RULES = [
  [/^\[BS BioTracker\]\s*/, '[BS BioTracker] '],
  [/^第\s*(\d+)\s*天$/, 'Ngày $1'],
  [/^第\s*(\d+)\s*胎$/, 'Thai thứ $1'],
  [/^第\s*(\d+)\s*胎（([^）]+)）$/, 'Thai thứ $1 ($2)'],
  [/^第([\d、,，\s]+)胎$/, 'Thai thứ $1'],
  [/^(\d+)\s*周\s*(\d+)\s*天$/, '$1 tuần $2 ngày'],
  [/^(\d+)\s*周$/, '$1 tuần'],
  [/^(\d+)\s*天$/, '$1 ngày'],
  [/^(\d+)\s*小时$/, '$1 giờ'],
  [/^(\d+)\s*分钟$/, '$1 phút'],
  [/^(\d+)\s*胎$/, '$1 thai'],
  [/^距预产期还有\s*([\d.]+)\s*天$/, 'Còn $1 ngày đến dự sinh'],
  [/^剩余\s*([\d.]+)\s*天$/, 'Còn lại $1 ngày'],
  [/^剩余\s*([\d.]+)\s*小时$/, 'Còn lại $1 giờ'],
  [/^整个孕期约\s*(\d+)\s*天$/, 'Cả thai kỳ khoảng $1 ngày'],
  [/^整个孕期约\s*(\d+)\s*天（种族原本约\s*(\d+)\s*天）$/, 'Cả thai kỳ khoảng $1 ngày (gốc chủng tộc khoảng $2 ngày)'],
  [/^物种数量：(\d+)$/, 'Số chủng tộc: $1'],
  [/^共\s*(\d+)\s*个请求$/, 'Tổng $1 yêu cầu'],
  [/^(\d+)\s*个请求$/, '$1 yêu cầu'],
  [/^前面\s*(\d+)\s*个请求（重试与改道）$/, '$1 yêu cầu trước đó (thử lại & chuyển hướng)'],
  [/^模型：(.+?)\s*·\s*共\s*(\d+)\s*个请求$/, 'Mô hình: $1 · Tổng $2 yêu cầu'],
  [/^([\d.]+)\s*秒$/, '$1 giây'],
  [/^已拉取\s*(\d+)\s*个模型$/, 'Đã tải $1 mô hình'],
  [/^药物名录已保存（(\d+)\s*种）。$/, 'Đã lưu danh lục dược phẩm ($1 loại).'],
  [/^产后组织排出\s*·\s*待排\s*(\d+)\s*件$/, 'Bài xuất tổ chức hậu sản · Chờ bài xuất $1 mục'],
  [/^胚型设定：(.+)$/, (_, t) => `Thiết lập phôi hình: ${viText(t)}`],
  [/^怀孕认知：(.+)$/, (_, t) => `Nhận thức mang thai: ${viText(t)}`],
  [/^怀孕看法：(.+)$/, (_, t) => `Nhận định mang thai: ${viText(t)}`],
  [/^别人对她的看法（(\d+)）$/, 'Nhận định của người khác về nàng ($1)'],
  [/^对别人的看法（(\d+)）$/, 'Nhận định về người khác ($1)'],
  [/^对他人的看法（(\d+)）$/, 'Nhận định về người khác ($1)'],
  [/^方向历史（(\d+)\s*条(＋更早摘要)?）$/, (_, n, m) => `Lịch sử hướng này (${n} mục${m ? ' + tóm tắt cũ hơn' : ''})`],
  [/^自认孕龄\s*([\d.]+)\s*天$/, 'Tuổi thai tự nhận $1 ngày'],
  [/^性别：(.+)$/, (_, t) => `Giới tính: ${viText(t)}`],
  [/^种族：(.+)$/, (_, t) => `Chủng tộc: ${viText(t)}`],
  [/^认定父：(.+)$/, 'Cha được nhận định: $1'],
  [/^健康：(.+)$/, (_, t) => `Sức khỏe: ${viText(t)}`],
  [/^胎位：(.+)$/, (_, t) => `Ngôi thai: ${viText(t)}`],
  [/^已注册\s*(.+)$/, 'Đã đăng ký $1'],
  [/^已注销\s*(.+)$/, 'Đã hủy đăng ký $1'],
  [/^已套用配置组「(.+)」$/, 'Đã áp dụng nhóm cấu hình「$1」'],
  [/^已保存配置组「(.+)」$/, 'Đã lưu nhóm cấu hình「$1」'],
  [/^已覆盖配置组「(.+)」$/, 'Đã ghi đè nhóm cấu hình「$1」'],
  [/^已删除配置组「(.+)」$/, 'Đã xóa nhóm cấu hình「$1」'],
  [/^已写入\s*(.+)\s*的技能／天赋$/, 'Đã ghi kỹ năng / thiên phú cho $1'],
  [/^已生成\s*(.+)\s*的备装$/, 'Đã tạo trang phục chuẩn bị cho $1'],
  [/^已套用\s*(.+)\s*的备装$/, 'Đã áp dụng trang phục chuẩn bị cho $1'],
  [/^已写入\s*(.+)\s*的起始着衣$/, 'Đã ghi trang phục khởi đầu cho $1'],
  [/^已写入\s*(.+)\s*的日记$/, 'Đã ghi nhật ký cho $1'],
  [/^已完成\s*(.+)\s*的繁育推演$/, 'Đã hoàn tất suy diễn sinh sản cho $1'],
  [/^已套用\s*(.+)\s*的繁育推演$/, 'Đã áp dụng suy diễn sinh sản cho $1'],
  [/^已应用\s*(.+)\s*的变量修改$/, 'Đã áp dụng thay đổi biến số cho $1'],
  [/^已应用精方\s*(.+)\s*的变量修改$/, 'Đã áp dụng thay đổi biến số cho tinh phương $1'],
  [/^已显示\s*(.+)\s*的完整变量$/, 'Đã hiển thị biến đầy đủ của $1'],
  [/^找不到角色\s*(.+)$/, 'Không tìm thấy nhân vật $1'],
  [/^找不到精方\s*(.+)$/, 'Không tìm thấy tinh phương $1'],
  [/^已把孩子搬给\s*(.+)$/, 'Đã chuyển hồ sơ con cái sang $1'],
  [/^已清空全部\s*(\d+)\s*个聊天的追踪状态$/, 'Đã xóa sạch trạng thái theo dõi của toàn bộ $1 hội thoại'],
  [/^已强制将\s*(.+?)\s*切换至\s*(.+)$/, (_, name, st) => `Đã cưỡng chế chuyển ${name} sang ${fitCase('sang ', st, viText(st))}`],
  [/^已保存\s*(.+)\s*的种族参数覆盖$/, (_, r) => `Đã lưu ghi đè tham số chủng tộc ${viText(r)}`],
  [/^已清除\s*(.+)\s*的当前范围覆盖$/, (_, r) => `Đã xóa ghi đè phạm vi hiện tại của ${viText(r)}`],
  [/^已保存\s*(.+)\s*的衍生参数覆盖$/, (_, r) => `Đã lưu ghi đè tham số phái sinh ${viText(r)}`],
  [/^(.+)：暂无资料。$/, (_, r) => `${viText(r)}: chưa có tư liệu.`],
  [/^(.+)（原：(.+)）$/, (_, a, b) => `${viText(a)} (gốc: ${viText(b)})`],
  [/^(.+)（点此终止）$/, (_, a) => `${viText(a)} (bấm để hủy)`],
  [/^上游说：(.+)$/, 'Máy chủ trả lời: $1'],
];

for (const [zh, vi] of Object.entries(RACE_NAMES_VI)) {
  if (!EXACT_MAP.has(zh)) EXACT_MAP.set(zh, vi);
}

// Longest-first glossary terms for safe compound UI labels (e.g. "人类25%x精灵75%", "卵泡期 · 第 3 天")
const GLOSSARY_ENTRIES = [...EXACT_MAP.entries()]
  .filter(([k]) => k.length >= 2 && k.length <= 16 && CJK_RE.test(k))
  .sort((a, b) => b[0].length - a[0].length);

// Added after GLOSSARY_ENTRIES so the partial replacement in step 5 keeps its original vocabulary.
for (const [zh, vi] of Object.entries(VI_EXACT)) {
  if (!EXACT_MAP.has(zh)) EXACT_MAP.set(zh, vi);
}

const countCjk = (text) => (text.match(/[一-鿿]/g) || []).length;

// "{0}的胎儿{1}" → anchored regex; the longest literal is a cheap pre-filter.
const TEMPLATE_RULES = Object.entries(VI_TEMPLATES).map(([zh, vi]) => {
  const parts = zh.split(/\{(\d+)\}/);
  const literals = parts.filter((_, i) => i % 2 === 0);
  const order = parts.filter((_, i) => i % 2 === 1);
  // "第{0}胎" counts something: a digit-only slot keeps it from swallowing "第一产程，2 胎".
  const source = literals.map((lit, i) => lit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    + (i === literals.length - 1 ? '' : lit.endsWith('第') ? '([\\d、,，\\s]+)' : '([^]*?)')).join('');
  return {
    re: new RegExp(`^${source}$`),
    order,
    zh,
    vi,
    probe: literals.reduce((a, b) => (b.length > a.length ? b : a), ''),
    weight: countCjk(literals.join('')),
    length: literals.join('').length,
    lists: order.map((_, i) => /[：:（\n]\s*$/.test(literals[i])),
    glued: order.some((_, i) => /[\u4e00-\u9fff]$/.test(literals[i]) && i < order.length - 1) || /^[\u4e00-\u9fff]/.test(literals[1] || ''),
  };
}).sort((a, b) => b.weight - a.weight || b.length - a.length);

function applyTemplates(text, minWeight = 0) {
  for (const rule of TEMPLATE_RULES) {
    if (rule.weight < minWeight) break; // sorted heaviest first
    if (!text.includes(rule.probe)) continue;
    const match = rule.re.exec(text);
    if (!match) continue;
    // 「A的…；A的痔疮加重到…」: nhiều câu nối bằng ； thì từng câu khớp riêng, không để một chỗ chèn nuốt cả câu bên cạnh
    // （「2号保育中，…；3号待决定」 mở đầu bằng số thứ tự thì phần sau được phép dài)
    const numbered = /^\d+$/.test(match[1]);
    if (match.slice(1).some((slot, i) => slot.includes('；') && !rule.lists[i] && ((rule.weight < 4 && !numbered) || i < rule.order.length - 1))) continue;
    // 「{0}的孩子{1}」: mẫu vài chữ chỉ dành cho một vế
    if (rule.weight < 4 && rule.glued && !numbered && match.slice(1).some((slot) => slot.includes('，'))) continue;
    // Tên công cụ ở đầu dòng không phải tên nhân vật
    if (rule.order.length > 1 && /^\{/.test(rule.zh) && /^bs[A-Z]\w+ /.test(match[1])) continue;
    const values = {};
    rule.order.forEach((id, i) => { values[id] = viText(match[i + 1]); });
    // Short templates are ambiguous: accept them only when nothing long stays untranslated.
    const limit = rule.weight < 2 ? 0 : (rule.weight < 5 ? 12 : Infinity);
    if (Object.values(values).some((value) => countCjk(value) > limit)) continue;
    // Mẫu ngắn khớp nhầm vào lời truyện: phần còn chữ Trung mà có dấu câu thì là văn, không phải tên hay nhãn
    if (rule.weight < 5 && Object.values(values).some((value) => CJK_RE.test(value) && /[。！？，；]/.test(value))) continue;
    let out = '';
    let from = 0;
    for (const { 0: whole, 1: id, index: at } of rule.vi.matchAll(/\{(\d+)\}/g)) {
      out += rule.vi.slice(from, at);
      from = at + whole.length;
      const value = values[id] === undefined ? whole : fitCase(out, match[rule.order.indexOf(id) + 1], values[id]);
      // Chinese runs values together; Vietnamese needs a space between adjacent words.
      out += rule.vi[at - 1] === '}' && /^\p{L}/u.test(value) ? ` ${value}` : value;
    }
    return (out + rule.vi.slice(from)).replace(/ {2,}/g, ' ').trim();
  }
  return null;
}

const PHRASES_BY_HEAD = new Map();
for (const [zh, vi] of EXACT_MAP) {
  if (!CJK_RE.test(zh) || zh.length < 2 || zh.length > 24) continue;
  const list = PHRASES_BY_HEAD.get(zh[0]) || [];
  list.push([zh, vi]);
  PHRASES_BY_HEAD.set(zh[0], list);
}
for (const list of PHRASES_BY_HEAD.values()) list.sort((a, b) => b[0].length - a[0].length);
const UNITS = new Map([['天', 'ngày'], ['周', 'tuần'], ['胎', 'thai'], ['次', 'lần'], ['颗', 'quả'], ['个', ''], ['条', 'mục'], ['级', 'cấp'], ['与', 'và'], ['和', 'và'], ['的', '']]);
const PUNCTUATION = new Map([['，', ', '], ['。', '. '], ['：', ': '], ['；', '; '], ['、', ', '], ['（', ' ('], ['）', ') '], ['「', '“'], ['」', '”'], ['！', '! '], ['？', '? '], ['～', '–']]);
// Multi-sentence notes are assembled at runtime. All-or-nothing, like translateByPhrases.
function translateSentences(text) {
  if (text.length > 2000) return null;
  let parts = text.split(/(?<=[。！？\n])/);
  if (parts.length < 2) parts = text.split(/(?<=；)/);
  if (parts.length < 2 && !/[。；！？]$/.test(text)) return null;
  let out = '';
  for (const part of parts) {
    const core = part.trim();
    if (!core) { out += part; continue; }
    let vi = core === text ? core : viTextBase(core);
    if (CJK_RE.test(vi)) {
      const end = core.at(-1);
      if (!'。；！？'.includes(end)) return null;
      vi = viTextBase(core.slice(0, -1));
      if (CJK_RE.test(vi)) return null;
      vi += PUNCTUATION.get(end).trim();
    }
    if (out && !/\s$/.test(out)) out += ' ';
    out += fitCase(out, core, vi).replace(/；$/, ';') + (part.endsWith('\n') ? '\n' : '');
  }
  return out;
}

const WORD_RE = /[\p{L}\p{N}%”]$/u;

// All-or-nothing: returns null unless every Chinese character is covered, so model-written text is never half translated.
function translateByPhrases(text) {
  if (text.length > 200) return null;
  let out = '';
  let words = 0;
  for (let i = 0; i < text.length;) {
    const ch = text[i];
    const ordinal = ch === '第' && /^第\s*(\d+)\s*胎/.exec(text.slice(i, i + 12));
    if (ordinal) {
      out += `${WORD_RE.test(out) ? ' ' : ''}thai thứ ${ordinal[1]}`;
      words += 1;
      i += ordinal[0].length;
      continue;
    }
    const kind = text[i - 1] === '-' && /^[一-鿿]{1,3}/.exec(text.slice(i))?.[0];
    const kindName = kind && KIND_NAMES_VI[kind];
    if (kindName) {
      out = `${out.slice(0, -1)} - ${kindName}`;
      words += 1;
      i += kind.length;
      continue;
    }
    if (ch === 'x' && CJK_RE.test(text[i - 1] || '') && CJK_RE.test(text[i + 1] || '')) {
      out += ' x ';
      i += 1;
      continue;
    }
    if (!CJK_RE.test(ch)) {
      const mapped = PUNCTUATION.get(ch);
      out += mapped ?? (words && /[\p{L}\p{N}]/u.test(ch) && /\p{L}$/u.test(out) && CJK_RE.test(text[i - 1]) ? ` ${ch}` : ch);
      i += 1;
      continue;
    }
    const hit = PHRASES_BY_HEAD.get(ch)?.find(([zh]) => text.startsWith(zh, i));
    const vi = hit ? hit[1] : UNITS.get(ch);
    if (vi === undefined) return null;
    if (vi && WORD_RE.test(out)) out += ' ';
    if (vi) out += fitCase(out, hit ? hit[0] : ch, vi);
    if (hit) words += 1;
    i += hit ? hit[0].length : 1;
  }
  if (!words) return null;
  return out.replace(/ {2,}/g, ' ').replace(/ ([,.;:)!?])/g, '$1').trim();
}

// Race sub-types are written "兽耳族-狐"; single characters are only safe to translate in that position.
const KIND_NAMES_VI = {
  '狐': 'cáo', '猫': 'mèo', '犬': 'chó', '狗': 'chó', '狼': 'sói', '兔': 'thỏ', '牛': 'bò', '羊': 'dê', '马': 'ngựa',
  '虎': 'hổ', '豹': 'báo', '狮': 'sư tử', '熊': 'gấu', '鼠': 'chuột', '鹿': 'hươu', '蛇': 'rắn', '猪': 'heo', '猴': 'khỉ',
  '狸': 'lửng chó', '鼬': 'chồn', '鹰': 'ưng', '乌鸦': 'quạ', '蜘蛛': 'nhện', '鲨鱼': 'cá mập', '鳐鱼': 'cá đuối',
  '蜥蜴': 'thằn lằn', '鳄鱼': 'cá sấu', '骆驼': 'lạc đà', '鸭嘴兽': 'thú mỏ vịt', '针鼹': 'thú lông nhím', '哨兵': 'Lính Gác', '向导': 'Dẫn Đường',
};

const CACHE = new Map();
const MAX_CACHE = 4000;

function cacheSet(k, v) {
  if (CACHE.size >= MAX_CACHE) CACHE.clear();
  CACHE.set(k, v);
  // The observer sees our own output again; names left in Chinese must not send it through a second pass.
  CACHE.set(v, v);
  return v;
}

/**
 * Translate a single UI text string to Vietnamese (Hán-Việt nhẹ).
 * Fast-paths ASCII/already-Vietnamese strings in O(1).
 */
/**
 * Ngày của lịch truyện: 「新历 9年 霜月5日 月曜 20:00」「2026年3月9日」「霜月5日」「9年 霜月」.
 * Chuỗi gốc dùng chung với prompt nên chỉ đổi lúc hiển thị; tên niên hiệu, tháng, thứ do người dùng đặt thì giữ nguyên.
 */
const DATE_NAME = '[^\\n：:，,。；;（）()「」、]+?';
// 「新历 9年」 hoặc viết liền 「新历9年」
const DATE_YEAR_RE = new RegExp(`^(?:(${DATE_NAME}) |([\\u4e00-\\u9fff]{1,6})(?=\\d+年))?(\\d+)年 ?(${DATE_NAME})(\\d+)日(?: (?![·・])(${DATE_NAME}))??(?: (\\d{1,2}:\\d{2}))?$`);
const DATE_DAY_RE = new RegExp(`^([^\\s・·](?:[^\\n：:，,。；;（）()「」、・·]*?))(\\d+)日$`);
const DATE_MONTH_RE = new RegExp(`^(?:(${DATE_NAME}) )?(\\d+)年 (${DATE_NAME})$`);

function viMonthName(name) {
  return viText(name.trim()).replace(/^Tháng(?=\s)/, 'tháng');
}

function translateCalendarDate(text) {
  const yearOf = (year, era) => ` năm ${year}${era ? ` ${viText(era)}` : ''}`;
  let match = text.match(DATE_YEAR_RE);
  if (match) {
    const [, spaced, glued, year, month, day, weekday, time] = match;
    const era = spaced || glued;
    const tail = [weekday && viText(weekday), time].filter(Boolean).join(' ');
    return `${day} ${viMonthName(month)}${yearOf(year, era)}${tail ? `, ${tail}` : ''}`;
  }
  match = text.match(DATE_MONTH_RE);
  if (match) {
    const month = viMonthName(match[3]);
    return month.charAt(0).toUpperCase() + month.slice(1) + yearOf(match[2], match[1]);
  }
  return null;
}

/** 「霜月5日」. Chạy sau các mẫu câu để 「20 岁・生日 霜月5日」 được tách trước */
function translateMonthDay(text) {
  const match = text.match(DATE_DAY_RE);
  // 「旅途第6日」「约3日」「药效 3日」 là số ngày, không phải ngày trong tháng
  if (!match || (CJK_RE.test(match[1]) && /[第约]$|\s/.test(match[1]))) return null;
  return `${match[2]} ${viMonthName(match[1])}`;
}

const EARLIER_RE = /^更早 (\d+) 条：([^（）。]+?)(?:（([^（）]*)）)?(?:。要点：([^]*))?$/;
/** 「更早 5 条：有害物质2、检测1（3月2日～3月20日）。要点：…」: dòng tóm tắt do hệ thống đếm, riêng phần 要点 là lời đã ghi nên dịch tách ra */
export function translateEarlier(text, translate) {
  const match = EARLIER_RE.exec(text);
  if (!match) return null;
  const counts = match[2].split('、').map((item) => item.replace(/^(.*?)(\d+)$/, (_, label, count) => `${translate(label)} ${count}`)).reduce((done, item) => (done ? `${done}, ${item[0].toLowerCase()}${item.slice(1)}` : item), '');
  const span = match[3] ? ` (${match[3].split('～').map((time) => translate(time)).join(' – ')})` : '';
  return `${match[1]} mục cũ hơn: ${counts}${span}${match[4] ? `. Điểm chính: ${translate(match[4])}` : ''}`;
}

const needsVi = (text) => CJK_RE.test(text) || TOOL_MESSAGE_RE.test(text);

const MAX_LINE_LENGTH = 1000;
const OWNED_RE = /^([^\u4e00-\u9fff，。；：、（）「」→·]*\p{L}[^\u4e00-\u9fff，。；：、（）「」→·]*)的(?!.*(?:第\d|自己|还没|已|被|了|正在))([\u4e00-\u9fff][^，。；：·]*)$/u;
/** Chỉ tra bảng của giao diện; vi_prompt.js dùng bản này để hai bên không gọi vòng lẫn nhau */
export function viTextBase(raw) {
  if (typeof raw !== 'string' || !raw || !needsVi(raw)) return raw;
  if (TOOL_MESSAGE_RE.test(raw)) {
    const message = translateToolMessage(raw, viTextBase);
    if (message !== null) return message;
  }
  const cached = CACHE.get(raw);
  if (cached !== undefined) return cached;

  const leading = raw.match(/^\s*/)[0];
  const trailing = raw.match(/\s*$/)[0];
  const core = raw.slice(leading.length, raw.length - trailing.length);
  if (!core) return raw;

  const simp = toSimplified(core);

  // 1. Exact match
  if (EXACT_MAP.has(simp)) {
    return cacheSet(raw, leading + EXACT_MAP.get(simp) + trailing);
  }

  // 2. Strip optional [BS BioTracker] prefix for exact/pattern matching
  let prefix = '';
  let body = simp;
  if (body.startsWith('[BS BioTracker] ')) {
    prefix = '[BS BioTracker] ';
    body = body.slice(prefix.length);
    if (EXACT_MAP.has(body)) {
      return cacheSet(raw, leading + prefix + EXACT_MAP.get(body) + trailing);
    }
  }

  const date = /[年日]/.test(body) ? translateCalendarDate(body) : null;
  if (date !== null) return cacheSet(raw, leading + prefix + date + trailing);

  const earlier = translateEarlier(body, viText);
  if (earlier !== null) return cacheSet(raw, leading + prefix + earlier + trailing);

  const sentences = translateSentences(body);
  if (sentences !== null) return cacheSet(raw, leading + prefix + sentences + trailing);

  // Independent lines (tooltips, calendar summaries): one untranslatable line must not hold back the others.
  if (body.includes('\n')) {
    const lines = body.split('\n').map((line) => viTextBase(line));
    return cacheSet(raw, leading + prefix + lines.join('\n') + trailing);
  }

  // Không câu ghép nào của hệ thống dài đến vậy trên một dòng. Đây là lời truyện: thử mẫu câu trên nó thì mỗi dấu câu lại gọi lồng thêm một lần, đủ dài sẽ tràn ngăn xếp
  if (body.length > MAX_LINE_LENGTH) return cacheSet(raw, raw);

  // 3. Specific sentence templates win over the looser hand-written patterns below
  const specific = applyTemplates(body, 4);
  if (specific !== null) return cacheSet(raw, leading + prefix + specific + trailing);

  for (const [re, rep] of PATTERN_RULES) {
    if (re.test(body)) {
      const replaced = typeof rep === 'function' ? body.replace(re, rep) : body.replace(re, rep);
      if (replaced !== body) {
        return cacheSet(raw, leading + prefix + replaced + trailing);
      }
    }
  }

  // 3b. Remaining short templates
  const templated = applyTemplates(body);
  if (templated !== null) return cacheSet(raw, leading + prefix + templated + trailing);

  // 「Trần Thị Hoa的胎盘」 → “Nhau thai của Trần Thị Hoa”
  const owned = OWNED_RE.exec(body);
  const ownedLabel = owned && viTextBase(owned[2]);
  if (ownedLabel && !CJK_RE.test(ownedLabel)) return cacheSet(raw, `${leading}${prefix}${ownedLabel} của ${owned[1].trim()}${trailing}`);

  const monthDay = translateMonthDay(body);
  if (monthDay !== null) return cacheSet(raw, leading + prefix + monthDay + trailing);

  // 4. Compound separator split (·, ／, /, 、, ｜, |) for short UI tags/badges/labels
  if (body.length <= 120 && /[·／/、｜|；;：:]/.test(body)) {
    const parts = body.split(/(\s*[·／/、｜|；;：:]\s*)/);
    let changed = false;
    let mapped = parts.map((seg, i) => {
      if (i % 2 === 1) return seg;
      const t = seg.trim();
      if (!t || !CJK_RE.test(t)) return seg;
      const tr = EXACT_MAP.get(t);
      if (tr) {
        changed = true;
        return seg.replace(t, tr);
      }
      // Try pattern rules on segment
      for (const [re, rep] of PATTERN_RULES) {
        if (re.test(t)) {
          const r = typeof rep === 'function' ? t.replace(re, rep) : t.replace(re, rep);
          if (r !== t) {
            changed = true;
            return seg.replace(t, r);
          }
        }
      }
      const composed = applyTemplates(t) ?? translateByPhrases(t);
      if (composed !== null) {
        changed = true;
        return seg.replace(t, () => composed);
      }
      return seg;
    });
    if (mapped.some((seg) => CJK_RE.test(seg))) {
      const whole = translateByPhrases(body);
      if (whole !== null) {
        mapped = [whole];
        changed = true;
      }
    }
    if (changed) {
      const joined = mapped.length === parts.length ? mapped.reduce((done, seg, index) => done + fitCase(done.replace(/[、；]\s*$/, ', '), parts[index], seg), '') : mapped.join('');
      return cacheSet(raw, leading + prefix + joined + trailing);
    }
  }

  const phrased = translateByPhrases(body);
  if (phrased !== null) return cacheSet(raw, leading + prefix + phrased + trailing);

  // 5. Hybrid race expression e.g. "[血族]精灵25%x人类75%" or "兽耳族-狐"
  if (body.length <= 80 && (body.includes('%') || body.includes('[') || body.includes('-'))) {
    let out = body;
    let changed = false;
    for (const [zh, vi] of GLOSSARY_ENTRIES) {
      if (out.includes(zh)) {
        out = out.split(zh).join(vi);
        changed = true;
        if (!CJK_RE.test(out)) break;
      }
    }
    out = out.replace(/-([一-鿿]{1,3})(?=$|[\d%\]x×])/g, (whole, kind) => {
      const vi = KIND_NAMES_VI[kind];
      if (vi) changed = true;
      return vi ? ` - ${vi}` : whole;
    });
    if (changed) {
      return cacheSet(raw, leading + prefix + out + trailing);
    }
  }

  return cacheSet(raw, raw);
}

let promptTranslator = null;
/** vi_prompt.js nạp xong thì nối kho câu của lời nhắc vào đây: câu hệ thống ghép lúc chạy vốn đã được dịch bên đó */
export function usePromptTranslator(translate) {
  promptTranslator = translate;
}

const MAX_COMPOSED_LENGTH = 4000;
const TOOL_LINE_RE = /^(?:\[BS BioTracker\] )?bs[A-Z]\w+(?: \w+)? (?:skipped|applied)\b/;
const COMPOSED = new Map();
/** 「远坂凛进入了排卵期」: câu đã dịch, chỉ còn một hai cụm ngắn giữ nguyên chữ Trung là tên riêng */
function onlyNamesLeft(raw, composed) {
  const names = composed.match(/[\u4e00-\u9fff]+(?:[·・][\u4e00-\u9fff]+)*/g) || [];
  const left = countCjk(composed);
  const done = countCjk(raw) - left;
  return names.every((name) => name.length <= 6 && raw.includes(name) && !/[我你他她它的是了不]/.test(name))
    && done >= Math.max(4, left * (new Set(names).size <= 2 ? 1 : 3));
}

/** Dịch chữ hiện trên giao diện. Kho của lời nhắc chỉ được dùng khi dịch trọn cả câu, nên lời truyện không bị dịch nửa vời */
export function viText(raw) {
  const text = viTextBase(raw);
  if (!promptTranslator || typeof text !== 'string' || text.length > MAX_COMPOSED_LENGTH || !CJK_RE.test(text)) return text;
  const cached = COMPOSED.get(raw);
  if (cached !== undefined) return cached;
  const composed = promptTranslator(raw);
  // Dòng kết quả công cụ là câu của hệ thống, chữ Trung còn lại chỉ là tên nhân vật: nhận bản dịch dù chưa hết chữ Trung
  const partial = (TOOL_LINE_RE.test(raw) || onlyNamesLeft(raw, composed)) && countCjk(composed) < countCjk(text);
  const result = CJK_RE.test(composed) && !partial ? text : composed;
  if (COMPOSED.size >= 2000) COMPOSED.clear();
  COMPOSED.set(raw, result);
  return result;
}

const SKIP_TAGS = new Set(['INPUT', 'TEXTAREA', 'CODE', 'PRE', 'SCRIPT', 'STYLE', 'NOSCRIPT']);
const TRANSLATABLE_ATTRS = ['title', 'placeholder', 'aria-label', 'data-tooltip'];

function isSkippedElement(el) {
  if (!el || el.nodeType !== 1) return false;
  if (SKIP_TAGS.has(el.tagName)) return true;
  if (el.isContentEditable) return true;
  if (el.classList?.contains('bs-bt-no-i18n')) return true;
  return false;
}

function isFormField(el) {
  return (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && !el.classList?.contains('bs-bt-no-i18n');
}

// 「标签：<b>值</b>」 được tách thành nhiều nút chữ: dịch xong thì đổi dấu câu toàn khổ và chừa khoảng trắng sau dấu hai chấm
function tidyMarks(text) {
  return CJK_RE.test(text) ? text : text.replace(/([：、；])\s*/g, (_, mark) => ({ '：': ': ', '、': ', ', '；': '; ' })[mark]).replace(/([\p{L})]):$/u, '$1: ');
}

function translateNodeTree(root) {
  if (!root) return;
  if (root.nodeType === 3) {
    const parent = root.parentElement;
    if (parent && isSkippedElement(parent)) return;
    const val = root.nodeValue;
    if (val && needsVi(val)) {
      const next = tidyMarks(viText(val));
      if (next !== val) root.nodeValue = next;
    }
    return;
  }
  if (root.nodeType !== 1) return;
  // Form fields keep their value, but the placeholder and tooltip around it are interface text.
  const skipped = isSkippedElement(root);
  if (skipped && !isFormField(root)) return;

  for (const attr of TRANSLATABLE_ATTRS) {
    const val = root.getAttribute?.(attr);
    if (val && needsVi(val)) {
      const next = viText(val);
      if (next !== val) root.setAttribute(attr, next);
    }
  }

  if (skipped) return;
  for (let child = root.firstChild; child; child = child.nextSibling) {
    translateNodeTree(child);
  }
}

let installed = false;

/**
 * Install lightweight, scoped Vietnamese DOM translator for BS BioTracker UI roots & toasts.
 * Safe to call multiple times; never touches inputs, textareas, code blocks, or story chat.
 */
export function installViLocalization() {
  if (installed || typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  installed = true;

  const UI_SELECTOR = '#bs-biotracker-settings, #bs-bt-apilog, .bs-bt-floating-sphere, .bs-bt-lineage, .bs-bt-modal, .bs-bt-tooltip';

  const sweep = () => {
    document.querySelectorAll(UI_SELECTOR).forEach((el) => translateNodeTree(el));
  };

  sweep();

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'characterData') {
        const el = m.target.parentElement;
        if (el && (el.closest(UI_SELECTOR) || el.closest('#toast-container'))) {
          translateNodeTree(m.target);
        }
      } else if (m.type === 'childList') {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1) {
            if (node.matches?.(UI_SELECTOR) || node.closest?.(UI_SELECTOR)) {
              translateNodeTree(node);
            } else if (node.closest?.('#toast-container') && String(node.textContent || '').includes('BS BioTracker')) {
              translateNodeTree(node);
            } else {
              node.querySelectorAll?.(UI_SELECTOR).forEach((el) => translateNodeTree(el));
            }
          } else if (node.nodeType === 3) {
            const parent = node.parentElement;
            if (parent && (parent.closest(UI_SELECTOR) || (parent.closest('#toast-container') && String(parent.textContent || '').includes('BS BioTracker')))) {
              translateNodeTree(node);
            }
          }
        }
      } else if (m.type === 'attributes') {
        const target = m.target;
        if (target?.nodeType === 1 && (!isSkippedElement(target) || isFormField(target)) && target.closest?.(UI_SELECTOR)) {
          const val = target.getAttribute(m.attributeName);
          if (val && needsVi(val)) {
            const next = viText(val);
            if (next !== val) target.setAttribute(m.attributeName, next);
          }
        }
      }
    }
  });

  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: TRANSLATABLE_ATTRS,
  });
}
