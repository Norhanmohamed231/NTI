

let btn = document.querySelector('#btn')

btn.onclick =function(){
    window.scrollY({
        top:0,
        behavior:'smooth'
    })
}


window.onscroll = function(){
        if(scrollY<=500){
            btn.style.display = 'block'
        }else{
            btn.style.display = 'none'
        }
    }