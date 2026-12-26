import {blank,type Card} from './share';
import {templates} from './templates';

export interface StudioDraft{card:Card;upload:string;colors:Record<number,string>}
export const newDraft=():StudioDraft=>({card:{...blank},upload:'',colors:{}});
export function selectDesign(draft:StudioDraft,design:number):StudioDraft{
  if(!templates[design])return draft;
  const current=templates[draft.card.design]??templates[0];
  const colors={...draft.colors,[draft.card.design]:draft.card.color||current.defaultColor};
  return {...draft,colors,card:{...draft.card,design,color:colors[design]||templates[design].defaultColor}};
}
