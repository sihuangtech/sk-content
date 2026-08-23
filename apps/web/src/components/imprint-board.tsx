"use client";

import { Bell, ChevronDown, Compass, Heart, Home, MapPin, Menu, MessageCircle, Plus, Search, Sparkles, UserRound } from "lucide-react";
import { useMemo, useState } from "react";
import { notes as seedNotes } from "@/lib/demo-data";

const categories=["推荐","美食","旅行","穿搭","家居","手作","摄影","运动"];

export function ImprintBoard() {
  const [notes,setNotes]=useState(seedNotes);
  const [category,setCategory]=useState("推荐");
  const [query,setQuery]=useState("");
  const filtered=useMemo(()=>notes.filter((note)=>note.title.includes(query)||note.tag.includes(query)),[notes,query]);

  function like(id:string){ setNotes((items)=>items.map((item)=>item.id===id?{...item,liked:!item.liked,likes:item.likes+(item.liked?-1:1)}:item)); }

  return <main className="content-app">
    <header className="topbar">
      <a className="logo"><i>映</i><span><strong>映迹</strong><small>IMPRINT</small></span></a>
      <nav><button className="active"><Home/>发现</button><button><Compass/>附近</button><button><Sparkles/>灵感</button></nav>
      <label className="global-search"><Search/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="搜一搜生活灵感"/><kbd>⌘ K</kbd></label>
      <div className="top-actions"><button aria-label="通知"><Bell/><i/></button><button className="publish"><Plus/>发布</button><button className="me">岑</button></div>
    </header>

    <section className="hero">
      <div className="hero-copy"><span>WEDNESDAY / 08.12</span><h1>去生活，<em>去留下。</em></h1><p>不是攻略，也不必完美。分享那些让日常发光的小事。</p><div><button>开始探索 <span>↗</span></button><button className="ghost"><MapPin/>看看附近</button></div></div>
      <div className="hero-collage"><figure className="frame one"><span>慢下来</span></figure><figure className="frame two"><span>去远方</span></figure><figure className="stamp">今日<br/>灵感<br/><b>08/12</b></figure></div>
    </section>

    <section className="category-row"><div>{categories.map((item)=><button key={item} onClick={()=>setCategory(item)} className={category===item?"active":""}>{item}</button>)}</div><button className="filter"><Menu/>筛选<ChevronDown/></button></section>

    <section className="board-heading"><div><small>CURATED FOR YOU</small><h2>{category === "推荐" ? "今天，看看这些" : `${category}灵感簿`}</h2></div><p>基于你最近收藏的旅行、居住与食物内容</p></section>
    <section className="masonry">
      {filtered.map((note,index)=><article className={`note-card ${note.ratio}`} key={note.id}>
        <div className="note-image" style={{backgroundImage:`url(${note.image})`}}><span>{note.tag}</span><button aria-label="喜欢" className={note.liked?"liked":""} onClick={()=>like(note.id)}><Heart fill={note.liked?"currentColor":"none"}/></button>{index===0&&<i>编辑精选</i>}</div>
        <h3>{note.title}</h3><footer><b>{note.avatar}</b><span>{note.author}</span><button onClick={()=>like(note.id)}><Heart fill={note.liked?"currentColor":"none"}/>{note.likes.toLocaleString()}</button></footer>
      </article>)}
    </section>
    {!filtered.length&&<div className="no-results"><Search/><h2>没有找到这条生活痕迹</h2><p>换个关键词，或者去附近走走。</p></div>}
    <button className="floating-compose" aria-label="发布新笔记"><Plus/><span>记录此刻</span></button>
    <nav className="mobile-nav"><button><Home/><span>发现</span></button><button><Compass/><span>附近</span></button><button className="add"><Plus/></button><button><MessageCircle/><span>消息</span></button><button><UserRound/><span>我的</span></button></nav>
  </main>;
}
