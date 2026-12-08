import { Shot } from '../../components/ui';
import { page } from '../../lib/seo';
export const metadata={title:'Showcase',...page('/showcase','Screenshots of Reviewkit review grids, lists, carousels and trust badges, exactly as they appear on live WordPress sites.')};
const L=[['grid.png','Review grid'],['list.png','Review list'],['carousel.png','Review carousel'], ['review-card-2.png','Review Card Style 2'], ['review-card-3.png','Review Card Style 3'], ['review-card-4-light.png','Review Card Style 4 Light'], ['review-card-4-dark.png','Review Card Style 4 Dark']];
export default function S(){return(<><section className="wrap head"><h1>See Reviewkit in action</h1><p className="lead">Layouts and badges, exactly as they appear on a live site.</p></section>
<section className="wrap showgrid">{L.map(([s,c])=><Shot key={s} src={s} alt={c} cap={c}/>)}</section>
<section className="wrap showgrid">{['widgets.png|All review widgets','badges.png|All trust badges'].map(x=>{const [s,c]=x.split('|');return <Shot key={s} src={s} alt={c} cap={c}/>})}</section>
<section className="wrap showgrid">{['notification-card-1.gif|Smart Notification Card 1','notification-card-2.gif|Smart Notification Card 2'].map(x=>{const [s,c]=x.split('|');return <Shot key={s} src={s} alt={c} cap={c}/>})}</section></>)}
