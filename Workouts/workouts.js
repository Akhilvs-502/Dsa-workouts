// let quickSort=(arr)=>{
//     if(arr.length<=1)return arr
//     let pivot=arr[arr.length-1]
//     let leftArr=[]
//     let rightArr=[]
//     for(let i=0;i<arr.length-1;i++){
//         if(arr[i]<pivot){
//             leftArr.push(arr[i])
//         }else if(arr[i]>pivot){
//             rightArr.push(arr[i])
//         }
//     }

//     return [...quickSort(leftArr),pivot,...quickSort(rightArr)]

// }

// let res=quickSort([1,8,6,7,3,2,9,10])

// console.log(res)

// let selectionSort=(arr)=>{

//     for(let i=0;i<arr.length;i++){
//         let min=i
//         for(let j=i+1;j<arr.length;j++){
//          if(arr[j]<arr[min]){
//             min=j
//         }
//         }

//         [arr[i],arr[min]]=[arr[min],arr[i]]

//     }
//     return arr
// }

// let res=selectionSort([2,4,5,1,6,7,10,8])

// console.log(res)

// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//     }
// }

// class LinkedList{

//     constructor(node){
//         this.head=node
//     }

//     prepend(value){

//     const node=new Node(value)
//         if(!this.head){
//             this.head=node
//         }else{
//             node.next=this.head
//             this.head=node
//         }
//     }

//     append(value){
//         const node=new Node(value)
//         if(!this.head) this.head=node
//         else{
//             prev=this.head
//             while(prev.next){
//                 prev=prev.next
//             }
//             prev.next=node
//         }
//     }

//     reverse(){
//         let prev=null
//         let curr=this.head
//         while(curr){
//             let next=curr.next
//             curr.next=prev
//             prev=curr
//             curr=next
//         }
//         thi.head=prev
//     }

//     // using Recursion

//     reverse(){
//       function  reverseHelper(node){

//             if(!node || !node.next) return node

//         const lastHead=reverseHelper(node)

//         node.next.next=node
//         node.next=null
//         return lastHead
//         }

// this.head=reverseHelper(this.head)

//     }

// }

// // starting 1:00- i take  20 mints  shows more time solving problem

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

let head = new Node(10);
head.next = new Node(2);
head.next.next = new Node(2);
head.next.next.next = new Node(2);
head.next.next.next.next = new Node(2);
head.next.next.next.next.next = new Node(2);
head.next.next.next.next.next.next = new Node(2);
head.next.next.next.next.next.next.next = new Node(2);

// function middleFiveSum(list){

//     let slow=list
//     let fast=list
//     let length=0

//     while(slow){
//         slow=slow.next
//         length++
//     }

// let start=Math.floor((length/2))-2
// console.log(start,length)
// let sum=0
// let i=0
// let curr=list
// let count=0
// while(count<5 && curr){
//     if(start<=i){
//     sum+=curr.value
//     count++
//     }
//     curr=curr.next
//     i++
// }

// console.log(sum)
// }

// middleFiveSum(head)

// const isCyclic=(head)=>{

//     let slow=head
//     let  fast=head

//     while(fast && fast.next){
//         slow=slow.next
//         fast=fast.next.next
//         if(slow==fast) return true
//     }
//     return false

// }
// const result=isCyclic(head)
// console.log(result)

// class CircularQueue {
//   constructor(capacity) {
//     this.capacity = capacity;
//     this.items = new Array(capacity);
//     this.front = -1;
//     this.rear = -1;
//     this.size = 0;
//   }

//   enqueue(value) {
//     if (this.capacity === this.size) return false;
//     this.rear = (this.rear + 1) % this.capacity;
//     this.items[rear] = value;
//     this.size += 1;
//     if (this.front == -1) {
//       this.front = this.rear;
//     }
//   }
//   dequeue() {
//     if (this.size === 0) return false;
//     this.items[this.front] = null;
//     this.front = (this.front - 1) % this.capacity;
//     this.size -= 1;
//     if (this.size == 0) {
//       this.front = 0;
//       this.rear = 0;
//     }
//   }
// }

class HashTable {
  constructor(size) {
    this.hashTable = new Array(size);
    this.size = size;
  }

  _hash(key) {
    let idx = 0;
    for (let i = 0; i < key.length; i++) {
      idx += key.charCodeAt(i);
    }
    return idx % this.size;
  }

  set(key, value) {
    const index = this._hash(key);
    if (!this.hashTable[index]) {
      this.hashTable[index] = [[key, value]];
    } else {
      let bucket = this.hashTable[index];

      for (let arr of bucket) {
        if(arr[0]==key){
            arr[1]=value
            return
        }
      }

    this.hashTable[index].push([key,value])
    }
  }


  get(key){

    const index=this._hash(key)
    const bucket=this.hashTable[index]
    if(bucket){
     const found=    bucket.find(arr=>arr[0]==key)  
     return found[1] 
    }
    return undefined
  }



}

const table=new HashTable(10)

table.set("name","akhil")
table.set("name","appu")
let res=table.get("name")
let res1=table.get("namw")
console.log(res,res1);






//remove even duplicate

const removeEvenD=(arr)=>{
    let seen=new Set()
    let j=0
    for(let i=0;i<arr.length;i++){
        if(arr[i]%2==0){
            
        if(seen.has(arr[i])) continue
        else{
            seen.add(arr[i])
        }
        }
        arr[j]=arr[i] 
        j++
    }
    
    arr.length=j
    return arr
}

const res=removeEvenD([1,2,2,3,4,5,5,6,6,7,8,9,10])
console.log(res)



//LINKED LIST 
// CREATE TWO LIST MERGE IT AND SORT ANY WAY



class Node{
    constructor(value){
        this.value=value
        this.next=null
    }
}

class LinkedList{
    
    constructor(){
        this.head=null
    }
    
    prepend(value){
        const node=new Node(value)
    if(!this.head){
        this.head=node
    }else{
        node.next=this.head
        this.head=node
    }
    }
    
    append(value){
        const node=new Node(value)
    if(!this.head){
        this.head=node
    }else{
       let curr=this.head
        while(curr.next){
            curr=curr.next
        }
        curr.next=node
    }
    }
    

    
}


const list=new LinkedList()
const list2=new LinkedList()
list.append(1)
list.append(4)
list.append(3)
list.prepend(2)


list2.append(1)
list2.append(4)
list2.append(3)
list2.prepend(2)


  function merge(l1,l2){
      curr=l1
    while(curr.next){
        curr=curr.next
    }
    curr.next=l2
    return l1
    
}

const mergeList=merge(list.head,list2.head)
// console.log(mergeList)

const  mergeSort=(list)=>{
    if(!list|| !list.next) return list
    
    let slow=list
    let fast=list
    
    while(fast.next && fast.next.next){
        slow=slow.next
        fast=fast.next.next
    }
    let right=slow.next
    slow.next=null
    
  return sort(mergeSort(list),mergeSort(right))
    
}

function sort(l1,l2){

    const dummy=new Node(-1)
    let curr=dummy
    while(l1 && l2){
        
    if(l1.value<l2.value){
        curr.next=l1
        l1=l1.next
    }else{
        curr.next=l2
        l2=l2.next
    }
    curr=curr.next
    }
    
    curr.next =l1 || l2
    return dummy.next
}


let sortedList=mergeSort(mergeList)

const printList=(head)=>{
    let curr=head
    while(curr){
        console.log(curr.value)
        curr=curr.next
    }
}

// console.log(sortedList)
printList(sortedList)


