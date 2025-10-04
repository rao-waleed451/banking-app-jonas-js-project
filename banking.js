const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2,
  pin: 1111,
  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2020-05-27T17:01:17.194Z',
    '2020-07-11T23:36:17.929Z',
    '2020-07-12T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT',
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  movementsDates: [
    '2020-01-10T17:24:00.000Z',
    '2020-01-13T12:17:00.000Z',
    '2020-02-01T08:45:00.000Z',
    '2020-02-10T19:22:00.000Z',
    '2020-03-05T09:35:00.000Z',
    '2020-04-15T14:10:00.000Z',
    '2020-06-10T11:23:00.000Z',
    '2020-07-05T16:42:00.000Z',
  ],
  currency: 'GBP',
  locale: 'en-GB',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90, -120, -300, 200],
  interestRate: 1,
  pin: 4444,
  movementsDates: [
    '2020-02-20T12:00:00.000Z',
    '2020-03-01T08:30:00.000Z',
    '2020-03-15T15:45:00.000Z',
    '2020-04-03T10:10:00.000Z',
    '2020-05-01T13:50:00.000Z',
    '2020-06-18T09:20:00.000Z',
    '2020-07-01T17:55:00.000Z',
    '2020-07-15T19:25:00.000Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const account5 = {
  owner: 'Michael Brown',
  movements: [1000, -250, 300, -100, 600, -50, 150, -500],
  interestRate: 0.9,
  pin: 5555,
  movementsDates: [
    '2020-03-01T10:00:00.000Z',
    '2020-03-10T12:45:00.000Z',
    '2020-04-01T14:30:00.000Z',
    '2020-04-10T09:25:00.000Z',
    '2020-05-15T11:50:00.000Z',
    '2020-06-05T15:15:00.000Z',
    '2020-07-10T17:40:00.000Z',
    '2020-07-20T20:05:00.000Z',
  ],
  currency: 'CAD',
  locale: 'en-CA',
};

let accounts=[account1,account2,account3,account4,account5];
let container=document.querySelector(".app_left");
let activeAccount;
let currentTotal=document.querySelector(".balance_amount");
let ins=document.querySelector(".ins");
let out=document.querySelector(".out");
let int=document.querySelector(".int");
let loginBtn=document.querySelector(".fa-arrow-right-long");
let user=document.querySelector(".user");
let id=document.querySelector(".id");
let main=document.querySelector(".main");
let transferBtn=document.querySelector(".transferBtn");
let transferto=document.querySelector(".transferto");
let transferamount=document.querySelector(".transferamount")
let closeBtn=document.querySelector(".closeBtn");
let closeAccount=document.querySelector(".closeaccount");
let closePin=document.querySelector(".closepin");
let loanamount=document.querySelector(".loanamount");
let loanBtn=document.querySelector(".loanBtn");
let sortBtn=document.querySelector(".sort");
let date=document.querySelector(".date")
let timer=document.querySelector(".timer")
let startName=document.querySelector(".good_evening")

let timein;

let formatNumber=(acc,amount)=>{
  let option={
    style:"currency",
    currency:acc.currency
  }
   return new Intl.NumberFormat(acc.locale,option).format(amount)
}
let displayFormatDate=(date,locale)=>{
            let passedDays=(date1,date2)=>{
                      return  Math.round(Math.abs((date2-date1)/(24*60*60*1000)))
            }
            let days=passedDays(new Date(),date);
            
            

            if(days==0) return "Today";
            if(days==1) return "Yesterday"
            if(days<=7) return `${days} days ago`
            else{
              // let year=date.getFullYear();
              // let day=date.getDate();
              // let  month=date.getMonth();

              // return `${year}/${month}/${day}`

              return new Intl.DateTimeFormat(locale).format(date)
            }
}

/// here i will do the functionality of the timer


      const a = "asim is here"

// let timerReverse = () => {
//   let time = 2 * 60; // total seconds
//   let minutes = Math.floor(time / 60);
//   let seconds = time % 60;

//   let timein = setInterval(() => {
//     let strind = minutes === 0 ? "Second" : "Minutes";

//     timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")} ${strind}`;
    
//     if (minutes === 0 && seconds === 0) {
//       clearInterval(timein);
//       console.log("make the opacity zero");
//       return;
//     }

//     if (seconds === 0) {
//       minutes--;
//       seconds = 59;
//     } else {
//       seconds--;
//     }
//   }, 1000);
// };


let display=(acc)=>{
    
    container.innerHTML=" "
    startName.innerHTML=` login in to ${acc.owner.split(" ")[0]}`

    
    let mov= 
     acc.movements.forEach((el,ind) => {
      let now=new Date();
      // let year=now.getFullYear();
      // let month=`${now.getMonth()}`.padStart(2,0);
      // let day=`${now.getDate()}`.padStart(2,0);
      // date.innerHTML=`As of ${year}/${month}/${day}`
      date.innerHTML=new Intl.DateTimeFormat(acc.locale).format(now)
   

     let displayDate=displayFormatDate(new Date(acc.movementsDates[ind]),acc.locale)
      
     let option={
         style:"currency",
         currency:acc.currency
     }
     let currEl= formatNumber(acc,el)
     

   



          let type= el>0 ? "deposit":"withdrawl"
          let html=`
          <div class="${type}">
                    <div class="${type}_date flex">
                       <div class="left_date flex">
                        <span class="no">${ind+1}</span>
                      <span class="text">${type}</span>
                      </div>
                      <div class="date_app">${displayDate}</div>
                    </div>
                    <div class="${type}_amount">
                        ${currEl}
                    </div>
                    </div><!--deposit-->`

                    container.insertAdjacentHTML("afterbegin",html)
     });

     


}
//  let nowe =new Date();
//  let options={
//   minute:"numeric",
//   hour:"numeric",
//   year:"numeric",
//   month:"long",
//   day:"numeric",
//   weekday:"long"
//  }
//  let locale=navigator.language
//  let memory=navigator.deviceMemory
//  console.log(memory)
//  date.textContent=new Intl.DateTimeFormat(locale,options).format(nowe)

let calcDisplaySummary=(acc)=>{
    let deposit= acc.movements.filter((el)=>{
        if(el>0){
          return el
        }
    }).reduce((acc,el)=>{
        return acc+el
    })

    let withdrawl=acc.movements.filter((el)=>{
        if(el<0){
            return el
        }
    }).reduce((acc,el)=>{
        return acc+el
    })
    withdrawl=Math.abs(withdrawl)
    console.log(withdrawl);
    let totalAmount=deposit-withdrawl
    acc.balance=totalAmount
    let option={
      style:"currency",
      currency:acc.currency
    }
    currentTotal.innerHTML= formatNumber(acc,totalAmount)
    ins.innerHTML=formatNumber(acc,deposit)
    out.innerHTML=formatNumber(acc,withdrawl)

    let interest= acc.movements.filter((mov)=>{
      return mov>0
    }).map((mov)=>{
      return ((mov*acc.interestRate)/100)
    }).filter((mov,ind,arr)=>{
      console.log(arr)
      return mov>=1
    }).reduce((acc,mov)=>{
         return acc+mov
    });

    interest=interest
    int.innerHTML= formatNumber(acc,interest)
    
    
}


let returnFirstLetter= (accs)=>{
    accs.forEach((acc)=>{
       acc.username= acc.owner.toLowerCase().split(" ").map((mov)=>{
        return mov[0]
       }).join("");

       console.log(acc.username)
    })
}

  let displayUI= (acc)=>{
       calcDisplaySummary(acc);
       display(acc);
  }
// / fake login here
  // activeAccount=account1;
  // displayUI(account1);
  //  main.style.opacity="100";

  //  let now=new Date();
 let time;
  ////// here i will do the functionality for the timers
  const startLogOutTimer=()=>{
      // first i will set the time for timer
       time=2*60;
      let fullNum=40000;
      let count=40000/100;
      let sum=0
      let fun=()=>{
    // in each time update the remaining time everysecond
    const min=String (Math.trunc(time/60)).padStart(2,0);
      const sec=String(time%60).padStart(2,0);

      timer.innerHTML=`${min}:${sec}`;
      // timer.innerHTML=`${sum+=count}`
      
      // when it reach 0 second stop the timer and logout the user
      if(time==0){
        startName.innerHTML="Log in to account"
        main.style.opacity="0"
        clearInterval(timein)
      }
      time--
      // if(sum>=40000){
      //   clearInterval(timein)
      // }
      }

      // then call the timer everysecond
      fun()
     timein= setInterval(fun,1000)
     return timein
      

  
  }




 




loginBtn.addEventListener("click",()=>{
  returnFirstLetter(accounts)
     activeAccount= accounts.find((acc)=>{
        if(acc.username === user.value && acc.pin === Number(id.value)){
          return acc
        }
     })

     if(activeAccount.username === user.value && activeAccount.pin === Number(id.value)){
            main.style.opacity="100";
            main.classList.add("transition")
     }
     user.value=id.value=""
     if(timein){
      clearInterval(timein)
     }
      startLogOutTimer()
       
     
     displayUI(activeAccount)
})


transferBtn.addEventListener("click",()=>{
  console.log("this is waleed")
  let amount=Number(transferamount.value)
   let receiveraccount= accounts.find((acc)=>{
           if(transferto.value===acc.username){
            return acc
           }
   })

   if(amount>0 && receiveraccount && activeAccount.balance>amount){
       activeAccount.movements.push(-amount)
       receiveraccount.movements.push(amount)
       activeAccount.movementsDates.push(new Date());
       receiveraccount.movementsDates.push(new Date());
   }
    transferto.value=transferamount.value=""
   displayUI(activeAccount)
     if(timein){
      clearInterval(timein)
     }
      startLogOutTimer()
})
closeBtn.addEventListener("click",()=>{
    if(closeAccount.value===activeAccount.username && Number(closePin.value)=== activeAccount.pin){
     let index= accounts.findIndex((acc)=>{
            return closeAccount.value===activeAccount.username
              

      })
      
            accounts.splice(index,1)
            console.log(accounts)
            main.style.opacity="0"

            closeAccount.value=closePin.value=""
      
    }
})

let arr=[1,2,3,4,5];

console.log(arr.some(el=>el>0))

console.log(arr.some((el)=>{
  return el>0
}))


loanBtn.addEventListener("click",()=>{
    let loan=Number(loanamount.value);
    if(loan>0 && activeAccount.movements.some((mov)=>{
    return  mov>loan*0.1})){
        activeAccount.movements.push(loan);
        activeAccount.movementsDates.push(new Date())
        displayUI(activeAccount)
          if(timein){
      clearInterval(timein)
     }
      startLogOutTimer()
      }
      loanamount.value=""
})

let totalamountbank=accounts.map(acc=>acc.movements).flat().reduce((acc,el)=>acc+el);
console.log(totalamountbank)

let totalamountbanke=accounts.flatMap(acc=>acc.movements).reduce((acc,el)=>{
  return acc+el
})
console.log(totalamountbanke)
let sort=false;
 let originalmovement;
sortBtn.addEventListener("click",()=>{
 
 if(!sort){
  sort=true
      originalmovement=[...activeAccount.movements];
      activeAccount.movements.sort((a,b)=>{
        return a-b
      })
 }else{
        sort=false
      activeAccount.movements=[...originalmovement];
 }
 displayUI(activeAccount)

})



/// here i will write something about the set timeout function


// let argument=["waleed","asim","haris"]
// setTimeout((first,second,third)=>{
//   console.log(`this is ${first} and this is second ${second} and this is ${third}`)
// },3000,...argument)
// console.log("...waiting")



////////////////////here I will do something for the timeIntervel

// setInterval(()=>{
//   let now=new Date();
//   let option={
//      hour:"2-digit",
//      minute:"2-digit",
//      second:"2-digit"
//   }
//   now= new Intl.DateTimeFormat(navigator.language,option).format(new Date())
//   console.log(now)
//   //  let year=now.getFullYear();
//   //  let month=now.getMonth();
//   //  let day=now.getDate();
//   //  let minutes=now.getMinutes()
//   //  let second=now.getSeconds()
//   //  console.log(`${year}/${month}/${day}/${minutes}/${second}`)
// },1000)

