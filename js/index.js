
var siteNameInput=document.getElementById('siteName') ;
var siteUrlInput=document.getElementById('siteUrl') ;
var siteSubmit=document.getElementById('sumbitionBtn') ;
var tableBody=document.getElementById('tableBody') ;
var alertoverlay=document.getElementById('alertoverlay') ;

var allElements=[] ;
if(localStorage.getItem('elements')!=null){
    allElements=JSON.parse(localStorage.getItem('elements')) ;
    showElements(allElements) ;
}
function addElement() {
   var webSite={
    name :siteNameInput.value ,
    urll:siteUrlInput.value
   }
   if (validate(webSite.name , webSite.urll)) {
    allElements.push(webSite) ;
    localStorage.setItem('elements' ,JSON.stringify(allElements)) ;
    clear() ;
    showElements(allElements);
   }else{
    alertoverlay.classList.replace('d-none' ,'d-block') ;
    
   }
   
}
function showElements(array) {
    var cartona=`` ;
    for (let index = 0; index < array.length; index++) {
        cartona+=`<tr>
                    <td>${array[index].name}</td>
                    <td>${array[index].urll}</td>
                    <td><button onclick="visitSite(${index})"class="btn btn-primary px-4">Visit</button></td>
                    <td><button onclick="Delete(${index})"class="btn bg-warning">Delete</button></td>
                </tr>`
    
    }
    tableBody.innerHTML=cartona ;
}
function clear() {
    siteNameInput.value ="" ;
    siteUrlInput.value="" ;
}
function Delete(index) {
    allElements.splice(index,1) ;
    localStorage.setItem('elements' ,JSON.stringify(allElements)) ;
    showElements(allElements) ;
}
function visitSite(index) {
        window.open(allElements[index].urll , "_blank");      
}
function validate(websiteName ,UrlName) {
    var urlPattern = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})(\/\S*)?$/;
    var NamePattern = /^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*$/;
    return urlPattern.test(UrlName) && NamePattern.test(websiteName);
}

function CloseValidation() {
    alertoverlay.classList.replace('d-block', 'd-none') ;
}