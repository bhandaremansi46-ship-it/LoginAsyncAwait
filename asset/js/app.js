const c1 = console.log

const emailcontrol = document.getElementById('email')
const passwordcontrol = document.getElementById('password')
const loginform = document.getElementById('loginform')

function redirectToDashboard(){
    c1('Welcom to DashBoard')
}



function login(email,password){
    return new Promise((resolve,reject)=>{
         setTimeout(() => {
        if(email === 'jhon@gmail.com' && password === 'zaq1ZAQ!'){
            let res =  'Login Successfully'
                resolve(res)
         
            
       
        }else{
            let err = 'Invalid email and password'
              reject(err)
        }

    }, 900);
    })
   
}

async function submit(eve){
    eve.preventDefault()
    let emailval = emailcontrol.value
    let passwordval = passwordcontrol.value
      try{
        let res = await login(emailval,passwordval)
        c1(res)
        loginform.reset()
      }catch(err){
        c1(err)
        loginform.reset()
      }finally{
        c1('Process Done !!')
      }
    
}


loginform.addEventListener('submit',submit)