export type Group = {
  type: "group";
  members: string[];
};

export interface GenerationRow {
  groups: Group[];
}

export const generations: GenerationRow[] = [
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