let arraydaramad = [];

let arrayhazine = [];

let printarray = [];

let boolian = '' ;

let id = '' ;

let editIndex = null;

function daramad(e){
    boolian = 'daramad';
    id =  e.target.id;
    render();
    
}

function hazine(e){
    boolian = 'hazine';
    id =  e.target.id;
    render();
    
}

function hame(e){
    boolian = 'hame';
    id =  e.target.id;
    render();
     
}

function edit(element){
    showModal();
     let index = Number(element.id);
        editIndex = index;
    let titleinput = document.querySelector('#title');
    let amountinput = document.querySelector('#amount');
    let arrayEdit = {
        title : '',
        amount : "",
     }

    if(boolian == 'daramad'){
       arrayEdit = {
        title : arraydaramad[index].title,

        amount : arraydaramad[index].amount,

       }
    }else if(boolian == 'hazine'){
          arrayEdit = {
        title : arrayhazine[index].title,

        amount : arrayhazine[index].amount,

       }
    }
    titleinput.value = arrayEdit.title;
    amountinput.value = arrayEdit.amount;
}

function saveEdit(){
    let titleinput = document.querySelector('#title');
    let amountinput = document.querySelector('#amount');
    if(boolian == 'daramad'){
        arraydaramad[editIndex].title = titleinput.value;
        arraydaramad[editIndex].amount = Number(amountinput.value);
    }else if(boolian == 'hazine'){
        arrayhazine[editIndex].title = titleinput.value;
        arrayhazine[editIndex].amount = Number(amountinput.value);
    }
    closeModal();
    
    render();
}


function showModal(){
     document.querySelector('dialog').style.display = 'flex';

     

}
function closeModal(){
    document.querySelector('dialog').style.display = 'none';
   
}

function trash(element){
    let alert = confirm('مطمينی میحوای پاکش کنی؟');
    let index = element.id;

    if(alert){
    if(boolian == 'daramad'){
        arraydaramad.splice(index,1);
    }else if(boolian == 'hazine'){
        arrayhazine.splice(index,1);
    }
}
    saveToLocalStorage();
    render();
}

function removePlus(){
    const plus = document.querySelectorAll('.dfooter');
    for(let item of plus){
        item.classList.add('dis-none');
    }
    
}

function addPlus(){
    const plus = document.querySelectorAll('.dfooter');
    for(let item of plus){
        item.classList.remove('dis-none') ;
    }
    
}

function plus(){

    let inputTitle = document.querySelector('.title');
    let inputAmount = document.querySelector('.amount');

    let array = {};

    array = {
        title : inputTitle.value,

        amount : Number(inputAmount.value),
    }

    if(boolian == 'daramad'){
        arraydaramad.push(array);
    }else if(boolian == 'hazine'){
        arrayhazine.push(array);
    }
    render();
    inputTitle.value = ''; 
    inputAmount.value = '' ;

}

function printHazine(){

    const smallHazine = document.querySelector('#s1');

    smallHazine.innerHTML = 'تومان ۰';

    let number =  0 ;

    for(let item of arrayhazine){
        number += item.amount;
    }

    smallHazine.innerHTML = `${Number(number).toLocaleString('fa-IR')} تومان `; 
}

function printDaramad(){
     const smallHazine = document.querySelector('#s2');

    smallHazine.innerHTML = 'تومان ۰';

    let number = 0  ;

    for(let item of arraydaramad){
        number += item.amount;
    }

    smallHazine.innerHTML = `${Number(number).toLocaleString('fa-IR')} تومان `; 
}

function printDH(){
    const smallHazine = document.querySelector('#s3');

    smallHazine.innerHTML = 'تومان ۰';

    let numberDaramad  = 0 ;

    let numberHazine = 0 ;


    for(let item of arraydaramad){
        numberDaramad += item.amount;
    }
    for(let item of arrayhazine){
        numberHazine += item.amount;
    }

    smallHazine.innerHTML = `${(numberDaramad-numberHazine).toLocaleString('fa-IR')} تومان `;
    printProgress(numberDaramad,numberHazine);
}

function printProgress(numD,numH){
     const progress = document.querySelector('.progress-ring');


    if(numD === 0 && numH === 0){
        progress.style.background = '#ffff';
        return;
    }
    let total =(numD+numH);
   
    let hazinePercent = (numH / total) * 100;

    progress.style.background = `
        conic-gradient(
            #de1c1c  0% ${hazinePercent}%,
            #4caf50 ${hazinePercent}% 100% 
        )
    `;
}

function colorBlack(){
    const buttons = document.querySelectorAll('.btn-black');

    for(let item of buttons){
        item.classList.remove('mehdi');
    }
    for(let item of buttons){
        if(item.id == id){
            item.classList.add("mehdi");
        }
    }
 
    
}

function removeHover(lihover){
    if(boolian == 'hame'){
        for(let item of lihover){
        item.classList.add('disable-hover');
        }
    }
}

function render(){
    
    const ul = document.querySelector('#ul');
    ul.innerHTML = '';

    if(boolian == 'daramad'){
        printarray = arraydaramad;
         addPlus();
         
    }else if(boolian == 'hazine'){
        printarray = arrayhazine;
         addPlus();
         
    }else if(boolian == 'hame'){
        printarray = [...arraydaramad,...arrayhazine];
        removePlus();
        
    }

    printarray.forEach((item ,index)=>{
        ul.innerHTML +=`<li class="lihover">
        
         <div class="text">${item.title} : ${item.amount.toLocaleString('fa-IR')} تومان </div>
        <div class="parent">
            <div class="icon pointer" id=${index} onclick="edit(this)"><i class="fa-solid fa-pencil"></i>
            </div>
             <div id=${index} onclick="trash(this)" class="icon"  ><i class="fa-solid fa-trash" ></i>
        </div>
            </div>
        
        </li>`;
    });

    const lihover = document.querySelectorAll('.lihover');

    removeHover(lihover);

    printHazine();
    printDaramad();
    printDH();
    colorBlack();
    saveToLocalStorage();

}

function saveToLocalStorage(){

    let localArray = {
        
        arraydaramad : arraydaramad,

        arrayhazine : arrayhazine,

        printarray : printarray,

        boolian : boolian,

        id : id,

    }

    localStorage.setItem('ExpenseTracker',JSON.stringify(localArray));
}

window.addEventListener('load',()=>{
    const save = JSON.parse(localStorage.getItem('ExpenseTracker'));

    if(save){
        arraydaramad = save.arraydaramad;

        arrayhazine = save.arrayhazine;

        printarray = save.printarray;

        boolian = save.boolian;

        id = save.id;
    }
    
    render();
});