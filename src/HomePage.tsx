import {ArrowRight,ArrowUpRight,ImagePlus,Frame,Send,Star} from 'lucide-react';
import Postcard from './Postcard';
import HomeBackdrop from './HomeBackdrop';
import HomeSlideshow from './HomeSlideshow';
import {blank,type Card} from './share';
import {templates} from './templates';
import type {Navigate} from './navigation';
import type {ReactNode} from 'react';

const examples:{card:Card;caption:string}[]=[
  {card:{...blank,design:0,color:'#153e33',photo:'/photos/scenery/fort-kochi-waterfront-christmas.png',to:'you',from:'Fort Kochi',msg:'May your Christmas be full of light and little wonders.'},caption:'A little heritage, a lot of heart.'},
  {card:{...blank,occasion:'new-year',design:10,color:'#172b48',photo:'/photos/scenery/fort-kochi-star-lanterns.jpg',to:'you',from:'home',msg:'Wishing you a happy, healthy year ahead!'},caption:'A bright start, sent with love.'},
  {card:{...blank,occasion:'both',design:3,color:'#f7edda',photo:'/photos/scenery/forte-kochi-christmas-entrance.jpg',to:'you',from:'me',msg:'Sending you Christmas cheer and bright wishes for the year ahead.'},caption:'Turn a favourite moment into a keepsake.'},
];

export function SiteBrand({onNavigate}:{onNavigate:Navigate}){
  return <a className="site-brand" href="/" onClick={e=>onNavigate(e,'/')} aria-label="Merryverse — home"><Star size={25} strokeWidth={1.2} aria-hidden="true"/><span>Merryverse</span></a>;
}

export default function HomePage({onNavigate,musicControl}:{onNavigate:Navigate;musicControl?:ReactNode}){
  return <main className="home-page">
    <header className="home-hero">
      <HomeBackdrop/>
      <HomeSlideshow/>
      <nav className="home-nav" aria-label="Main navigation"><SiteBrand onNavigate={onNavigate}/><div className="home-nav-links"><a href="#postcards">The postcards</a><a className="home-nav-create" href="/create" onClick={e=>onNavigate(e,'/create')}>Create a postcard <ArrowUpRight size={15} aria-hidden="true"/></a>{musicControl}</div></nav>
      <div className="home-hero-content">
        <p className="home-eyebrow">FROM FORT KOCHI, WITH LOVE</p>
        <h1 className="serif page-title" data-page-title tabIndex={-1}>Christmas &amp; New Year<br/><em>in Fort Kochi.</em></h1>
        <p className="home-hero-description">Send Christmas cheer or New Year wishes from Fort Kochi. Choose a festive frame, add your favourite photo, and make it yours.</p>
        <div className="home-hero-actions"><a className="home-primary" href="/create" onClick={e=>onNavigate(e,'/create')}>Create a postcard <ArrowRight size={18} aria-hidden="true"/></a><a className="home-text-link" href="#postcards">See the postcards <span aria-hidden="true">↓</span></a></div>
      </div>
      <p className="home-hero-footnote">A keepsake from the coast. A wish for someone you love.</p>
    </header>

    <section id="postcards" className="home-postcards" aria-labelledby="postcards-title">
      <div className="home-section-heading"><p className="home-eyebrow">Merryverse</p><h2 id="postcards-title" className="serif">A little of Fort Kochi,<br/><em>wherever they are.</em></h2><p>Paper stars, familiar streets, and wishes for a bright year ahead.<br className="home-wide-break"/> Make a postcard that feels like you.</p></div>
      <div className="home-examples">{examples.map(({card,caption})=><article className="home-example" key={card.design}>
        <a href="/create" onClick={e=>onNavigate(e,'/create',card.design)} aria-label={`Create a postcard with ${templates[card.design].name}`}>
          <div className="home-example-art" aria-hidden="true"><Postcard card={card}/></div>
          <div className="home-example-label"><h3 className="serif">{templates[card.design].name}</h3><ArrowUpRight size={19} aria-hidden="true"/></div>
        </a><p>{caption}</p>
      </article>)}</div>
      <p className="home-example-note">A few possibilities. Your own photo and words make it yours.</p>
    </section>

    <section className="home-how" aria-labelledby="how-title"><div className="home-section-heading"><p className="home-eyebrow">A PHOTO. A WISH. A LITTLE MAGIC.</p><h2 id="how-title" className="serif">From your heart to their hands.</h2></div>
      <ol className="home-steps">
        <li><span className="home-step-number">01</span><Frame size={26} strokeWidth={1.3} aria-hidden="true"/><h3 className="serif">Choose a frame</h3><p>Find your favourite festive design, then make the colour and orientation your own.</p></li>
        <li><span className="home-step-number">02</span><ImagePlus size={26} strokeWidth={1.3} aria-hidden="true"/><h3 className="serif">Add a memory</h3><p>Upload a favourite photo or choose a Fort Kochi scene. Add a little wish and sign your name.</p></li>
        <li><span className="home-step-number">03</span><Send size={26} strokeWidth={1.3} aria-hidden="true"/><h3 className="serif">Send some joy</h3><p>Save your postcard as an image or share a link to a card made with one of our scenery photos.</p></li>
      </ol>
    </section>

    <section className="home-invitation" aria-labelledby="invitation-title"><span className="home-invitation-star" aria-hidden="true">✧</span><p className="home-eyebrow">SOME WISHES DESERVE A POSTCARD</p><h2 id="invitation-title" className="serif">Send a little joy home.</h2><p>For a friend far away, family close by, or someone you wish were here.</p><a className="home-primary" href="/create" onClick={e=>onNavigate(e,'/create')}>Create a postcard <ArrowRight size={18} aria-hidden="true"/></a></section>
    <footer className="home-footer"><SiteBrand onNavigate={onNavigate}/><p>Made with a little love from Fort Kochi.</p><a href="/create" onClick={e=>onNavigate(e,'/create')}>Make a postcard <ArrowUpRight size={14} aria-hidden="true"/></a></footer>
  </main>;
}
