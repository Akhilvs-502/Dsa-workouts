

let debounce=(callback,time)=>{
    
    let timeout=0
    
return (...arg)=>{
    clearTimeout(timeout)
     timeout= setTimeout(()=>{
        callback(...arg)
    },time)
}
    
}

function sum(a,b){
    console.log("haii",a+b)
}



const debounceFunction=debounce(sum,2000)

debounceFunction(10,122)
debounceFunction(11,11)




const trottling=(callback,time)=>{
    
    let lastRun=0
    return (...arg)=>{
        let now=new Date()
        if(now-lastRun>time){
        callback(...arg)
        lastRun=now
        }
        
    }
}

function sumTwo(a,b){
    console.log(a+b)
}

let trotleFunction=trottling(sumTwo,2000)
trotleFunction(1,2)
trotleFunction(10,2)

setTimeout(()=>trotleFunction(10,11),3000)




