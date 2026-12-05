// Emergency numbers: the number to call for an ambulance in each country or
// region, for the table behind "Numbers in other countries". Each language's
// short list for the home page and the red boxes is in the page's texts
// (sosNumbers). Checked on 2026-12-05 against government pages and lists of
// emergency numbers; where a country has a general number and an ambulance
// line, both are given. Uses riskText from risk-check.js.

var EMERGENCY_COUNTRIES = [
  {number: '120', name: riskText('China (mainland)', 'China (continental)', 'Chine (continentale)', 'Китай (материковый)', 'الصين (البر الرئيسي)', '中国内地')},
  {number: '999', name: riskText('Hong Kong', 'Hong Kong', 'Hong Kong', 'Гонконг', 'هونغ كونغ', '香港')},
  {number: '999', name: riskText('Macau', 'Macao', 'Macao', 'Макао', 'ماكاو', '澳门')},
  {number: '119', name: riskText('Taiwan', 'Taiwán', 'Taïwan', 'Тайвань', 'تايوان', '台湾')},
  {number: '911', name: riskText('United States', 'Estados Unidos', 'États-Unis', 'США', 'الولايات المتحدة', '美国')},
  {number: '911', name: riskText('Canada', 'Canadá', 'Canada', 'Канада', 'كندا', '加拿大')},
  {number: '911', name: riskText('Mexico', 'México', 'Mexique', 'Мексика', 'المكسيك', '墨西哥')},
  {number: '107', name: riskText('Argentina', 'Argentina', 'Argentine', 'Аргентина', 'الأرجنتين', '阿根廷')},
  {number: '131', name: riskText('Chile', 'Chile', 'Chili', 'Чили', 'تشيلي', '智利')},
  {number: '123', name: riskText('Colombia', 'Colombia', 'Colombie', 'Колумбия', 'كولومبيا', '哥伦比亚')},
  {number: '999 / 112', name: riskText('United Kingdom', 'Reino Unido', 'Royaume-Uni', 'Великобритания', 'المملكة المتحدة', '英国')},
  {number: '112', name: riskText('European Union (every country)', 'Unión Europea (todos los países)', 'Union européenne (tous les pays)', 'Евросоюз (все страны)', 'الاتحاد الأوروبي (كل الدول)', '欧盟各国')},
  {number: '15 / 112', name: riskText('France', 'Francia', 'France', 'Франция', 'فرنسا', '法国')},
  {number: '112', name: riskText('Spain', 'España', 'Espagne', 'Испания', 'إسبانيا', '西班牙')},
  {number: '103 / 112', name: riskText('Russia', 'Rusia', 'Russie', 'Россия', 'روسيا', '俄罗斯')},
  {number: '997', name: riskText('Saudi Arabia', 'Arabia Saudí', 'Arabie saoudite', 'Саудовская Аравия', 'السعودية', '沙特阿拉伯')},
  {number: '998', name: riskText('United Arab Emirates', 'Emiratos Árabes Unidos', 'Émirats arabes unis', 'ОАЭ', 'الإمارات', '阿联酋')},
  {number: '123', name: riskText('Egypt', 'Egipto', 'Égypte', 'Египет', 'مصر', '埃及')},
  {number: '112 / 108', name: riskText('India', 'India', 'Inde', 'Индия', 'الهند', '印度')},
  {number: '119', name: riskText('Japan', 'Japón', 'Japon', 'Япония', 'اليابان', '日本')},
  {number: '119', name: riskText('South Korea', 'Corea del Sur', 'Corée du Sud', 'Южная Корея', 'كوريا الجنوبية', '韩国')},
  {number: '995', name: riskText('Singapore', 'Singapur', 'Singapour', 'Сингапур', 'سنغافورة', '新加坡')},
  {number: '000', name: riskText('Australia', 'Australia', 'Australie', 'Австралия', 'أستراليا', '澳大利亚')}
];
