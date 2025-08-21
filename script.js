document.addEventListener("DOMContentLoaded", function() {
  axios.get("https://crudcrud.com/api/d709285b7aec4896928e4148ba0a27ef/bus")
  .then((res) => {
            let result=res.data
            for(let i=0;i<result.length;i++){
                displayOnScreen(result[i])  
            }
  })
  .catch((err) => {
            console.log("Error occurs", err)
  })
});
    

const form=document.querySelector('form')
temp_id=null;

form.addEventListener("submit",function (event){
  event.preventDefault() 
    const e_name=document.getElementById("name").value
    const e_email=document.getElementById("email").value
    const e_phonenumber=document.getElementById("tel").value
    const e_bustype=document.getElementById("bustype").value
    let obj={
        e_name,e_email,e_phonenumber,e_bustype
    }
    if(temp_id!=null){
      axios.put(`https://crudcrud.com/api/d709285b7aec4896928e4148ba0a27ef/bus/${temp_id}`,obj)
      .then((res)=>{
           obj.id=temp_id
           const li=document.getElementById(temp_id)
           li.remove()
           displayOnScreen(obj)
           temp_id = null;
        
         })
      .catch((err)=>{
          console.log("Error occurs",err)
      })  

    }
    else{
        axios.post("https://crudcrud.com/api/d709285b7aec4896928e4148ba0a27ef/bus",obj)
          .then((res)=>{
              console.log(res.data)
              displayOnScreen(res.data)
          })
          .catch((err)=>{
              console.log("Error occurs",err)
          })
    }
    document.getElementById("name").value=""
    document.getElementById("email").value=""
    document.getElementById("tel").value=""
    document.getElementById("bustype").value=""
    
})
function displayOnScreen(data){
    const ul=document.getElementById("list")
    const li=document.createElement("li")
    li.id=data._id  
    li.innerHTML=`${data.e_name}-${data.e_email}-${data.e_phonenumber}-<b>${data.e_bustype}</b>`
   
    const deletebtn=document.createElement('button')
    deletebtn.textContent="delete"
    const editbtn=document.createElement('button')
    editbtn.textContent="edit"
    li.appendChild(deletebtn)
    li.appendChild(editbtn)
     ul.appendChild(li)
    deletebtn.addEventListener('click',()=>{
        deleteData(li,data._id)
  
    })
    editbtn.addEventListener('click',()=>{
        editData(data)
    })
    
    
}
function deleteData(li,id){
    li.remove()
    axios.delete(`https://crudcrud.com/api/d709285b7aec4896928e4148ba0a27ef/bus/${id}`)
    .then((res)=>{
        console.log("removed")
        console.log(res)
    })
    .catch((err)=>{
        console.log(err)
    })
}
function editData(data){
    temp_id=data._id
 

    document.getElementById("name").value=data.e_name
    document.getElementById("email").value=data.e_email
   document.getElementById("tel").value=data.e_phonenumbe
   document.getElementById("bustype").value=data.e_bustype
}
const filter=document.getElementById("filter")
filter.addEventListener("change",function(event){
    const filteredvalue=event.target.value
    const ul=document.getElementById("list")
    ul.innerHTML=""
    axios.get("https://crudcrud.com/api/d709285b7aec4896928e4148ba0a27ef/bus")
    .then((res)=>{
        const result=res.data
        for(let i=0;i<result.length;i++){
            if(result[i].e_bustype===filteredvalue){
                displayOnScreen(result[i])
            }
            if(filteredvalue==="all"){
                displayOnScreen(result[i])
            }
        }
    })




})






