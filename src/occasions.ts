export type Occasion='christmas'|'new-year'|'both';
export const occasions:{value:Occasion;label:string;greeting:string}[]=[
  {value:'christmas',label:'Christmas',greeting:'Merry Christmas'},
  {value:'new-year',label:'New Year',greeting:'Happy New Year'},
  {value:'both',label:'Both',greeting:'Merry Christmas & Happy New Year'},
];
export const occasionOf=(value:unknown):Occasion=>value==='new-year'||value==='both'?value:'christmas';
export const wishes:Record<Occasion,string[]>={
  christmas:[
    'Merry Christmas! Hope you get the biggest slice of plum cake.',
    'Wishing you a Christmas full of good food and well-earned rest.',
    'Grateful to have you in my life. Merry Christmas!',
    'Sending you a little Christmas cheer from Fort Kochi.',
    'Hope your Christmas is as fun as our catch-ups.',
    'Merry Christmas! Save some cake for our next visit.',
    'Christmas always brings back happy memories with you.',
    'Wishing you good health, happy days, and plenty to celebrate.',
  ],
  'new-year':[
    'Wishing you a happy, healthy year ahead!',
    'Here’s to more laughs and good memories with you this year.',
    'Happy New Year! Hope this year brings you plenty to smile about.',
    'Sending you bright New Year wishes from Fort Kochi.',
    'Grateful for your company this year. Here’s to the next!',
    'Wishing you fresh starts, good health, and time for what you love.',
  ],
  both:[
    'Merry Christmas and Happy New Year! Wishing you good health and happy days.',
    'Hope your Christmas is restful and your New Year is full of good things.',
    'Sending you Christmas cheer and bright wishes for the year ahead.',
    'Grateful to have you in my life this Christmas and into the New Year.',
    'Wishing you a lovely Christmas and more happy memories in the New Year.',
    'From Fort Kochi, with Christmas warmth and New Year wishes just for you.',
  ],
};
export const initialChristmasWish='May your Christmas glow like a star lantern on Princess Street.';
export const defaultWish=(occasion:Occasion)=>occasion==='christmas'?initialChristmasWish:wishes[occasion][0];
export const occasionGreeting=(occasion:unknown)=>occasions.find(o=>o.value===occasionOf(occasion))!.greeting;
export const postcardFilename=(occasion:unknown)=>`merryverse-${occasionOf(occasion)==='both'?'christmas-new-year':occasionOf(occasion)}.png`;
