export type Group = {
  type: "group";
  members: string[];
};

export interface GenerationRow {
  groups: Group[];
}

export const generations: GenerationRow[] = [
  {
    groups: [{ type: "group", members: ["gohanazono"] }],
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