import icons from '@/lib/social-icons.json';
export function SocialIcon({name}){return <span aria-hidden="true" style={{display:'inline-flex',width:22,height:22}} dangerouslySetInnerHTML={{__html:icons[name]||''}}/>;}
