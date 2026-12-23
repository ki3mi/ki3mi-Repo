import { dictionaries, type Lang } from "./index";

export function pageMeta(lang: Lang) {
  const { title, description } = dictionaries[lang].meta;
  return [{ title }, { name: "description", content: description }];
}
