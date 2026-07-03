// let h1 = document.querySelector('h1')
// h1.textContent ='пока'

// let btn = document.querySelector('button')
// let body = document.querySelector('body')
// btn.addEventListener (
//     'click', () => {
//         body.style.backgroundColor = 'red'
//     }
// )

// let p = document.createElement('p')
// p.textContent = 'нажми на кнопку'
// body.appendChild(p)

// p.addEventListener(
//     'click', ()=>{
//         p.remove()
//     }
// )

///////////////////////////////////////////////
//////////////////////////////////////////////


let p1 = document.getElementById('p').textContent
console.log (p1)


/////////////////////////////////////////////////
////////////////////////////////////////////////


let p2 = document.getElementById('p')
let btnChangeP = document.querySelector('.changeP')
btnChangeP.addEventListener(
    'click', () => {
        if (p2.textContent === 'мир'){
        p2.textContent = 'world'
        }
        else {
            p2.textContent = 'мир'
        }
    }
)


////////////////////////////////////////////////
///////////////////////////////////////////////



let img = document.querySelector('img')
img.style.display = 'block'
img.style.marginTop = '70px'
img.addEventListener (
    'mouseenter', () =>{
        img.style.transform = 'scale(140%)'
    }
)
img.addEventListener (
    'mouseleave', () =>{
        img.style.transform = 'scale(100%)'
    }
)



///////////////////////////////////////////////////
//////////////////////////////////////////////////



let ul = document.querySelector('ul')
let btnUl = document.querySelector('.ul')
let li = document.createElement('li')
li.textContent = '5'
ul.appendChild(li)
li.classList.add ('hidden')
btnUl.addEventListener (
    'click', () =>{
        li.classList.toggle ('hidden')
})

/////////////////еще раз/////////////////////

let count = 5
let btnUl2 = document.querySelector('.ul2')
btnUl2.addEventListener (
    'click', ()=> {
        let a = document.createElement('li')
        a.textContent = count
        ul.appendChild(a)
        count++
    }
)

let btnUlRem = document.querySelector('.ulRem')
btnUlRem.addEventListener(
    'click', () => {
        ul.lastElementChild.remove()
    }
)




////////////////////////////////////////////////
///////////////////////////////////////////////




let input = document.querySelector('input')
let p3 = document.querySelector('.p3')
input.addEventListener(
    'input', () => {
        p3.textContent = input.value
    }
)


////////////////////////////////////////////////
///////////////////////////////////////////////


let form = document.querySelector('form')
let inName = document.querySelector('.in1')
let inAge = document.querySelector('.in2')
let div = document.querySelector('div')
form.addEventListener(
    'submit', (e) => {
        e.preventDefault()
        div.textContent = `${inName.value} ${inAge.value}`
        form.reset()
    }
)




//               ''''''                                                                                                                                                                                             dddddddd
//   iiii        '::::'                                                                                   tttt                             tttt            iiii                                                     d::::::d
//  i::::i       '::::'                                                                                ttt:::t                          ttt:::t           i::::i                                                    d::::::d
//   iiii        ':::''                                                                                t:::::t                          t:::::t            iiii                                                     d::::::d
//              ':::'                                                                                  t:::::t                          t:::::t                                                                     d:::::d
// iiiiiii      ''''           mmmmmmm    mmmmmmm             nnnn  nnnnnnnn       ooooooooooo   ttttttt:::::ttttttt              ttttttt:::::ttttttt    iiiiiiirrrrr   rrrrrrrrr       eeeeeeeeeeee        ddddddddd:::::d
// i:::::i                   mm:::::::m  m:::::::mm           n:::nn::::::::nn   oo:::::::::::oo t:::::::::::::::::t              t:::::::::::::::::t    i:::::ir::::rrr:::::::::r    ee::::::::::::ee    dd::::::::::::::d
//  i::::i                  m::::::::::mm::::::::::m          n::::::::::::::nn o:::::::::::::::ot:::::::::::::::::t              t:::::::::::::::::t     i::::ir:::::::::::::::::r  e::::::eeeee:::::ee d::::::::::::::::d
//  i::::i                  m::::::::::::::::::::::m          nn:::::::::::::::no:::::ooooo:::::otttttt:::::::tttttt              tttttt:::::::tttttt     i::::irr::::::rrrrr::::::re::::::e     e:::::ed:::::::ddddd:::::d
//  i::::i                  m:::::mmm::::::mmm:::::m            n:::::nnnn:::::no::::o     o::::o      t:::::t                          t:::::t           i::::i r:::::r     r:::::re:::::::eeeee::::::ed::::::d    d:::::d
//  i::::i                  m::::m   m::::m   m::::m            n::::n    n::::no::::o     o::::o      t:::::t                          t:::::t           i::::i r:::::r     rrrrrrre:::::::::::::::::e d:::::d     d:::::d
//  i::::i                  m::::m   m::::m   m::::m            n::::n    n::::no::::o     o::::o      t:::::t                          t:::::t           i::::i r:::::r            e::::::eeeeeeeeeee  d:::::d     d:::::d
//  i::::i                  m::::m   m::::m   m::::m            n::::n    n::::no::::o     o::::o      t:::::t    tttttt                t:::::t    tttttt i::::i r:::::r            e:::::::e           d:::::d     d:::::d
// i::::::i                 m::::m   m::::m   m::::m            n::::n    n::::no:::::ooooo:::::o      t::::::tttt:::::t                t::::::tttt:::::ti::::::ir:::::r            e::::::::e          d::::::ddddd::::::dd
// i::::::i                 m::::m   m::::m   m::::m            n::::n    n::::no:::::::::::::::o      tt::::::::::::::t                tt::::::::::::::ti::::::ir:::::r             e::::::::eeeeeeee   d:::::::::::::::::d
// i::::::i                 m::::m   m::::m   m::::m            n::::n    n::::n oo:::::::::::oo         tt:::::::::::tt                  tt:::::::::::tti::::::ir:::::r              ee:::::::::::::e    d:::::::::ddd::::d
// iiiiiiii                 mmmmmm   mmmmmm   mmmmmm            nnnnnn    nnnnnn   ooooooooooo             ttttttttttt                      ttttttttttt  iiiiiiiirrrrrrr                eeeeeeeeeeeeee     ddddddddd   ddddd
