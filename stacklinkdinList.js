// const LinkedList =require("./week13")

// class LinkedListStack{
//     constructor(){
//     this.list=new LinkedList()
//     }
//     push(value){
//     this.list.prepend(value)
//     }
//     pop(value){
//     return this.list.removeFromfrond()
//     }
//     peek(){
//     return this.list.head.value
//     }
//     isEmpty(){
//     return this.list.isEmpty()
//     }
//     getSize(){
//    return this.list.getSize()
//     }
//     print(){
//     this.list.print()
//     }
// }

// const stack=new LinkedListStack()
// console.log(stack.isEmpty());

// stack.push(1)
// stack.push(2)
// stack.push(3)
// console.log(stack.getSize())
// stack.print()
// stack.pop()


// // console.log(LinkedList);
// stack.print()
// console.log(stack.peek());




//Linkedlist QUEUE
const LinkedList =require("./week13")

class LinkedListStack{
    constructor(){
    this.list=new LinkedList()
    }
    enqueue(value){
    this.list.append(value)
    }
    dequeue(value){
    return this.list.removeFromfrond()
    }
    peek(){
    return this.list.head.value
    }
    isEmpty(){
    return this.list.isEmpty()
    }
    getSize(){
   return this.list.getSize()
    }
    print(){
    this.list.print()
    }
}

const queue=new LinkedListStack()
console.log(queue.isEmpty());

queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
console.log(queue.getSize())
queue.print()
queue.dequeue()


// console.log(LinkedList);
queue.print()
console.log(queue.peek());