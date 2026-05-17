const fs = require('fs');
let content = fs.readFileSync('src/data/flowers.ts', 'utf8');

const originalUrls = [
  `https://upload.wikimedia.org/wikipedia/commons/2/22/Chimonanthus_Praecox%2C_Xi%27an_city%2C_China.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/1/18/Pink_Prunus_mume_flowers.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/3/3b/Jasminum_nudiflorum_kz04.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/6/62/Yulan_1.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/d/d7/Prunus_persica_flower_02.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/6/6f/Forsythia_suspensa_SZ3.png`,
  `https://upload.wikimedia.org/wikipedia/commons/e/e2/2020-04-07_Prunus_%C3%97_yedoensis_Tambasasayama%2CHyogo%28%E4%B8%B9%E6%B3%A2%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%AF%A0%E5%B1%B1%E5%B7%9D%E3%81%AE%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E%29DSCF2986%E2%98%86%E5%BD%A1.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/5/5e/Malus_spectabilis_-_Riversii_-_River%27s_crabaple.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/d/df/SyringaOblata.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/c/cf/%E6%B4%9B%E9%98%B3%E7%89%A1%E4%B8%B9.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/9/9e/%D7%A6%D7%91%D7%A2%D7%95%D7%A0%D7%99%D7%9D.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/5/5e/Malus_spectabilis_-_Riversii_-_River%27s_crabaple.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/7/7a/Chinesischer_Blauregen_Detail_Bl%C3%BCtentraube.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/b/be/Lactiflora1b.UME.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/2/2a/Rosa_chinensis.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/4/40/2020-05-20_08_05_42_Multiflora_Rose_flowers_along_a_walking_path_within_Horsepen_Run_Stream_Valley_Park_in_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/d/d8/Iris_tectorum_01.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/e/ed/Sacred_lotus_Nelumbo_nucifera.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/d/de/20170105_155032-EFFECTS.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/3/3d/Albizia_julibrissin4.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/8/88/Nymphaea_spp.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/c/cf/LagerstroemiaIndica3.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/2/22/HemerocallisFulva1UME.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/9/98/Hibiscus_Syriacus.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/7/7a/CampsisGrandiflora.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/1/18/Osmanthus_heterophyllus-hangzhou.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/7/75/C%C3%BAc_m%C3%A2m_x%C3%B4i_-_b%C3%ADch_ph%C6%B0%C6%A1ng_%C4%91%C3%A0o.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/b/b3/Cluster_amaryllis_close-up.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/d/d6/Muhlenbergia_capillaris_001.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/e/e9/Camellia_japonica_NBG.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/b/b7/Narcissus_Tazetta_Var_Chinensis_%E6%97%A5%E6%9C%AC%E6%B0%B4%E4%BB%99_%28131230379%29.jpeg`,
  `https://upload.wikimedia.org/wikipedia/commons/e/e0/GINKGOBAUM-2.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/7/75/Cotinus_coggygria5.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/a/a5/%E7%B4%AB%E8%89%B2%E7%B9%A1%E7%90%83%E8%8A%B1.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/d/d1/Gardenia_jasminoides1MTFL.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/4/4d/Mentha_spicata-IMG_6186.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/5/55/Carapitaia_%28nome_prov._de_origem_tupi%29%2C_Zephyranthes_candida_02.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/7/77/Euphorbia_Milii_flowers.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/6/6e/Zinnienbl%C3%BCte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/b/b4/Eberndorf_K%C3%B6cking_Sonnenblumenfeld_Biohof_Tomic_18072014_0792.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/9/95/Primula_malacoides3.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/2/21/Hibiscus_Brilliant.jpg`,
  `https://upload.wikimedia.org/wikipedia/commons/3/3d/Rosa_rugosa_Tokyo.JPG`,
  `https://upload.wikimedia.org/wikipedia/commons/f/f1/Apricot_blossom_detail1.jpg`,
];

const lines = content.split('\n');
let urlIndex = 0;
let fixed = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('image:') && line.includes('upload.wikimedia.org') && !line.includes('/thumb/')) {
    if (urlIndex < originalUrls.length) {
      lines[i] = '    image: `' + originalUrls[urlIndex] + '`,';
      urlIndex++;
      fixed++;
    }
  }
}

content = lines.join('\n');
fs.writeFileSync('src/data/flowers.ts', content);
console.log('Fixed', fixed, 'URLs out of', originalUrls.length);
