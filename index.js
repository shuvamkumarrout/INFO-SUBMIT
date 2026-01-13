var Name = document.getElementById('name')
var email = document.getElementById('email')
var phone = document.getElementById('phone')
var sal = document.getElementById('salary')
var submit =document.getElementById('submit')
var tbody = document.getElementById('tbody')
var table =document.getElementById("table")
var showbtn = document.getElementById("show")
// var Delete=document.getElementById("delete")

submit.addEventListener('click',(e)=>{
    e.preventDefault();
    if(!Name.value||!phone.value||!email.value||!sal.value) {
        alert("Enter all filed ")
        return
    } 
    let arroftd=[]
    let arrofvalues =[Name,email,phone,sal]
    let tr = document.createElement('tr')
    let btn = document.createElement('button')
   arrofvalues.forEach(ele=>{
      arroftd.push(ele.value)
      ele.value=''
   })
   btn.innerHTML ='Delete';
   btn.addEventListener('click',(e)=>{
       console.log("hhh")
       if(e.target.innerHTML==='Delete')
        {
            tr.remove()
        }        
   })
  console.log(arroftd)
//   arroftd.push(btn.innerHTML)
  arroftd.forEach(value=>{
    let td = document.createElement('td')
    td.innerHTML=value
    tr.appendChild(td)
  })
  let td = document.createElement('td')
  td.appendChild(btn)
  tr.appendChild(td)
  tbody.appendChild(tr)
})
phone.addEventListener('input',()=>{
    if(isNaN(Number(phone.value))&&(phone.value).length<=10)
    {
        alert("enter the number only sir")
        phone.value=''
    }
    if((phone.value).length>10)
    {    
         phone.value= phone.value.slice(0,10)
    }
})
sal.addEventListener('input',()=>{
    if(isNaN(Number(sal.value)))
        {
            alert("enter the digit only sir")
            sal.value=''
        }

})