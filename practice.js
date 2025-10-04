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

let accounts=[account1,account2,account3,account4,account5]
let rowContainer=document.querySelector(".app_left")
let ins=document.querySelector(".ins");
let out=document.querySelector(".out");
let int=document.querySelector(".int")
let totalActiveAccount=document.querySelector(".balance_amount");
let loginBtn=document.querySelector(".loginBtn");
let loginText=document.querySelector(".user");
let loginValue=document.querySelector(".id");
let main=document.querySelector(".main")
let textStart=document.querySelector(".good_evening")
let currentDate=document.querySelector(".date")
let activeAccount=accounts[0];
let sort=document.querySelector(".sort");
let containerRow=document.querySelector(".app_left")
let transferAcc=document.querySelector(".transferto");
let transferVal=document.querySelector(".transferamount")
let transferBtn=document.querySelector(".transferBtn");
let loanamount=document.querySelector(".loanamount")
let loanBtn=document.querySelector(".loanBtn")
let closeacc=document.querySelector(".closeaccount")
let closeBtn=document.querySelector(".closeBtn")
let closepin=document.querySelector(".closepin")
let timer=document.querySelector(".timer");

rowContainer.innerHTML=" "
////////////// here i have made the function jo number ko fomat karka deta ha local currncy ma 
// let formatNumber=(num)=>{
//         option={
//             style:'currency',
//             currency:"EUR"
//         }
//         return new Intl.NumberFormat(navigator.language,option).format(num)
// }


/////////////// form here I will make the function that will format the numbers of active account
let formatNumber=(acc,amount)=>{
        let option={
            style:"currency",
            currency:acc.currency
        }

        return new Intl.NumberFormat(acc.locale,option).format(amount)
}



////////////// here i have made the function to display the Row elements of the transection 

let displayUI=(acc)=>{
    containerRow.innerHTML=""
acc.movements.forEach((mov,i)=>{
  ///////// here i have made the rows of deposit and withdrawls
    let type= mov>0 ? "deposit":"withdrawl"

    // here i will define the options
     option={
      year:"numeric",
      month:"numeric",
      day:"numeric"
     }

    /// here i will make the date for current login
    currentDate.innerHTML=`As of ${new Intl.DateTimeFormat(acc.locale,option).format(new Date())}`
    
    //// here i have make the dates formated according to the user object
     
    let movDate= new Intl.DateTimeFormat(acc.locale,option).format(new Date(acc.movementsDates[i]))
    let html=`
     <div class="${type}">
                    <div class="${type}_date flex">
                       <div class="left_date flex">
                        <span class="no">${i+1}</span>
                      <span class="text">${type}</span>
                      </div>
                      <div class="date_app">${movDate}</div>
                    </div>
                    <div class="${type}_amount">
                        ${mov.toFixed(2,0)} €
                    </div>
                    </div><!--deposit-->`

                    rowContainer.insertAdjacentHTML("afterbegin",html)

         
         
})
    ////// from here i will make the sum of withdrawls and deposit or something 
   

          // these are the withdrawls and display the formated total 
          let withdrawl=acc.movements.filter((el)=>{
            if(el<0) return el
          }).reduce((sum,el)=> sum+el ,0)
          withdrawl=Math.abs(withdrawl)
          out.innerHTML= formatNumber(acc,withdrawl)

          

          //// these are the sum of deposit of each account
          let deposits=acc.movements.filter((el)=>{
            if(el>0) return el
          }).reduce((sum,el)=> sum+el ,0)
          deposits=Math.abs(deposits);
          ins.innerHTML= formatNumber(acc,deposits)

          //// here i will show the total amount of each account after minus the withdrals

          let totalSum=  deposits-Math.abs(withdrawl)
          totalSum=totalSum.toFixed(2,0)
          totalActiveAccount.innerHTML=formatNumber(acc,totalSum)
          activeAccount.balance=totalSum

          /////// here i will add the Interest on the total deposit each element must be greater than zero then multiply each element with the activeAccount.interest/100 and then the result of each element must be greater than 1 and at the end sum of all this is the total of interest 

          let interest= acc.movements.filter((el)=>{
            return el>0
          }).map((el)=>{
            return (el*acc.interestRate)/100
          }).reduce((sum,el)=> sum+el ,0)
          interest=interest.toFixed(2,0)
          int.innerHTML=formatNumber(acc,interest)
}



////////// here i will make the userName from the owner name in short form like Rao Waleed into rw

let returnUsername=(accs)=>{
       accs.forEach((acc)=>{
        acc.username= acc.owner.toLowerCase().split(" ").map((el)=> el[0]).join("")
        console.log(acc.username)
       })
}
////// here i will make the function that will take the first name of the active accont and return it;
       let returnFirstName=(acc)=>{
            return acc.owner.toUpperCase().split(" ")[0]
       }



/////////////// here i will do the functionality of the transfer Btn

         loginBtn.addEventListener("click",()=>{
                 // in this i will call the function that add username in all the objects 
                 returnUsername(accounts);

                 // here i will add the activeAccount value by some method like find 

                 activeAccount=accounts.find((acc)=> {
                     if(loginText.value ===acc.username && Number(loginValue.value) == acc.pin){
                      return acc
                     }else{
                      console.log("something is wrong in the username or pin")
                     }

                 });
                 if(loginText.value ===activeAccount.username && Number(loginValue.value) == activeAccount.pin){
                      loginText.value=loginValue.value=""
                 //// form here i will make the opacity of main container to 100;
                 main.style.opacity="100"

                 //// here i will calll the function that will return the firstName of the user
                 console.log(returnFirstName(activeAccount))
                 textStart.innerHTML=`Login to account ${returnFirstName(activeAccount)}`
                 gsap.from(".good_evening",{xPercent:-100,opacity:0,duration:1})

                 }
                 
                 //// here i have find the activeAccount from here i will start calling the displayUI according to activeAccount
                 displayUI(activeAccount);
            
         })


         ///// here i will add the funtion on the the sort button

         /// here i will make the variable that will have sort value false

         let sorted=false;
         let original;
         
         sort.addEventListener("click",()=>{
             if(!sorted){
               original=[...activeAccount.movements]
              activeAccount.movements.sort((a,b)=> a-b)
              sorted=true
             }else{
              activeAccount.movements=original
              sorted=false
             }
              
              displayUI(activeAccount)
         })

         
         //// here i will add the functionality for the transfer btn

         transferBtn.addEventListener("click",()=>{
          let amount=Number(transferVal.value);
          let receiveraccount=accounts.find((acc)=>{
            if(transferAcc.value == acc.username){
              return acc
            }
            
          })

          if(activeAccount.balance>amount && amount>0 && receiveraccount ){
              // here i will add the transection with sign into both array active and receiver one with the positive and other with the negative value
              activeAccount.movements.push(-amount)
              receiveraccount.movements.push(amount) 

              /// here i have added the dates for both receiver and active account movements because i have arranged all the dates according to these arrays
              activeAccount.movementsDates.push(new Date())
              receiveraccount.movementsDates.push(new Date())

          }
          transferAcc.value=transferVal.value=""
          displayUI(activeAccount)
          
          
        })

        /// here i will add the functionality for the loan btn

        loanBtn.addEventListener("click",()=>{
             //  loan amount should be greater than zero and the amount balance should be greater than the loan amount and one transection of the account must be greater than 1000
             let amount=Number(loanamount.value)
             if(amount>0 && activeAccount.balance>amount && activeAccount.movements.some((el)=> el>1000)){
              activeAccount.movements.push(amount)
              activeAccount.movementsDates.push(new Date())
              displayUI(activeAccount)
              loanamount.value=""
             }
        })
        

        // here i will add the funtionality of the closeBtn

        closeBtn.addEventListener("click",()=>{
          if(activeAccount.username==closeacc.value && activeAccount.pin==Number(closepin.value)){
            let index=accounts.findIndex((acc)=>{
             return acc.username==closeacc.value
            })
            accounts.splice(index,1)
            main.style.opacity="0"
            closeacc.value=closepin.value=""
          }
        })

        let timerfuc=()=>{
          let time=120
          let sum=0;
          let min=Math.trunc(time/2)
          let sec=Math.round(time%60)

          timer.innerHTML=`${min}:${sec}`
        }
        timerfuc()




          
         



