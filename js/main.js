const myTemberature=document.querySelector(".temperature .temperatures")
const myTemberatureIcon=document.querySelector(".temperature .icon i")
const humidity=document.querySelector(".humidity .perasent")
const wind=document.querySelector(".wind .perasent")
const feels=document.querySelector(".feels .perasent")
const footerState=document.querySelector(".footer .state")
const footerDiscription=document.querySelector(".footer .discription")
const time=document.querySelector(".time p")
const timeState=document.querySelector(".time .state")
let resalt ="";
async function Request(){
    myDateRequest=await fetch("https://api.open-meteo.com/v1/forecast?latitude=30.0444&longitude=31.2357&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code")
    myDate=await myDateRequest.json();
    myTemberature.innerHTML=Math.round(myDate.current.temperature_2m );
    if(myDate.current.weather_code===0){
        myTemberatureIcon.className="fa-solid fa-sun"
        footerState.innerHTML="sunny"
        footerDiscription.innerHTML="clear Sky"
    }else if(myDate.current.weather_code>0 && myDate.current.weather_code<=3){
        myTemberatureIcon.className="fa-solid fa-cloud"
        footerState.innerHTML="cloud"
        footerDiscription.innerHTML="some cloud"
    }else if(myDate.current.weather_code>45 && myDate.current.weather_code<=48){
        myTemberatureIcon.className="fa-solid fa-smog"
        footerState.innerHTML="foggy"
        footerDiscription.innerHTML="many Sky"
    }else if(myDate.current.weather_code>51 && myDate.current.weather_code<=67){
        myTemberatureIcon.className="fa-solid fa-cloud-rain"
        footerState.innerHTML="rain"
        footerDiscription.innerHTML="small rain"
    }else if(myDate.current.weather_code>71 && myDate.current.weather_code<=77){
        myTemberatureIcon.className="fa-solid fa-snowflake"
        footerState.innerHTML="rain snow"
        footerDiscription.innerHTML="very cold"
    }else if(myDate.current.weather_code>94 && myDate.current.weather_code<=95){
        myTemberatureIcon.className="fa-solid fa-cloud-bolt"
        footerState.innerHTML="storm"
        footerDiscription.innerHTML="it is forbidden to leave the house"
    }
    feels.innerHTML= myDate.current.apparent_temperature + myDate.current_units.apparent_temperature;
    humidity.innerHTML=myDate.current.relative_humidity_2m + myDate.current_units.relative_humidity_2m;
    wind.innerHTML=myDate.current.wind_speed_10m+ myDate.current_units.wind_speed_10m;
    timeState.innerHTML=footerState.innerHTML
    myDete=new Date;
    let myDay={
        0:"sunday",
        1:"monday",
        2:"tuesday",
        3:"wednesday",
        4:"thursday",
        5:"friday",
        6:"saturday"
    }
    resalt=myDay[myDete.getDay()]
    let myMonthDay=myDete.getDate();
    let MyMonthDate=myDete.getMonth();
    let myMonth={
        0:"January",
        1:"February",
        2:"March",
        3:"April",
        4:"May",
        5:"june",
        6:"july",
        7:"August",
        8:"september",
        9:"october",
        10:"Novamber",
        11:"december"
    }
    timeState.innerHTML=footerState.innerHTML
    time.innerHTML=resalt + " ,"+ myMonthDay +" " + myMonth[MyMonthDate] ;
    


}
Request();