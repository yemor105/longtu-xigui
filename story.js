/* 龙途 I · 汐归 —— 剧本数据
 * type: title | narr | say | inner | flash | flashsay | choice | end
 * 未写 bg / char 时沿用上一个节点
 */
window.STORY = {
  title: "龙途 I · 汐归",
  subtitle: "LONG TU · THE TIDE RETURNS",
  start: "t_open",
  chapters: [
    { id: "prologue", no: "序章", name: "烬余", desc: "一场没有签成的谈判，一条记不住往事的龙。" }
  ],
  nodes: {

    t_open: {
      type: "title", ch: "序章", sub: "烬余",
      next: "n01", bg: "forest"
    },

    /* ============ 一 · 林中的醒 ============ */
    n01: { type: "narr", text: "湿冷的腐叶贴着鳞面，一片压着一片，像谁把整座森林都摁在了他身上。" , next: "n02" },
    n02: { type: "narr", text: "烬墟的意识是从一片漆黑里被拽回来的。不是醒——更像被谁从水底硬拖上岸。" , next: "n03" },
    n03: { type: "narr", text: "他先动了动尾尖，再试着张右翼。翼膜被藤蔓缠着，挣开时带落一层湿苔。" , next: "n04" },
    n04: { type: "narr", text: "四肢撑起，腐叶塌下去一大片。他抖了抖脊背，碎叶与雨珠甩成一道弧。" , next: "n05" },
    n05: { type: "inner", text: "……这里是哪儿？" , next: "n06" },
    n06: { type: "narr", text: "他试着往回推算。火？喊杀？还是某片断崖上、满天的星子？" , next: "n07" },
    n07: { type: "narr", text: "每一条线索刚浮起来就断掉，像被什么东西从根上剪断。" , next: "n08" },
    n08: { type: "narr", text: "颅骨深处像塞着一块烧红的石头，一动就疼。" , next: "n09" },
    n09: { type: "inner", text: "连自己是怎么倒下的都想不起来。" , next: "n10" },
    n10: { type: "narr", text: "然后一个名字浮了上来。" , next: "n11" },
    n11: { type: "inner", text: "白汐。" , next: "n12" },
    n12: { type: "narr", text: "痛停了半拍。" , next: "n13" },
    n13: { type: "narr", text: "他念出这个名字。喉咙里滚出的声音沙哑得像碎石磨过岩壁。" , next: "n14" },
    n14: { type: "say", who: "烬墟", text: "白汐。" , next: "n15" },
    n15: { type: "narr", text: "念了一遍，又念了一遍。仿佛只要这两个音节还在，他就还没有彻底把自己弄丢。" , next: "n16" },
    n16: { type: "inner", text: "今天是她的成年日。" , next: "n17" },
    n17: { type: "narr", text: "龙族的成年礼要在焰台受火。鳞色由浅转深，从此能独自驮住一整个元素本源。" , next: "n18" },
    n18: { type: "narr", text: "按旧俗，成年当夜，爱慕者可以献上一枚焰契——用自己的一缕焰芯，在对方鳞下刻下只属于两头龙的名字。" , next: "n19" },
    n19: { type: "inner", text: "我答应过的。" , next: "n20" },
    n20: { type: "narr", text: "答应过什么，他想不起来。只记得“答应”这两个字。硬得像石头。" , next: "n21" },
    n21: { type: "narr", text: "烬墟站起身，朝林外走。走了两步又停住——空着爪子去，不像话。", char: null, next: "c_gift" },

    /* ============ 二 · 该带什么去 ============ */
    c_gift: {
      type: "choice", prompt: "该带什么去见白汐？",
      options: [
        { text: "去火山口的赤纹岩层，衔一枚火晶", next: "g1_1", set: "gift_fire" },
        { text: "用爪在断崖的岩壁上，刻一整幅焰契纹", next: "g2_1", set: "gift_carve" },
        { text: "去河湾猎一头灰角兽，把最完整的角带回", next: "g3_1", set: "gift_hunt" }
      ]
    },
    g1_1: { type: "narr", text: "他踏着地脉的余温往高处走。赤纹火晶凝在岩缝边缘，被地底的火养了不知多少年。" , next: "g1_2" },
    g1_2: { type: "narr", text: "爪尖一碰就烫进鳞隙。他衔住最亮的那一枚，含着它飞完一整段路——怕它熄，又怕磕了它。" , next: "g1_3" },
    g1_3: { type: "narr", text: "舌头被烤得发麻。他一路没松口。", next: "go_c" },

    g2_1: { type: "narr", text: "他找到一处垂直的断崖，用爪尖一笔一笔地凿。" , next: "g2_2" },
    g2_2: { type: "narr", text: "焰契纹要在月光下才会显形。这是他从前看别的龙做过的，轮到他自己，爪尖反倒抖了。" , next: "g2_3" },
    g2_3: { type: "narr", text: "刻到最后一划时，石头崩了个口子。他低低骂了一声，把那一划重刻了三遍。", next: "go_c" },

    g3_1: { type: "narr", text: "灰角兽成群伏在河湾里饮水。烬墟没费太多力气——他不擅长等待，只擅长一瞬。" , next: "g3_2" },
    g3_2: { type: "narr", text: "角断下来的时候还是温的。血溅在白色腹鳞上，他低头舔了两下，没舔干净。" , next: "g3_3" },
    g3_3: { type: "narr", text: "他叼着那只角，觉得不太像样，又觉得只能这样了。", next: "go_c" },

    go_c: { type: "narr", text: "白桦丘。从那里能望见焰台的余烬。", bg: "cliff", next: "go_d" },
    go_d: { type: "narr", text: "他来得太早。太阳还压在山脊的另一边。", next: "n22" },

    /* ============ 三 · 等 ============ */
    n22: { type: "narr", text: "他用一口龙息在岩石上点起一圈低火——不烧草，只贴着石面跳。那是龙族的“迎火”。" , next: "n23" },
    n23: { type: "narr", text: "等。", bg: "night" , next: "n24" },
    n24: { type: "narr", text: "夜露压上翼尖的时候，焰台那边还没有动静。" , next: "n25" },
    n25: { type: "narr", text: "再等。" , next: "n26" },
    n26: { type: "narr", text: "月亮爬到树线以上。风换了方向，带来一点很淡的、烧过头的味道。" , next: "n27" },
    n27: { type: "inner", text: "她是不是记错了地方。" , next: "n28" },
    n28: { type: "narr", text: "他把爪子从石面上收回来，重新伏低身子。低火还亮着，一圈一圈地跳。" , next: "n29" },
    n29: { type: "narr", text: "然后草叶被碾开了。" , next: "n30" },
    n30: { type: "narr", text: "声音不对。不是翅风。是沉重的躯体在泥里拖着走，还有铁器刮过石头的声音——一下，一下。" , next: "n31" },
    n31: { type: "narr", text: "烬墟回过头。" , next: "n32" },
    n32: { type: "narr", text: "夜陌从林子里走出来。" , next: "n33" },
    n33: { type: "narr", text: "一身血。黑色的长毛被血糊成一缕一缕，白色的次纹浸成了暗褐，额前那枚四棱星几乎看不见了。", char: "ye" , next: "n34" },
    n34: { type: "narr", text: "羽钢长刀没有收回鞘里。刀锋拖在地上，划出一道断续的沟。" , next: "n35" },

    n35: { type: "say", who: "烬墟", text: "夜陌？", char: "jin" , next: "n36" },
    n36: { type: "narr", text: "烬墟迎上去，翼风扫断了两根低枝。" , next: "n37" },
    n37: { type: "say", who: "烬墟", text: "站住。身上这些血——是谁的？" , next: "n38" },
    n38: { type: "narr", text: "夜陌停在三步外。他抬起眼。", char: "ye" , next: "n39" },
    n39: { type: "narr", text: "那双眼睛里没有惊讶，只有一种很奇怪的东西——像是早就知道会在这里看见烬墟。" , next: "n40" },
    n40: { type: "say", who: "夜陌", text: "……你不该在这里。" , next: "n41" },
    n41: { type: "say", who: "烬墟", text: "我问你血是谁的！", char: "jin" , next: "n42" },
    n42: { type: "say", who: "夜陌", text: "你也不该记得我。", char: "ye" , next: "n43" },
    n43: { type: "narr", text: "那句话像一把钩子。" , next: "n44" },
    n44: { type: "narr", text: "有什么在烬墟脑后猛地一扯。" , next: "n45" },
    n45: { type: "narr", text: "眼前的夜、火、树线，全都翻了过去。", bg: "void" , next: "f01" },

    /* ============ 四 · 回忆：没有窗的厅 ============ */
    f01: { type: "flash", text: "铁与雾。那天的谈判厅没有窗。", char: null, bg: "hall" , next: "f02" },
    f02: { type: "flash", text: "散鳞之盟只凑得出三头能落印的龙：一头黑，一头红，一头白。" , next: "f03" },
    f03: { type: "flash", text: "人类的银椴共和国派了礼务司的人来，说要谈一部《边境游龙共处约》。" , next: "f04" },
    f04: { type: "flash", text: "条约一旦落印，银椴境内的流浪龙类便不再受猎捕。作为交换，只需要三位“象征性的配合”。" , next: "f05" },
    f05: { type: "flash", text: "夜陌那时站在最外侧，颈后的毛竖起了一小片。", char: "ye" , next: "f06" },
    f06: { type: "flash", text: "烬墟没在意。烬墟只在意白汐站在光里的样子——白鳞被窗缝漏下的一线光切开，尾梢泛着很淡的金。" , next: "f07" },
    f07: { type: "flashsay", who: "夜陌", text: "他们袖子里没有卷轴。" , next: "f08" },
    f08: { type: "flash", text: "烬墟没听懂。他从来不耐烦听这种绕弯的话。" , next: "f09" },
    f09: { type: "flash", text: "白汐回头看他，很轻地摇了一下尾尖。那是“别说话”的意思。" , next: "f10" },
    f10: { type: "flash", text: "然后脚下的砖亮了。", char: null, bg: "void" , next: "f11" },
    f11: { type: "flash", text: "驱雾阵。铁桩从砖缝里一根根弹起，符文亮成惨白，冷铁的腥味压下来，把火一寸寸摁回鳞里。" , next: "f12" },
    f12: { type: "flash", text: "缚鳞索从四角收拢。每一节链子上都刻着压制纹。" , next: "f13" },
    f13: { type: "flash", text: "烬墟的龙息撞上去，只炸开一团白汽。他第一次知道，火也会被人算准。" , next: "f14" },

    /* ============ 五 · 白塔 ============ */
    f14: { type: "flash", text: "白塔收容所。环形铁壁，冷水池，角上套着“哑环”。", bg: "facility" , next: "f15" },
    f15: { type: "flash", text: "每天有人来量他的鳞距、抽他的焰芯。记录纸沙沙地翻，像雨。" , next: "f16" },
    f16: { type: "flash", text: "夜陌被推进神经接驳室。锥形的接口刺进后颈那道鳞缝的时候，他没有叫。" , next: "f17" },
    f17: { type: "flashsay", who: "人类的声音", text: "安全总监。编号零七。" , next: "f18" },
    f18: { type: "flash", text: "后来再见到夜陌，他的眼睛是灰的。" , next: "f19" },
    f19: { type: "flash", text: "从走廊那头走过来，步子很稳，一步也不多，一步也不少。", char: "ye" , next: "f20" },
    f20: { type: "flash", text: "白汐问他话，他答。烬墟骂他，他也答。答得都对，答得都像隔着一层铁。" , next: "f21" },

    /* ============ 六 · 闸门 ============ */
    f21: { type: "flash", text: "闸门是被烬墟撞开的。铁在他肩上凹进去，他的鳞裂了三片。", char: null, bg: "escape" , next: "f22" },
    f22: { type: "flash", text: "白汐留下来断后。她站在通道中央，白鳞上全是冷光。" , next: "f23" },
    f23: { type: "flash", text: "夜陌从她背后走出来，刀已经亮着。", char: "ye" , next: "f24" },
    f24: { type: "flash", text: "烬墟喊了一声。声音被铁的回响吞掉了。" , next: "f25" },
    f25: { type: "flash", text: "刀锋穿过她胸甲下第三道鳞隙。", char: null , next: "f26" },
    f26: { type: "flashsay", who: "白汐", text: "烬墟……别看。" , next: "f27" },
    f27: { type: "flash", text: "然后她做了最后一件事。" , next: "f28" },
    f28: { type: "flash", text: "她把焰契倒过来用了。本该献给爱人的东西，被她整个灌进了烬墟的身体。" , next: "f29" },
    f29: { type: "flash", text: "那不是祝福。是一道命令——活下去。" , next: "f30" },
    f30: { type: "flash", text: "欲望与火一起烧穿了烬墟的颅骨。他撞碎铁壁，也撞碎了记忆。", bg: "void" , next: "f31" },
    f31: { type: "flash", text: "撞碎了自己。" , next: "n46" },

    /* ============ 七 · 现在 ============ */
    n46: { type: "narr", text: "烬墟的瞳孔缩成一条竖线。", bg: "night", char: "jin" , next: "n47" },
    n47: { type: "narr", text: "夜风穿过他张开的翼膜，冷得像铁。" , next: "n48" },
    n48: { type: "say", who: "烬墟", text: "……是你杀了白汐。" , next: "n49" },
    n49: { type: "say", who: "夜陌", text: "是我。", char: "ye" , next: "n50" },
    n50: { type: "narr", text: "没有辩解。答得太快，快得像早就等着这一句。" , next: "n51" },
    n51: { type: "say", who: "夜陌", text: "所以我来了。" , next: "n52" },
    n52: { type: "say", who: "烬墟", text: "来送死？", char: "jin" , next: "n53" },
    n53: { type: "say", who: "夜陌", text: "接驳器还在响。他们在叫我带你回去。", char: "ye" , next: "n54" },
    n54: { type: "narr", text: "他抬了抬刀。刀背上映着那圈低火。" , next: "n55" },
    n55: { type: "say", who: "夜陌", text: "但我先想问你一件事。" , next: "n56" },
    n56: { type: "say", who: "夜陌", text: "你还记得她最后说了什么吗。" , next: "c_last" },

    c_last: {
      type: "choice", prompt: "烬墟张了张喙，又合上。",
      options: [
        { text: "“记得。她让我别看。她让我活下去。”", next: "b1_1", set: "last=remember" },
        { text: "“我什么都不记得。我只记得你刀上的血。”", next: "b2_1", set: "last=blood" },
        { text: "不说话，让龙息从齿缝里漏出来。", next: "b3_1", set: "last=silent" }
      ]
    },

    b1_1: { type: "say", who: "烬墟", text: "记得。她让我别看。她让我活下去。", char: "jin" , next: "b1_2" },
    b1_2: { type: "narr", text: "夜陌的耳朵动了动。那层盖在眼睛上的灰，好像裂了一道缝。" , next: "b1_3" },
    b1_3: { type: "say", who: "夜陌", text: "……那就好。", char: "ye" , next: "b1_4" },
    b1_4: { type: "narr", text: "声音低得几乎听不见。低到不像一个要来杀人的人。", next: "fight" },

    b2_1: { type: "say", who: "烬墟", text: "我什么都不记得。我只记得你刀上的血。", char: "jin" , next: "b2_2" },
    b2_2: { type: "narr", text: "夜陌没有反驳。他只是把刀尖从泥里抬起来，抖掉上面一层土。" , next: "b2_3" },
    b2_3: { type: "say", who: "夜陌", text: "很好。那就别怪我。", char: "ye" , next: "b2_4" },
    b2_4: { type: "narr", text: "四棱星在他额上亮了一下，又暗下去。", next: "fight" },

    b3_1: { type: "narr", text: "烬墟没出声。赤红的火从齿缝里漏出来，在黑夜里烫出一条细线。", char: "jin" , next: "b3_2" },
    b3_2: { type: "say", who: "夜陌", text: "不说话。你还是老样子。", char: "ye" , next: "b3_3" },
    b3_3: { type: "narr", text: "夜陌的语气很平，平得让人想咬断他一根角。", next: "fight" },

    fight: { type: "narr", text: "夜陌退了一步，刀尖垂到地面。", char: "ye" , next: "fight2" },
    fight2: { type: "narr", text: "额前那枚四棱星重新亮起来——不是金色，是一种更冷的光。" , next: "fight3" },
    fight3: { type: "narr", text: "接驳器在他后颈下方发出细小的蜂鸣。一声，一声，像谁在很远的地方数数。" , next: "fight4" },
    fight4: { type: "narr", text: "烬墟伏低身体。", char: "jin" , next: "fight5" },
    fight5: { type: "narr", text: "脊背上的鳞一片接一片炸开，赤红从颈后一路烧到尾尖，白色的腹鳞翻出细密的光。" , next: "fight6" },
    fight6: { type: "narr", text: "冷风灌进他的翼膜。他讨厌这种冷。" , next: "fight7" },
    fight7: { type: "narr", text: "两条龙之间，只剩一片枯叶落地的距离。", char: null, next: "end_prologue" },

    end_prologue: {
      type: "end", ch: "序章 · 烬余", line: "—— 章末 ——",
      text: "两条龙的第一次交手，还没有落下第一爪。",
      note: "本作为序章试玩版，后续章节将持续更新。",
      next: null
    }
  }
};

/* 龙谱档案 */
window.CODEX = [
  {
    id: "ye", name: "夜陌", alias: "黑龙", color: "ye", locked: false,
    rows: [
      ["年龄", "460"], ["性别", "雄性"], ["种族", "龙（异种龙）"],
      ["出身", "中原沃野"],
      ["外貌", "全身覆毛，主体为黑，白色次之，伴有少许金黄花纹点缀，额头处有四棱星图案"],
      ["随身", "羽钢长刀"],
      ["外在", "沉着冷静，给人一种可靠的感觉"],
      ["本心", "心思细腻，善于观察"],
      ["习惯", "喜欢毛茸茸的东西"],
      ["创伤", "被背叛"],
      ["战法", "冷静分析，寻找破绽，以最优解击败敌人"],
      ["天赋", "全属性精通"],
      ["弱点", "魔力消耗量大，极易透支；无克制环境"]
    ]
  },
  {
    id: "jin", name: "烬墟", alias: "火龙", color: "jin", locked: false,
    rows: [
      ["年龄", "430"], ["性别", "雄性"], ["种族", "火龙"],
      ["出身", "中原沃野"],
      ["外貌", "一条红色火龙，主体红，自下颚至尾尖的鳞片为白色，并伴有金色箭形花纹"],
      ["随身", "暂无"],
      ["外在", "缺乏耐心，暴躁"],
      ["本心", "会观察，但缺乏耐心，容易暴躁"],
      ["软肋", "白汐"],
      ["创伤", "白汐的死亡"],
      ["战法", "迅速，偏好短时间解决战斗"],
      ["天赋", "火元素精通"],
      ["弱点", "低温寒冷环境"]
    ]
  },
  {
    id: "bai", name: "白汐", alias: "白龙", color: "bai", locked: false,
    rows: [
      ["年龄", "199"], ["性别", "雌性"], ["种族", "冰龙"],
      ["出身", "北境冰原"],
      ["外貌", "纯白色冰龙，角和翅膀带有渐变色淡蓝，异瞳，左蓝右白，下颚为淡蓝色"],
      ["随身", "暂无"],
      ["外在", "温柔体贴"],
      ["本心", "开朗温柔"],
      ["软肋", "同伴"],
      ["创伤", "无"],
      ["战法", "优先控制敌方，再伺机而动"],
      ["天赋", "水元素精通、冰元素精通"],
      ["弱点", "无"]
    ]
  }
];
