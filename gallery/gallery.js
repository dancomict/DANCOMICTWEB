const box=document.getElementById('grid');
PHOTOS[box.dataset.page].forEach(n=>{
  const a=document.createElement('a'), i=new Image(), f=encodeURIComponent(n);
  a.href='/images/'+f; a.target='_blank';
  i.loading='lazy'; i.alt=document.title.split('|')[0].trim()+': '+n.replace(/\.\w+$/,'').replace(/[-_()]+/g,' ').trim();
  i.onerror=()=>{i.onerror=null;i.src=a.href};
  i.src='/images/thumbs/'+f+'.jpg';
  a.append(i); box.append(a);
});
