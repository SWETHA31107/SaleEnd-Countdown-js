let t=document.getElementById("timer")
let end=new Date("March 30,2026 23:59:00").getTime();
let timer=setInterval(()=>{
    let start=new Date().getTime();
    let discount=end-start

  if (discount<0) {
    clearInterval(timer);
    document.getElementById("timer").textContent = "Sale Ended!";
    t.classList.add("font-semibold","text-3xl","text-red-600")
  }
    let days=Math.floor(discount/(1000*60*60*24))
    let hours=Math.floor((discount%(1000*60*60*24))/(1000*60*60))
    let mins=Math.floor((discount%(1000*60*60))/(1000*60))
    let secs=Math.floor((discount%(1000*60))/(1000))

    document.getElementById("day").innerText=String(days).padStart(2,"0")
    document.getElementById("hour").innerText=String(hours).padStart(2,"0")
    document.getElementById("min").innerText=String(mins).padStart(2,"0")
    document.getElementById("sec").innerText=String(secs).padStart(2,"0")
    
},1000)



