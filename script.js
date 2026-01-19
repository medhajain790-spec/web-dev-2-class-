const handleSubmit=(event)=>{
    event.preventDefault()
    console.log("Form submitted")
}
 
const form=document.querySelector("form")
form.addEventListener("submit",handleSubmit)