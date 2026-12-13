import type { FilmSliceItem } from './filmContent';

function slice(id: string, title: string, alt: string, width: number, height: number): FilmSliceItem {
  return {
    work: {
      id, title, summary: alt, provenance: 'real',
      image: { src: `./film-slices/previews/${id}.jpg`, width, height, alt },
    },
    originalSrc: `./film-slices/${id}.jpg`,
  };
}

// Keep the PDF sequence. Dimensions describe the card preview, not the full-size viewer.
export const portfolioSlices = [
  slice('stargate-camp', '残垣星门 · 荒野营地', '探索者站在篝火旁，远处的巨型圆环掩映在建筑废墟中。', 1600, 658),
  slice('stargate-case', '残垣星门 · 遗落的箱子', '斑驳的金属箱占据前景，草丛深处透出营火的暖光。', 1600, 658),
  slice('stargate-street', '残垣星门 · 街道残骸', '烧毁的车辆停在断壁前，烟尘沿着街道升起。', 1600, 658),
  slice('stargate-bridge', '残垣星门 · 断桥', '倒塌的桥梁横亘在路牌上方，火光从残骸中透出。', 1600, 658),
  slice('stargate-sketch', '残垣星门 · 设计草图', '以线稿表现营地的构图、建筑轮廓和机械细节。', 1503, 745),
  slice('stargate-light', '残垣星门 · 光影分解', '同一段公路从暗部过渡到完整光照下的废墟。', 1440, 578),
  slice('pavilion', '林隙灵亭', '密林间的石阶通向一座被白花簇拥的圆顶凉亭。', 650, 900),

  slice('throne-fireworks', '穹顶之上的永恒王座 · 烟火', '紫色夜空中，烟花在城堡尖塔上方绽开。', 1600, 651),
  slice('throne-orrery', '穹顶之上的永恒王座 · 星轨', '金色天体仪悬在蓝白尖塔和云海之间。', 1600, 651),
  slice('throne-night', '穹顶之上的永恒王座 · 夜幕', '从高处俯瞰夜色中灯火通明的云端宫殿。', 1600, 651),
  slice('throne-day', '穹顶之上的永恒王座 · 晨光', '日光穿过云层，照亮浮岛宫殿与相连的桥梁。', 1600, 651),
  slice('throne-model', '穹顶之上的永恒王座 · 建筑拆解', '蓝顶塔楼、长桥与圆形平台的三维模型视图。', 1600, 900),

  slice('sanctuary-woods', '永夜圣殿 · 林间夜色', '林木剪影间，圣殿高窗透出暖光。', 1600, 653),
  slice('sanctuary-hall', '永夜圣殿 · 长阶', '深红帷幔与烛光围绕着大厅中央的长阶。', 1600, 653),
  slice('sanctuary-tower', '永夜圣殿 · 钟楼', '暮色中，石像与树木衬托出钟楼的轮廓。', 1600, 653),
  slice('sanctuary-statues', '永夜圣殿 · 天光', '一道青色天光照亮拱廊深处的雕像和祭坛。', 1600, 653),
  slice('sanctuary-lake', '永夜圣殿 · 湖畔', '远山与树林之间的圣殿倒映在湖水中。', 1600, 653),
  slice('sanctuary-marsh', '永夜圣殿 · 暮沼', '暗绿的湿地深处，玫瑰窗泛着金光。', 1600, 653),
  slice('sanctuary-plan', '永夜圣殿 · 建筑视图', '圣殿立面与平面布局的模型对照。', 1600, 900),
  slice('sanctuary-model', '永夜圣殿 · 模型搭建', '三维编辑器中的圣殿外观与内部拱廊。', 1505, 615),
  slice('sanctuary-dusk', '永夜圣殿 · 黄昏布景', '夕阳下的圣殿与林木在场景编辑器中的布局。', 1600, 712),

  slice('wedding-wide', '喜堂 · 双人构图', '红帐下的新人并肩而坐，四幅画面展示不同的双人构图。', 416, 152),
  slice('wedding', '喜堂 · 对望', '大红喜字前，两位身着喜服的人物相视而坐。', 866, 357),
  slice('palace-tray', '宫灯 · 托盘', '灯笼与雕花屏风前，古装人物手捧托盘。', 532, 234),
  slice('palace', '宫灯 · 人物造型', '暖色殿内，金色发饰与红色衣裙的造型变化。', 686, 341),
  slice('mecha-pair', '机甲造型研究', '灰色和蓝色背景下，两种白蓝机甲的正面视图。', 888, 820),
  slice('sweep', '角色分镜 · 扫除', '蓝衣人物拿着扫帚，四帧展示不同的动作与构图。', 762, 166),
  slice('riverside', '角色分镜 · 河畔', '多格分镜描绘老人来到河边洗衣的过程。', 599, 375),
  slice('worlds', '异境 · 四景', '雨夜街头、宇航员、霓虹建筑与沙漠上空的弯月。', 1233, 305),
  slice('world-studies', '异境 · 造型与空间', '上排是蓝色机器人造型，下排是雪山间的石砌建筑。', 890, 417),

  slice('redeemer', '救赎者无畏机甲', '深蓝色重型机甲的完整材质与灯光效果。', 1600, 900),
  slice('redeemer-parts', '救赎者无畏机甲 · 结构', '白模展示机体的背部结构与局部零件。', 1600, 900),
  slice('redeemer-mesh', '救赎者无畏机甲 · 布线', '同一机体上的线框、白模与明暗分区。', 1600, 900),
  slice('redeemer-uv', '救赎者无畏机甲 · 材质', '零件的 UV 展开与不同材质通道。', 1600, 900),
  slice('armor', '帝皇铠甲 · 角色造型', '黑金铠甲的正面、侧面与背部造型。', 1600, 900),
  slice('armor-rig', '帝皇铠甲 · 动画制作', '动画编辑器中的角色控制器与头盔模型。', 1600, 900),

  slice('armor-light', '帝皇铠甲 · 聚光', '铠甲面前亮起金色光柱，两帧呈现光效的变化。', 1600, 900),
  slice('aurora', '极光剑 · 光效设计', '金属材质与发光状态的道具造型对照。', 1600, 900),
  slice('armor-glyphs', '帝皇铠甲 · 符文', '一列金色发光符文在角色面前展开。', 1600, 900),
  slice('armor-flare', '帝皇铠甲 · 金焰', '侧面近景中，金色光焰映亮铠甲边缘。', 1465, 900),

  slice('camp-identity', '去撒野 · 主视觉', '黄绿蓝色块与几何图形组成户外活动的视觉标识。', 1600, 900),
  slice('camp-posters', '去撒野 · 系列海报', '树木、动物与露营元素在不同尺寸的海报中展开。', 1600, 900),
  slice('camp-event', '去撒野 · 现场应用', '活动现场的旗帜、背景板和户外标识。', 1600, 900),
  slice('loose-notion', 'Loose Notion · 标志设计', '黑白反转的字母标志与衣架线条。', 1600, 900),
  slice('senses', '感官 · 线条', '灰色背景上，红白字母与眼、耳、口的线条相连。', 1600, 900),
  slice('senses-hands', '感官 · 手势', '三幅黑色手势剪影分别结合眼、耳、口的红白图形。', 1600, 900),
] as const;
