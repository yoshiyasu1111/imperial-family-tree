export type Group = {
  type: "group";
  members: string[];
};

export interface GenerationRow {
  groups: Group[];
}

export const generations: GenerationRow[] = [
  {
    groups: [{ type: "group", members: ["jinmu"] }],
  },
  {
    groups: [{ type: "group", members: ["suizei"] }],
  },
  {
    groups: [{ type: "group", members: ["annei"] }],
  },
  {
    groups: [{ type: "group", members: ["itoku"] }],
  },
  {
    groups: [{ type: "group", members: ["kousyou"] }],
  },
  {
    groups: [{ type: "group", members: ["kouan"] }],
  },
  {
    groups: [{ type: "group", members: ["kourei"] }],
  },
  {
    groups: [{ type: "group", members: ["kougen"] }],
  },
  {
    groups: [{ type: "group", members: ["kaika"] }],
  },
  {
    groups: [{ type: "group", members: ["sujin"] }],
  },
  {
    groups: [{ type: "group", members: ["suinin"] }],
  },
  {
    groups: [{ type: "group", members: ["keikou"] }],
  },
  {
    groups: [{ type: "group", members: ["yamatotakeru", "seimu"] }],
  },
  {
    groups: [{ type: "group", members: ["chuai"] }],
  },
  {
    groups: [{ type: "group", members: ["oujin"] }],
  },
  {
    groups: [
      { type: "group", members: ["nintoku"] },
      { type: "group", members: ["wakanukefutamata"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["richu", "hanzei", "ingyou"] },
      { type: "group", members: ["oohodo"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["ichinohenooshiha"] },
      { type: "group", members: ["ankou", "yuuryaku"] },
      { type: "group", members: ["oi"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["ninken", "kenzou"] },
      { type: "group", members: ["seinei"] },
      { type: "group", members: ["hikoushi"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["buretsu"] },
      { type: "group", members: ["keitai"] },
    ],
  },
  {
    groups: [{ type: "group", members: ["ankan", "senka", "kinmei"] }],
  },
  {
    groups: [{ type: "group", members: ["bidatsu", "youmei", "suiko", "susyun"] }],
  },
  {
    groups: [{ type: "group", members: ["oshisakahikohito"] }],
  },
  {
    groups: [
      { type: "group", members: ["jomei"] },
      { type: "group", members: ["tinunoookimi"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["tenji"] },
      { type: "group", members: ["tenmu"] },
      { type: "group", members: ["kougyoku", "saimei", "koutoku"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["koubun", "jitou", "genmei", "shikinomiko"] },
      { type: "group", members: ["kusakabenomiko", "tonerishinnou"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["kadononoou"] },
      { type: "group", members: ["kounin"] },
      { type: "group", members: ["gensyou", "monmu", "junnin"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["kanmu"] },
      { type: "group", members: ["syoumu"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["heizei"] },
      { type: "group", members: ["saga"] },
      { type: "group", members: ["junwa"] },
      { type: "group", members: ["kenkou", "syoutoku"] }
    ],
  },
  {
    groups: [{ type: "group", members: ["ninmyou"] }],
  },
  {
    groups: [
      { type: "group", members: ["montoku"] },
      { type: "group", members: ["koukou"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["seiwa"] },
      { type: "group", members: ["uda"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["youzei"] },
      { type: "group", members: ["daigo"] },
    ],
  },
  {
    groups: [{ type: "group", members: ["suzaku", "murakami"] }],
  },
  {
    groups: [
      { type: "group", members: ["reizei"] },
      { type: "group", members: ["enyu"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["kazan", "sanjou"] },
      { type: "group", members: ["ichijou"] },
    ],
  },
  {
    groups: [{ type: "group", members: ["goichijou", "gosuzaku"] }],
  },
  {
    groups: [{ type: "group", members: ["goreizei", "gosanjou"] }],
  },
  {
    groups: [{ type: "group", members: ["shirakawa"] }],
  },
  {
    groups: [{ type: "group", members: ["horikawa"] }],
  },
  {
    groups: [{ type: "group", members: ["toba"] }],
  },
  {
    groups: [
      { type: "group", members: ["sutoku"] },
      { type: "group", members: ["goshirakawa"] },
      { type: "group", members: ["konoe"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["nijou"] },
      { type: "group", members: ["takakura"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["rokujou"] },
      { type: "group", members: ["morisada", "antoku", "gotoba"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["gohorikawa"] },
      { type: "group", members: ["tsuchimikado", "juntoku"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["shijou"] },
      { type: "group", members: ["gosaga"] },
      { type: "group", members: ["chukyou"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["gofukakusa"] },
      { type: "group", members: ["kameyama"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["fushimi"] },
      { type: "group", members: ["gouda"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["gofushimi", "hanazono"] },
      { type: "group", members: ["gonijou", "godaigo"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["kougon", "koumyou"] },
      { type: "group", members: ["gomurakami"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["sukou", "gokougon"] },
      { type: "group", members: ["choukei", "gokameyama"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["yoshihito", "goenyu"] },
      { type: "group", members: ["tsuneatsu"] }
    ],
  },
  {
    groups: [{ type: "group", members: ["sadahusa", "gokomatsu"] }],
  },
  {
    groups: [{ type: "group", members: ["gohanazono", "shoukou"] }],
  },
  {
    groups: [{ type: "group", members: ["gotsuchimikado"] }],
  },
  {
    groups: [{ type: "group", members: ["gokashiwabara"] }],
  },
  {
    groups: [{ type: "group", members: ["gonara"] }],
  },
  {
    groups: [{ type: "group", members: ["oogimachi"] }],
  },
  {
    groups: [{ type: "group", members: ["goyouzei"] }],
  },
  {
    groups: [{ type: "group", members: ["gomizunoo"] }],
  },
  {
    groups: [
      { type: "group", members: ["meisyou", "gokoumyou", "gosai", "reigen"] },
    ],
  },
  {
    groups: [{ type: "group", members: ["higashiyama"] }],
  },
  {
    groups: [
      { type: "group", members: ["nakamikado"] },
      { type: "group", members: ["naohito-shinnou"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["sakuramachi"] },
      { type: "group", members: ["sukehito-shinnou"] }
    ],
  },
  {
    groups: [
      { type: "group", members: ["momozono", "gosakuramachi"] },
      { type: "group", members: ["koukaku"] },
    ],
  },
  {
    groups: [  
      { type: "group", members: ["gomomozono"] },
      { type: "group", members: ["ninkou"] }
    ],
  },
  {
    groups: [{ type: "group", members: ["komei"] }],
  },
  {
    groups: [{ type: "group", members: ["meiji"] }],
  },
  {
    groups: [{ type: "group", members: ["taisho"] }],
  },
  {
    groups: [{ type: "group", members: ["showa"] }],
  },
  {
    groups: [{ type: "group", members: ["akihito"] }],
  },
  {
    groups: [
      { type: "group", members: ["naruhito"] },
      { type: "group", members: ["fumihito"] },
    ],
  },
  {
    groups: [
      { type: "group", members: ["aiko"] },
      { type: "group", members: ["mako", "kako", "hisahito"] },
    ],
  },
];

// 親のID（天皇個人）から子のカードへ線を引く
export const links: { parent: string; children: string[] }[] = [
  { parent: "p-jinmu", children: ["p-suizei"] },
  { parent: "p-suizei", children: ["p-annei"] },
  { parent: "p-annei", children: ["p-itoku"] },
  { parent: "p-itoku", children: ["p-kousyou"] },
  { parent: "p-kousyou", children: ["p-kouan"] },
  { parent: "p-kouan", children: ["p-kourei"] },
  { parent: "p-kourei", children: ["p-kougen"] },
  { parent: "p-kougen", children: ["p-kaika"] },
  { parent: "p-kaika", children: ["p-sujin"] },
  { parent: "p-sujin", children: ["p-suinin"] },
  { parent: "p-suinin", children: ["p-keikou"] },
  { parent: "p-keikou", children: ["p-yamatotakeru", "p-seimu"] },
  { parent: "p-yamatotakeru", children: ["p-chuai"] },
  { parent: "p-chuai", children: ["p-oujin"] },
  { parent: "p-oujin", children: ["p-nintoku", "p-wakanukefutamata"] },
  { parent: "p-nintoku", children: ["p-richu", "p-hanzei", "p-ingyou"] },
  { parent: "p-ingyou", children: ["p-ankou", "p-yuuryaku"] },
  { parent: "p-yuuryaku", children: ["p-seinei"] },
  { parent: "p-richu", children: ["p-ichinohenooshiha"] },
  { parent: "p-ichinohenooshiha", children: ["p-ninken", "p-kenzou"] },
  { parent: "p-ninken", children: ["p-buretsu"] },
  { parent: "p-wakanukefutamata", children: ["p-oohodo"] },
  { parent: "p-oohodo", children: ["p-oi"] },
  { parent: "p-oi", children: ["p-hikoushi"] },
  { parent: "p-hikoushi", children: ["p-keitai"] },
  { parent: "p-keitai", children: ["p-ankan", "p-senka", "p-kinmei"] },
  { parent: "p-kinmei", children: ["p-bidatsu", "p-youmei", "p-suiko", "p-susyun"] },
  { parent: "p-bidatsu", children: ["p-oshisakahikohito"] },
  { parent: "p-tinunoookimi", children: ["p-kougyoku", "p-saimei", "p-koutoku"] },
  { parent: "p-oshisakahikohito", children: ["p-jomei", "p-tinunoookimi"] },
  { parent: "p-tenmu", children: ["p-kusakabenomiko", "p-tonerishinnou"] },
  { parent: "p-tonerishinnou", children: ["p-junnin"] },
  { parent: "p-kusakabenomiko", children: ["p-gensyou", "p-monmu"] },
  { parent: "p-monmu", children: ["p-syoumu"] },
  { parent: "p-syoumu", children: ["p-kenkou", "p-syoutoku"] },
  { parent: "p-jomei", children: ["p-tenji", "p-tenmu"] },
  { parent: "p-tenji", children: ["p-jitou", "p-genmei", "p-koubun", "p-shikinomiko"] },
  { parent: "p-koubun", children: ["p-kadononoou"] },
  { parent: "p-shikinomiko", children: ["p-kounin"] },
  { parent: "p-kounin", children: ["p-kanmu"] },
  { parent: "p-kanmu", children: ["p-heizei", "p-saga", "p-junwa"] },
  { parent: "p-saga", children: ["p-ninmyou"] },
  { parent: "p-ninmyou", children: ["p-montoku", "p-koukou"] },
  { parent: "p-montoku", children: ["p-seiwa"] },
  { parent: "p-seiwa", children: ["p-youzei"] },
  { parent: "p-koukou", children: ["p-uda"] },
  { parent: "p-uda", children: ["p-daigo"] },
  { parent: "p-daigo", children: ["p-suzaku", "p-murakami"] },
  { parent: "p-reizei", children: ["p-kazan", "p-sanjou"] },
  { parent: "p-murakami", children: ["p-reizei", "p-enyu"] },
  { parent: "p-enyu", children: ["p-ichijou"] },
  { parent: "p-ichijou", children: ["p-goichijou", "p-gosuzaku"] },
  { parent: "p-gosuzaku", children: ["p-gosanjou", "p-goreizei"] },
  { parent: "p-gosanjou", children: ["p-shirakawa"] },
  { parent: "p-shirakawa", children: ["p-horikawa"] },
  { parent: "p-horikawa", children: ["p-toba"] },
  { parent: "p-toba", children: ["p-goshirakawa", "p-sutoku", "p-konoe"] },
  { parent: "p-goshirakawa", children: ["p-takakura", "p-nijou"] },
  { parent: "p-nijou", children: ["p-rokujou"] },
  { parent: "p-takakura", children: ["p-antoku", "p-morisada", "p-gotoba"] },
  { parent: "p-gotoba", children: ["p-tsuchimikado", "p-juntoku"] },
  { parent: "p-juntoku", children: ["p-chukyou"] },
  { parent: "p-tsuchimikado", children: ["p-gosaga"] },
  { parent: "p-morisada", children: ["p-gohorikawa"] },
  { parent: "p-gohorikawa", children: ["p-shijou"] },
  { parent: "p-gosaga", children: ["p-gofukakusa", "p-kameyama"] },
  { parent: "p-kameyama", children: ["p-gouda"] },
  { parent: "p-gouda", children: ["p-gonijou", "p-godaigo"] },
  { parent: "p-godaigo", children: ["p-gomurakami"] },
  { parent: "p-gomurakami", children: ["p-choukei", "p-gokameyama"] },
  { parent: "p-gokameyama", children: ["p-tsuneatsu"] },
  { parent: "p-gofukakusa", children: ["p-fushimi"] },
  { parent: "p-fushimi", children: ["p-gofushimi", "p-hanazono"] },
  { parent: "p-gofushimi", children: ["p-kougon", "p-koumyou"] },
  { parent: "p-kougon", children: ["p-sukou", "p-gokougon"] },
  { parent: "p-gokomatsu", children: ["p-shoukou"] },
  { parent: "p-goenyu", children: ["p-gokomatsu"] },
  { parent: "p-gokougon", children: ["p-goenyu"] },
  { parent: "p-sukou", children: ["p-yoshihito"] },
  { parent: "p-yoshihito", children: ["p-sadahusa"] },
  { parent: "p-sadahusa", children: ["p-gohanazono"] },
  { parent: "p-gohanazono", children: ["p-gotsuchimikado"] },
  { parent: "p-gotsuchimikado", children: ["p-gokashiwabara"] },
  { parent: "p-gokashiwabara", children: ["p-gonara"] },
  { parent: "p-gonara", children: ["p-oogimachi"] },
  { parent: "p-oogimachi", children: ["p-goyouzei"] },
  { parent: "p-goyouzei", children: ["p-gomizunoo"] },
  { parent: "p-gomizunoo", children: ["p-meisyou", "p-gokoumyou", "p-gosai", "p-reigen"] },
  { parent: "p-reigen", children: ["p-higashiyama"] },
  { parent: "p-momozono", children: ["p-gomomozono"] },
  { parent: "p-sakuramachi", children: ["p-gosakuramachi", "p-momozono"] },
  { parent: "p-nakamikado", children: ["p-sakuramachi"] },
  { parent: "p-higashiyama", children: ["p-nakamikado", "p-naohito-shinnou"] },
  { parent: "p-naohito-shinnou", children: ["p-sukehito-shinnou"] },
  { parent: "p-sukehito-shinnou", children: ["p-koukaku"] },
  { parent: "p-koukaku", children: ["p-ninkou"] },
  { parent: "p-ninkou", children: ["p-komei"] },
  { parent: "p-komei", children: ["p-meiji"] },
  { parent: "p-meiji", children: ["p-taisho"] },
  { parent: "p-taisho", children: ["p-showa"] },
  { parent: "p-showa", children: ["p-akihito"] },
  { parent: "p-akihito", children: ["p-naruhito", "p-fumihito"] },
  { parent: "p-naruhito", children: ["p-aiko"] },
  { parent: "p-fumihito", children: ["p-mako", "p-kako", "p-hisahito"] },
];