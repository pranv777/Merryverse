import {blank,type Card} from './share';
import {templates} from './templates';
import {wishes,defaultWish,initialChristmasWish,type Occasion} from './occasions';

export interface StudioDraft{card:Card;upload:string;colors:Record<number,string>}
export const newDraft=():StudioDraft=>({card:{...blank},upload:'',colors:{}});
export function selectOccasion(draft:StudioDraft,occasion:Occasion):StudioDraft{
  const suggested=[initialChristmasWish,...Object.values(wishes).flat()].includes(draft.card.msg);
  return {...draft,card:{...draft.card,occasion,msg:suggested?defaultWish(occasion):draft.card.msg}};
}
export function selectDesign(draft:StudioDraft,design:number):StudioDraft{
  if(!templates[design])return draft;
  const current=templates[draft.card.design]??templates[0];
  const colors={...draft.colors,[draft.card.design]:draft.card.color||current.defaultColor};
  return {...draft,colors,card:{...draft.card,design,color:colors[design]||templates[design].defaultColor}};
}
