// (locomotive me se smooth scrolling )
// similarly form where we copy into loco from down there copy this 


const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'), 
    //el means element so queryselector i.e. woh select karna hai jisme apni website hai jo ki hai main
    smooth: true
});


function firstPageAnim(){
      var tl = gsap.timeline();

      tl.from("#nav",{
        y:"-10",
        duration:1.5,
        opacity:0,
        ease:Expo.easeInOut
      })

      .to(".boundingelem",{
        y:0,
        ease:Expo.easeInOut,
        duration:2,
        stagger:.2,
        delay:-1

      })

      tl.from("#herofooter",{
        y:-10,
        opacity:0,
        duration:1.5,
        ease:Expo.easeInOut,
        delay:-1
      })
}

// circle mouse follow code
// apna mouse hone pe skew hona chahiye aur rukne pe normal but itna bhi nahi ki skew hoke line ban jaaye so define karna hai kitna chapta kitna nahi, hence jab mouse move ho toh chapta ki value bade aur rukne pe chapta ki value hata do
//  dikkat ye hai woh cursor me ki beech beech me uska shape bigad jaata hai toh uske liye humne nahi pata ki user kab mouse rokega and mouse stop ka event nahi hota kuch uska jugaad karna hai so sabse pehle ek time out variable banaye and usko settimeout kar diye jisme scale 1 1 kardiye jiska matlab ki ek time ke baad woh cursor 1 1 scale ho jaayega

var timeout;

function circleChaptaKaro(){
  // define default scale value
  var xscale =1;
  var yscale=1;
   
   var xprev=0;
   var yprev=0;
    window.addEventListener("mousemove",function(dets){
      //  var xdiff= dets.clientX - xprev;
      //  var ydiff= dets.clientY - yprev;
     clearTimeout(timeout);
      xscale= gsap.utils.clamp(.8,1.2,dets.clientX - xprev);
        yscale=gsap.utils.clamp(.8,1.2,dets.clientY - yprev);  
      
      xprev = dets.clientX;
        yprev = dets.clientY;

       circleMouseFollower(xscale,yscale); //ye bhejdo abhi mouse follower ko
        
       timeout = setTimeout(function() {
          document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1,1)`; 

         },100);
      })
}



function circleMouseFollower(xscale,yscale){
    //window pe jab mouse move ho toh details dena ye details hai clientX and clientY jo ki hai xaxis ke along jab move ho and y axis ke along move ho toh usko check kar sakte hai by  console.log(dets.clientX,dets.clientY); but print nahi karna hai mouse move karna hai so console wali line ke badle document
    window.addEventListener("mousemove",function(dets){
       document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale},${yscale})`;//backticks imp hai 
    })
}
circleChaptaKaro();
circleMouseFollower();
firstPageAnim();

// teeno element select karo uske baad teeno par ek mousevent lagao jab mouse move ho to ye pata ki mouse kha hai i.e. x and y postion and uske badle uss image show karo and us image ko move karo,move karte waqt rotate karo and jaise jaise mouse tez chale vaise vaise rotation bhi tez ho jaaye



document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate=0;
  var diffrot =0;
  elem.addEventListener("mousemove", function(dets){ 
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrot  = dets.clientX - rotate;
    rotate = dets.clientX;
    
    gsap.to(elem.querySelector("img"),{
      opacity: 1,
      ease : Power3,
      top:diff,
      left:dets.clientX,
      rotate:gsap.utils.clamp(-20,20,diffrot *0.2),
    });
  });
  elem.addEventListener("mouseleave", function(dets){ 
    
    
    gsap.to(elem.querySelector("img"),{
      opacity: 0,
      ease : Power3,
      duration:0.5,
      
    });
  });

});