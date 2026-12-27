// Keep design indices stable for existing share links.
export interface Box{left:number;top:number;width:number;height:number}
export type Orientation='landscape'|'portrait';
export interface TemplateFrame{ratio:string;message:Box;names:Box;photo:Box;heading?:Box}
export interface Template{
  name:string;description:string;layout:'classic'|'holly'|'lanterns'|'polaroid'|'ornaments'|'wreath'|'postage'|'village'|'snowflake'|'gift'|'fireworks'|'confetti'|'midnight';
  ratio:string;message:Box;names:Box;photo:Box;heading?:Box;defaultColor:string;overlay?:string;title?:string;subtitle?:string;
}
export const cardColors=[
  {name:'Forest green',value:'#153e33'},
  {name:'Christmas red',value:'#671e2b'},
  {name:'Warm ivory',value:'#f7edda'},
  {name:'Midnight blue',value:'#172b48'},
  {name:'Plum',value:'#4d2948'},
  {name:'Terracotta',value:'#9b4939'},
];
export const templates:Template[]=[
  {name:'Heritage Christmas',description:'The classic gold, holly and ribbon frame, with a replaceable scene.',layout:'classic',ratio:'3 / 4',defaultColor:'#153e33',
   overlay:'/art/classic-frame.png',
   photo:{left:8,top:27,width:84,height:54},message:{left:23,top:87,width:54,height:4},names:{left:12,top:95.2,width:76,height:2.5}},
  {name:'Holly & ribbon',description:'Pine sprigs, red berries and a festive greeting ribbon.',layout:'holly',ratio:'3 / 4',defaultColor:'#153e33',
   photo:{left:13,top:24,width:74,height:55.5},message:{left:14,top:84,width:72,height:8},names:{left:8,top:95,width:84,height:3}},
  {name:'Star lanterns',description:'Hanging paper stars and strings of warm Christmas lights.',layout:'lanterns',ratio:'3 / 4',defaultColor:'#671e2b',
   photo:{left:11,top:28,width:78,height:58.5},message:{left:12,top:88,width:76,height:6},names:{left:8,top:96,width:84,height:2.5}},
  {name:'Christmas keepsake',description:'A tilted instant photo, paper tape and handwritten wishes.',layout:'polaroid',ratio:'3 / 4',defaultColor:'#f7edda',
   photo:{left:15,top:27,width:70,height:52.5},message:{left:13,top:84,width:74,height:9},names:{left:8,top:95,width:84,height:3}},
  {name:'Baubles & bows',description:'Glass-style ornaments, striped borders and a ribbon bow.',layout:'ornaments',ratio:'3 / 4',defaultColor:'#172b48',
   photo:{left:15,top:29,width:70,height:52.5},message:{left:12,top:86,width:76,height:7},names:{left:8,top:96,width:84,height:2.5}},
  {name:'Evergreen wreath',description:'A circular photo nestled in a leafy wreath, finished with berries and a velvet bow.',layout:'wreath',ratio:'3 / 4',defaultColor:'#f7edda',
   heading:{left:12,top:5,width:76,height:16},photo:{left:18,top:28,width:64,height:48},message:{left:14,top:81,width:72,height:9},names:{left:8,top:95,width:84,height:3}},
  {name:'North Pole post',description:'A vintage Christmas letter with perforated paper edges, a postage stamp and a festive postmark.',layout:'postage',ratio:'3 / 4',defaultColor:'#f7edda',title:'Christmas post',subtitle:'SPECIAL DELIVERY · WITH LOVE',
   heading:{left:10,top:5,width:80,height:16},photo:{left:13,top:26,width:74,height:55.5},message:{left:14,top:84,width:72,height:8},names:{left:8,top:95,width:84,height:3}},
  {name:'Coastal Christmas',description:'Tiled-roof heritage houses, a little church and a palm-lined Fort Kochi waterfront.',layout:'village',ratio:'3 / 4',defaultColor:'#172b48',title:'Coastal Christmas',subtitle:'STARLIT STREETS & SEA BREEZE',
   heading:{left:10,top:4,width:80,height:15},photo:{left:15,top:22,width:70,height:52.5},message:{left:15,top:77,width:70,height:9},names:{left:10,top:88,width:80,height:3}},
  {name:'Snowflake lace',description:'Delicate snowflake corners, a cut-corner photo frame and fine dotted detailing.',layout:'snowflake',ratio:'3 / 4',defaultColor:'#214b5c',title:'Season’s greetings',subtitle:'A LITTLE CHRISTMAS WONDER',
   heading:{left:10,top:5,width:80,height:15},photo:{left:14,top:23,width:72,height:54},message:{left:14,top:81,width:72,height:10},names:{left:8,top:95,width:84,height:3}},
  {name:'Wrapped with love',description:'A photograph wrapped like a present, with satin-style ribbons, a bow and a little gift tag.',layout:'gift',ratio:'3 / 4',defaultColor:'#671e2b',subtitle:'WRAPPED WITH LOVE',
   heading:{left:10,top:14,width:80,height:12},photo:{left:15,top:29,width:70,height:52.5},message:{left:15,top:85,width:70,height:7},names:{left:8,top:95,width:84,height:3}},
  {name:'Fireworks over Kochi',description:'Golden firework bursts, a midnight sky and an arched photo window for a bright New Year.',layout:'fireworks',ratio:'3 / 4',defaultColor:'#172b48',
   heading:{left:10,top:6,width:80,height:16},photo:{left:14,top:27,width:72,height:54},message:{left:12,top:84,width:76,height:8},names:{left:8,top:95,width:84,height:3}},
  {name:'Confetti wishes',description:'Colourful confetti, curling streamers and a playful stitched photo border.',layout:'confetti',ratio:'3 / 4',defaultColor:'#f7edda',
   heading:{left:10,top:7,width:80,height:16},photo:{left:15,top:28,width:70,height:52.5},message:{left:12,top:84,width:76,height:8},names:{left:8,top:95,width:84,height:3}},
  {name:'Midnight toast',description:'An Art Deco frame, a clock striking midnight and crisp geometric details.',layout:'midnight',ratio:'3 / 4',defaultColor:'#252838',
   heading:{left:12,top:13,width:76,height:13},photo:{left:16,top:30,width:68,height:51},message:{left:14,top:84,width:72,height:8},names:{left:8,top:95,width:84,height:3}},
];

// Landscape is composed beside the photo rather than stretching the portrait artwork.
const landscapeFrames:Record<Template['layout'],TemplateFrame>={
  fireworks:{ratio:'4 / 3',photo:{left:8,top:23,width:45,height:60},heading:{left:60,top:23,width:32,height:28},message:{left:60,top:57,width:32,height:24},names:{left:60,top:86,width:32,height:9}},
  confetti:{ratio:'4 / 3',photo:{left:53,top:22,width:40,height:53.3333333},heading:{left:8,top:22,width:36,height:28},message:{left:8,top:56,width:36,height:24},names:{left:8,top:86,width:36,height:9}},
  midnight:{ratio:'4 / 3',photo:{left:9,top:24,width:42,height:56},heading:{left:59,top:24,width:32,height:28},message:{left:59,top:58,width:32,height:23},names:{left:59,top:86,width:32,height:9}},
  classic:{ratio:'4 / 3',photo:{left:8,top:17,width:46.5,height:62},heading:{left:60,top:22,width:32,height:30},message:{left:60,top:57,width:32,height:21},names:{left:60,top:84,width:32,height:9}},
  holly:{ratio:'4 / 3',photo:{left:9,top:20,width:45,height:60},heading:{left:60,top:23,width:31,height:30},message:{left:60,top:59,width:31,height:20},names:{left:60,top:85,width:31,height:9}},
  lanterns:{ratio:'4 / 3',photo:{left:8,top:24,width:47,height:62.6666667},heading:{left:60,top:27,width:32,height:28},message:{left:60,top:60,width:32,height:20},names:{left:60,top:86,width:32,height:9}},
  polaroid:{ratio:'4 / 3',photo:{left:10,top:21,width:44,height:58.6666667},heading:{left:60,top:24,width:32,height:28},message:{left:60,top:57,width:32,height:22},names:{left:60,top:85,width:32,height:9}},
  ornaments:{ratio:'4 / 3',photo:{left:10,top:23,width:45,height:60},heading:{left:60,top:28,width:32,height:28},message:{left:60,top:62,width:32,height:20},names:{left:60,top:88,width:32,height:8}},
  wreath:{ratio:'4 / 3',photo:{left:12,top:18,width:44,height:58.6666667},heading:{left:62,top:20,width:30,height:28},message:{left:62,top:55,width:30,height:23},names:{left:62,top:85,width:30,height:9}},
  postage:{ratio:'4 / 3',photo:{left:52,top:20,width:42,height:56},heading:{left:8,top:18,width:35,height:28},message:{left:8,top:53,width:35,height:25},names:{left:8,top:84,width:35,height:9}},
  village:{ratio:'4 / 3',photo:{left:8,top:12,width:43,height:57.3333333},heading:{left:58,top:16,width:34,height:25},message:{left:58,top:48,width:34,height:22},names:{left:58,top:75,width:34,height:8}},
  snowflake:{ratio:'4 / 3',photo:{left:54,top:22,width:40,height:53.3333333},heading:{left:9,top:20,width:36,height:25},message:{left:9,top:52,width:36,height:25},names:{left:9,top:85,width:36,height:9}},
  gift:{ratio:'4 / 3',photo:{left:9,top:25,width:45,height:60},heading:{left:60,top:27,width:32,height:28},message:{left:60,top:61,width:32,height:22},names:{left:60,top:89,width:32,height:8}},
};
export const cardFrame=(template:Template,orientation:Orientation='landscape'):TemplateFrame=>
  orientation==='portrait'?template:landscapeFrames[template.layout];

export const isCardColor=(color:unknown):color is string=>typeof color==='string'&&/^#[0-9a-f]{6}$/i.test(color);
export function cardPalette(color:string){
  const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255)
    .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  const light=rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722>.42;
  return {background:color,ink:light?'#52341f':'#fff0cd',gold:light?'#876224':'#e4bd70',muted:light?'#795d3d':'#e4cfaa'};
}
