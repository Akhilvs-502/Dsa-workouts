



// //BUBBLE sort


// let array=[1,2,4,5,-1,-7,4,5,6]

// function bubbleSort(array){
// let swapped=false
//     do{
//         swapped=false
//         for(let i=0;i<array.length-1;i++){
//             if(  array[i]>array[i+1]){
//                 let tem=array[i]
//                 array[i]=array[i+1]
//                 array[i+1]=tem
//                 swapped=true
//                 console.log(i);
//             }
//         }
//     }while(swapped)
// }

// bubbleSort(array)
// console.log(array);


// // Big-o =O(n^2)



// function insertionSort(arr){
//     for(let i=1;i<arr.length;i++){
//         let key=arr[i]
//         j=i-1
//         while(j>=0 && arr[j]>key){
//             arr[j+1]=arr[j]
//             j--
//         }
//         arr[j+1]=key
//     }
//     return arr
// }


// let arr=[1,5,5,6,2,3,10]

// insertionSort(arr)

// console.log(arr);






// // insertion Sort
// function insertionSort(arr){
//     for(let i=1;i<arr.length;i++){
//         let key=arr[i]
//         let j=i-1
//         while( j>=0 && arr[j]>key){
//             arr[j+1]=arr[j]
//             j--
//         }
//         arr[j+1]=key
//     }
// return arr
// }

// let arr=[1,5,5,6,2,3,10]

// insertionSort(arr)
// console.log(arr);




// function selectionSort(arr){
//     for(let i=0;i<arr.length;i++){
//         let min=i
//         for(j=i+1;j<arr.length;j++){
//             if(arr[j]<arr[min]){
//                 min=j
//             }

//         }
//         [arr[i],arr[min]]=[arr[min],arr[i]]
//     }
//     return arr
// }

// let arr=[1,2,7,9,4,2,1,5,3,4]

// selectionSort(arr)
// console.log(arr);




// function mergeSort(arr) {
//     if (arr.length <= 1) {
//         return arr
//     }
//     let mid = Math.floor((arr.length) / 2);
//     return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)))

// }




// function merge(leftArr, rightArr) {
//     let i = 0
//     let j = 0
//     let mergeArray = []
//     // console.log(leftArr, rightArr);

    // while (leftArr.length > i && rightArr.length > j ) {
    //     if (leftArr[i] <=rightArr[j]) {
    //         mergeArray.push(leftArr[i])
    
    //         console.log(leftArr[i]);
    //         i++
    //     }
    //     else {
    //         mergeArray.push(rightArr[j])
    //         console.log(rightArr[j]);
            
    //         j++
    //     }
    // }

//     mergeArray = mergeArray.concat(leftArr.slice(i)).concat(rightArr.slice(j))
//     console.log(mergeArray);
    
//     return mergeArray
// }

// let arr = [3, 4, 5, 6, 3, 10, 4, 8, 7]
// // mergeSort(arr)
// console.log(mergeSort(arr));





// function quickSort(arr){
//     if(arr.length<2){
//         return arr
//     }
//     let left=[]
//     let right=[]
//     let pivot=arr[arr.length-1]
//     for(let i=0;i<arr.length-1;i++){
//         if(arr[i]<pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left),pivot,...quickSort(right)]
// }

// let arr=[2,4,5,8,94,3,2,32,54]
// console.log(quickSort(arr));





// 1. Using Arrays
// Pros: Simple to implement.
// Cons: Fixed size, potential for memory wastage.


// class Queue{
//     constructor(){
//         this.items=[]
//     }
//     enqueue(value){
//         this.items.push(value)
//     }
//     dequeue(value){
//         this.items.shift()
//     }
//     isEmpty(){
//         return this.items.length===0
//     }
//     peek(){
//         if(!this.isEmpty()){
//             return this.items[0]
//         }
//         return null
//     }
//     size(){
//         return this.items.length
//     }
//     print(){
//         console.log(this.items.toString());
        
//     }
// }

// const queue= new Queue()

// console.log(queue.isEmpty());
// queue.enqueue(5)
// queue.enqueue(4)
// queue.enqueue(2)
// queue.enqueue(8)
// queue.print()
// console.log(queue.isEmpty());
// console.log(queue.peek());
// console.log(queue.size());
// queue.dequeue()
// queue.print()



// queue implimentation optimised

// class Queue{
//     constructor(){
//         this.items={}
//         this.rear=0
//         this.frond=0
//     }

//     enqueue(element){
//         this.items[this.rear]=element
//         this.rear++
//     }
//     dequeue(element){
//        delete this.items[this.frond]
//        this.frond++
//     }
//     isEmpty(element){
//       return  this.rear-this.frond==0
//     }
//     peek(){
//         return this.items[this.frond]
//     }
//     size(){
//       return  this.rear-this.frond 
//     }
//     print(){
//         console.log(this.items);
        
//     }
// }



// const queue=new Queue()

// console.log(queue.isEmpty());
// queue.enqueue(2)
// console.log(queue.isEmpty());
// queue.enqueue(4)
// queue.enqueue(6)
// queue.print()
// console.log(queue.size());

// queue.dequeue()
// queue.dequeue()
// console.log(queue.peek());

// queue.print()




// class circularQueue{
//     constructor(capacity){
//         this.capacity=capacity
//         this.items=new Array(capacity)
//         this.size=0
//         this.rear=-1
//         this.front=-1

//     }
//     isFull(){
//        return this.size==this.capacity
//     }
//     enqueue(element){
//         if(this.capacity==this.size) return false
//         this.rear=(this.rear+1)%this.capacity
//         console.log(this.rear);

//         this.items[this.rear]=element
//         this.size+=1
//         if(this.front==-1){
//             this.front=this.rear
//         }
//     }
//     dequeue(){
//         if(this.size==0) return false
//         this.items[this.front]=null
//         this.front=(this.front+1)%this.capacity
//         this.size-=1
//         if(this.size==0){
//             this.rear=-1
//             this.front=-1
//         }
//   }
//   peek(){
//     if(this.size!=0){
//         return this.items[this.front]
//     }
//   }
//   print(){   
//     if(this.size==0){
        
//         console.log("Queue is empty");   
//     }
//     else{
//         let i
//         let str=""
//         for(i=this.front;i<=this.rear;i++){
//             str+=this.items[i]+" "           
//         }
//         str+=this.items[i]
//         console.log(str);   
//     }  
//   }

// } 




// const queue=new circularQueue(3)
// console.log(queue.isFull());
// queue.print()
// queue.enqueue(5)
// queue.enqueue(6)
// queue.enqueue(3)
// queue.enqueue(2)
// queue.enqueue(1)
// queue.print()
// // console.log(queue.peek());
// // queue.dequeue()
// // console.log(queue.isFull());
// // queue.enqueue(1)
// // queue.enqueue(1)
// // // queue.enqueue(1)

// // queue.print()
// // console.log(queue.peek());




// class Hashtable{
//     constructor(size){
//         this.table=new Array(size)
//         this.size=size
//     }
//     hash(key){
//         let total=0
//         for(let i=0;i<key.length;i++){
//         total+=key.charCodeAt(i)  
//     }  
//         return total % this.size
//     }
//     set(key,value){
//         const index=this.hash(key)
//         this.table[index]=value
//     }
//     get(key){
//         const index=this.hash(key)
//         return this.table[index]
//     }
//     remove(key){
//         const index=this.hash(key)
//         this.table[index]=undefined
//     }
//     display(){         
//         for(let i=0;i<this.table.length;i++){       
//             if(this.table[i]){
//                 console.log(i,this.table[i]);
                
//             }
//         }
//     }
// }


// const table=new Hashtable(50)
// table.set("name","akhil")
// table.set("Age","12")
// table.set("Place","manakkala")
// table.display()
// table.remove("name")
// console.log(table.get("Age"));


// table.display()


// //hash table collision

// class Hashtable{
//     constructor(size){
//         this.table=new Array(size)
//         this.size=size
//     }

//     hash(key){
//         let total=0
//         for(let i=0;i<key.length;i++){
//             total+=key.charCodeAt(i)
//         }
//         return total % this.size
//     }
//     set(key,value){
//         const index=this.hash(key)
//         const bucket=this.table[index]
//         if(!bucket){

//          this.table[index]=[[key,value]]   
//         }else{
//         let foundkey= bucket.find(arry=> arry[0]==key)
//         console.log(foundkey);
        
//         if(foundkey){
//             foundkey[1]=value
//         }else{
//             this.table[index].push([key,value])
//         }
        
//         }
//     }

//     display(){
//         for(let i=0;i<this.table.length;i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i]);
                
//             }
//         }
//     }
//     get(key){
//         const index=this.hash(key)
//         const bucket=this.table[index]
//         if(bucket){
//             const foundkey=bucket.find(arr=>arr[0]==key)
//             if(foundkey){
//                 return foundkey[1]
//             }
//         }
//         return undefined
//     }

//     remove(key){
//         const index=this.hash(key)
//         const bucket=this.table[index]
//         if(bucket){
//         const matchedArray= bucket.find(arr=>arr[0]==key)
//         if(matchedArray){
//             bucket.splice(bucket.indexOf(matchedArray),1)
//             // console.log( bucket.splice(bucket.indexOf(matchedArray),1));
            
//         }
//     }
// }
// }
    

// const table=new Hashtable(5)
// table.set("name","akhil")
// table.set("namee","appu")
// table.set("place","manakkala")
// table.set("place","manakkala")
// table.display()
// console.log(table.get("namee"));
// table.remove("name")
// table.display()



// class Stack{
//     constructor(value){
//         this.items=[]
//     }

//     isEmpty(){
//         return this.items.length===0
//     }

//     push(element){  
//             this.items.push(element)
//     }
//     pop(){
//         if(this.isEmpty()){
//             return false
//         }
//         this.items.pop()
//     }
//     peek(){
//         if(this.isEmpty()) return false
//         return this.items[this.items.length-1]
//     }
//     clear(){
//         this.items=[]
//     }
//     print(){
//         console.log([...this.items].reverse());
        
//     }
// }

// const stack=new Stack()

// console.log(stack.isEmpty());
// stack.push(1)
// stack.push(4)
// stack.push(5)
// console.log(stack.isEmpty());
// console.log(stack.peek());
// stack.print()
// stack.clear()




// // // Implement Stack using Queues


class StackUsingQueues{
    constructor(){
        this.items1=[]
        this.items2=[]
    }

    push(element){
        this.items1.push(element)
    }
    pop(){
        if(this.items1.length==0) return null
        while(this.items1.length>1){
            this.items2.push(this.items1.shift())
        }
        let removed = this.items1.shift();  //////////////////////////////////////////////////////////////////////////
        
      [this.items1,this.items2]=[this.items2,this.items1]
        return removed
    }
    top(){
        if(this.items1.length==0) return null
        while(this.items1.length>1){
            this.items2.push(this.items1.shift())
        }
        let top =this.items1[0]
        this.items2.push(this.items1.shift())
        console.log(this.items1);
        
        [this.items1,this.items2]=[this.items2,this.items1]
        return top
    }
    print(){
        console.log(this.items1);
        console.log(this.items2);
        
    }
}


const stackqueue=new StackUsingQueues()

stackqueue.push(1)
stackqueue.push(4)
stackqueue.push(7)
stackqueue.print()
stackqueue.pop()
stackqueue.print()
console.log(stackqueue.top());




// // Balanced Parentheses in JavaScript

// function isBalanced(s){
//     let stack=[]
//     let matchingBracket={
//         "(":")",
//         "[":"]",
//         "{":"}"
//     }
//     for(let char of s){
//         if(matchingBracket[char]){
//             stack.push(char)
//         }
//         if(char===")" ||char ==="}" || char ==="]"){        
            
//             if(stack.length==0||matchingBracket[stack.pop()]!=char){
//                 return false
//             }
//         }
//     }
// return stack.length===0
    
// }


// let s="({[{}]})"
// console.log(isBalanced(s));







// let matchingBracket={
//     "(":")",
//     "[":"]",
//     "{":"}"
// }


// stack=["{{}}"]
// console.log(matchingBracket[stack.pop()]);




// //hashing and rehasing

// class hashing{
//     constructor(value){
//         this.capacity=value
//         this.size=0
//         this.table=new Array(value)
//         this.loadFatorThreshold=0.7

//     }

//     hash(key){
//         let total=0
//     for(let i=0;i<key.length;i++){
//         total=(total*31+key.charCodeAt(i)) % this.capacity


//     }
//     return total
//     }

//     set(key,value){    
//         let index=this.hash(key)
//         let bucket=this.table[index]
//         if(!bucket){           
//             this.table[index]=[[key,value]]

//         }
//         else{
//         let foundkey= bucket.find(arr=>arr[0]==key)
//         if(foundkey){
//             foundkey[1]=value
//         }
//         else{
//             bucket.push([key,value])
//             this.size+=1
//         }
//         }

//         let threshold=this.size/this.capacity
//         if(this.loadFatorThreshold<threshold){
//             this.rehashing()
//         }
//     }

//     print(){
//         for(let i=0;i<this.table.length;i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i]);
                
                
//             }
            
//         }

//     }


//     rehashing(){
//         this.capacity=this.capacity*2
//         let oldTable=this.table

//         this.table=new Array(this.capacity)
//         for(let bucket of oldTable){
//             if(bucket){
//             for(let i=0;i<bucket.length;i++){                
//         let [key,value]=bucket[i]
//                 this.set(key,value)
//             }
//         }
//         }

//     }



// }


// let hash=new hashing(50)
// hash.set("name","akhil")
// // hash.set("nameeee","akhil")
// // hash.set("nam","akhil")
// // hash.set("na","akhil")
// // hash.set("nae","akhil")
// hash.print()
// hash.print()


// //reverse String using stack

// class Stack{
//     constructor(value){
//         this.items=[]
//     }

//     push(value){
    
//         this.items.push(value)
        
//     }
//     isEmpty(){
//         return this.items.length==0
//     }
//     pop(){
//         if(this.isEmpty()){
//             return false
//         }
//     return  this.items.pop()
    
//     }

//     reverse(str){
//         let rev=''
//     let stack= new Stack()
//     for(let char of str){
//         stack.push(char)
        
//     }
    
    
//     while(!stack.isEmpty()){  
//           rev+=stack.pop()
//         }
//         console.log(rev);
//     }
//     print(){
//         console.log(this.items);
        
//     }
// }

// const stack=new Stack()
// let str="english"
// stack.reverse(str)
// stack.print()

