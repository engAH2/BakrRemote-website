(()=>{const t=document.currentScript.dataset.to,h=location.hash.slice(1),k=document.currentScript.dataset.keep.split(' ');location.replace(h&&k.includes(h)?t.split('#')[0]+'#'+h:t)})();
