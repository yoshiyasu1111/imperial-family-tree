import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

const people = defineCollection({
  loader: file("src/data/people.json"),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    kana: z.string().optional(),
    gender: z.enum(["male", "female"]),
    // 天皇としての代数（例：122）。表示専用の別枠として持たせる。
    ordinal: z.number().optional(),
    birth: z.number().optional(),
    death: z.number().optional(),
    reigning: z.boolean().optional(),
    reignLabel: z.string().optional(),
    // 系図上の「夫婦（婚姻）」とは別に、血縁上の生母が異なる場合の注記。
    // 例：明治天皇の正式な母は英照皇太后（嫡母）だが、実際の生母は
    // 権典侍・中山慶子。中山慶子自身は系図のノードとしては登場させず、
    // 注記としてカードに一行添えるだけに留める。
    birthMother: z.string().optional(),
    tag: z
      .object({
        text: z.string(),
        variant: z.enum(["heir", "left"]).optional(),
      })
      .optional(),
  }),
});

export const collections = { people };
