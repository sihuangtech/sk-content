export type Note = { id:string;title:string;author:string;avatar:string;likes:number;liked?:boolean;tag:string;image:string;ratio:"tall"|"square"|"wide" };
export const notes: Note[] = [
  {id:"n1",title:"把夏天装进玻璃杯：青梅气泡饮",author:"阿满的厨房",avatar:"满",likes:3482,tag:"今日食谱",ratio:"tall",image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85"},
  {id:"n2",title:"在海边住进一间会呼吸的白房子",author:"南岛日记",avatar:"南",likes:9162,tag:"周末出走",ratio:"square",image:"https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=900&q=85"},
  {id:"n3",title:"旧城区散步：五家值得绕路的独立书店",author:"行走的页码",avatar:"页",likes:2601,tag:"城市漫游",ratio:"wide",image:"https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=85"},
  {id:"n4",title:"不赶时间的山间早餐",author:"松果旅人",avatar:"松",likes:5720,tag:"慢旅行",ratio:"tall",image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85"},
  {id:"n5",title:"租来的房子，也可以有自己的光",author:"一平米改造",avatar:"米",likes:7804,tag:"居住灵感",ratio:"square",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"},
  {id:"n6",title:"第一次做陶：接受不完美的边缘",author:"手作星期六",avatar:"作",likes:1944,tag:"手作",ratio:"tall",image:"https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85"},
  {id:"n7",title:"雨后的植物园有一百种绿色",author:"植物朋友",avatar:"植",likes:4318,tag:"自然笔记",ratio:"wide",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85"},
  {id:"n8",title:"一条亚麻裙的七种穿法",author:"衣橱减法",avatar:"衣",likes:6290,tag:"日常穿搭",ratio:"square",image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85"},
];
