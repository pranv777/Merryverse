// The reference informs only the red-and-gold background, not its shop interface.
export default function HomeBackdrop(){
  const flakes=[
    {left:'-2%',top:'22%',size:145,rotate:12},
    {left:'24%',top:'5%',size:105,rotate:-9},
    {left:'64%',top:'3%',size:85,rotate:18},
    {left:'89%',top:'20%',size:155,rotate:5},
    {left:'-3%',top:'70%',size:145,rotate:-12},
    {left:'91%',top:'76%',size:110,rotate:20},
  ];
  return <div className="home-backdrop" aria-hidden="true">
    {flakes.map((flake,i)=><svg key={i} className="home-snowflake" viewBox="-60 -60 120 120" fill="none" style={{left:flake.left,top:flake.top,width:flake.size,height:flake.size,transform:`rotate(${flake.rotate}deg)`}}>
      {Array.from({length:6},(_,branch)=><path key={branch} transform={`rotate(${branch*60})`} d="M0 0V-52M-13-38 0-25l13-13M-9-47 0-38l9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>)}
    </svg>)}
    <svg className="home-gold-wave" viewBox="0 0 1440 180" preserveAspectRatio="none" fill="none">
      <path d="M-40 155C360-85 920 302 1480 36" stroke="#dfbf7c" strokeWidth="6" vectorEffect="non-scaling-stroke"/>
      <path d="M-40 170C360-70 920 317 1480 51" stroke="#dfbf7c" strokeWidth="1" opacity=".25" vectorEffect="non-scaling-stroke"/>
    </svg>
  </div>;
}
