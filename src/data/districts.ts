export interface District {
  id: string;
  name: string;
  description: string;
}

export const districts: District[] = [
  { id: "dongcheng", name: "东城区", description: "皇城根下，古韵悠长，故宫御花园和中山公园是赏花胜地" },
  { id: "xicheng", name: "西城区", description: "什刹海畔，北海白塔，法源寺丁香和北海荷花闻名遐迩" },
  { id: "chaoyang", name: "朝阳区", description: "奥森花海，朝阳公园，城市绿肺中的花卉天堂" },
  { id: "haidian", name: "海淀区", description: "西山脚下，名校荟萃，颐和园和植物园是赏花首选" },
  { id: "fengtai", name: "丰台区", description: "花乡之地，花卉产业历史悠久，世界花卉大观园坐落于此" },
  { id: "shijingshan", name: "石景山区", description: "永定河畔，模式口古街，城市西部的绿色花园" },
  { id: "tongzhou", name: "通州区", description: "城市副中心，大运河畔，绿心公园花开四季" },
  { id: "shunyi", name: "顺义区", description: "潮白河畔，鲜花港畔，国际鲜花港是赏花新地标" },
  { id: "fangshan", name: "房山区", description: "周口店旁，十渡山水间，葵花海和红叶是秋日胜景" },
  { id: "daxing", name: "大兴区", description: "南海子畔，新国门下，半壁店粉黛和向日葵花海闻名" },
  { id: "changping", name: "昌平区", description: "居庸关旁，十三陵畔，关沟花海和苹果花是春日胜景" },
  { id: "mentougou", name: "门头沟区", description: "妙峰山下，永定河畔，玫瑰和红叶是山区特色" },
  { id: "pinggu", name: "平谷区", description: "桃花海天下闻名，22万亩桃林是北京春季最壮观的花海" },
  { id: "huairou", name: "怀柔区", description: "慕田峪旁，雁栖湖畔，山花烂漫是长城脚下的风景" },
  { id: "miyun", name: "密云区", description: "密云水库旁，古北水镇间，山区野花和杏花别有风韵" },
  { id: "yanqing", name: "延庆区", description: "八达岭下，妫水河畔，世园公园是花卉博览的永久胜地" }
];
