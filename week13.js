
class Node {
    constructor(value) {
        this.value = value
        this.next = null
    }
}

// class LinkedList {
//     constructor(){
//         this.head=null
//         this.size=0
//     }

//     isEmpty(){
//         return this.size==0
//     }
//     getSize(){
//         return this.size
//     }
// // Add a node at the end & beginning
// // Big-O(1)
//     prepend(value){
//         let node=new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//         }
//         else{
//             node.next=this.head
//             this.head=node
//         }
//         this.size++
//     }
//     // Big-O(n)
//     append(value){
//         let node=new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//         }else{
//             let prev=this.head
//             while(prev.next){
//                 prev=prev.next
//             }
//             prev.next=node
//         }
//     }

//     insert(value,index){
//         if(index < 0 || this.size<index){
//             return
//         }if(index==0){
//             this.prepend(value)
//         }else{
//             const node=new Node(value) 
//             let pre=this.head
//             for(let i=0;i<index-1;i++){
//                 pre=pre.next
//             }
//             node.next=pre.next         //1,2,4,5,6 insert 8,9    find 5th next  add 6 th next to new node.next  and add 5thnext to node
//             pre.next=node
//             this.size++

//         }
//     }
// // Delete node with the value specified

//     removeFrom(index){
//         if(index <0 || this.size<=index){
//             return null
//         }
//         let removedNode
//         if(index===0){
//              removedNode=this.head
//             this.head=this.head.next
//         }
//         else{
//             let prev=this.head
//             for(let i=0;i<index-1;i++){
//                 prev=prev.next
//             }
//             removedNode=prev.next
//             prev.next=removedNode.next
//         }
//         this.size--
//         return removedNode
//     }
//     removeValue(value){
//         if(this.isEmpty()){
//             return null
//         }
//         if(this.head.value===value){
//             this.head=this.head.next
//              this.size--
//              return value
//         }
//         else{
//             let prev=this.head.next
//             while(prev.next && prev.next.value !=value){
//             prev=prev.next
//             }
//             if(prev.next){
//                 let removedNode=prev.next
//                 prev.next=removedNode.next
//                 this.size--
//                 return value
//             }
//             return null
//         }
//     }

//     search(value){
//         if(this.isEmpty()){
//             return -1
//         }
//         let i=0
//         let curr=this.head
//         while(curr){
//             if(curr.value==value){
//                 return i
//             }
//             curr=curr.next
//             i++

//         }
//         return -1




// // Print all elements by order & reverse by order
    // reverse(){
    //     let prev=null
    //     let curr=this.head
    //     while(curr){
    //         let next=curr.next
    //         curr.next=prev
    //         prev=curr
    //         curr=next
    //     }
    // this.head=prev
    // }


//     print(){
//         if(this.isEmpty()){
//             console.log("List empty");
//         }else{
//             let curr=this.head
//             let listValues=""
//             while(curr){
//                 listValues+=`${curr.value} `
//                 curr= curr.next
//             }
//          console.log(listValues);

//         }
//     }
// }





// let list =new LinkedList
// console.log("is Empty",list.isEmpty());
// console.log(list.getSize());
// list.prepend(1)
// list.print()
// list.prepend(2)
// list.prepend(3)
// list.prepend(4)
// list.print()
// list.append(5)
// list.append(6)
// list.append(7)
// list.print()
// list.insert(10,0)
// list.print()
// list.removeFrom(0)
// list.print()
// list.removeValue(4)
// list.print()
// console.log(list.search(2));
// list.reverse()
// list.print()




// ///linked list with HEAD and TAIL

// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//     }
// }

// class LinkedList{
//   constructor(){
//     this.head=null
//     this.tail=null
//     this.size=0
//   }
//   isEmpty(){
//     return this.size==0
//   }
//   prepend(value){
//     let node=new Node(value)
//     if(this.isEmpty()){
//         this.head=node
//         this.tail=node
//     }
//     else{
//         node.next=this.head
//         this.head=node
//     }
//     this.size++
//   }



//   append(value){
//     const node=new Node(value)
//     if(this.isEmpty()){
//      this.head=node
//      this.tail=node
//     }
//     else{
//         this.tail.next=node
//         this.tail=node
//     }
//     this.size++
//   }


//   removeFromfrond(){
//     if(this.isEmpty()){
//         return null
//     }
//     else{
//         let value=this.head.value
//         this.head=this.head.next
//         this.size--
//         return value
//     }
// }

//     removeFromEnd(){
//         if(this.isEmpty()){
//             return null
//         }
//         const value=this.tail.value
//         if(this.size==1){
//             this.head=null
//             this.tail=null
//         }
//             else{
//                 let pre=this.head
//                 while(pre.next!=this.tail){
//                     pre=  pre.next
//                 }
//                 pre.next=null
//             this.tail=pre

//         }

//         this.size-- 
//         return value
//     }
//     getSize(){
//         return this.size
//     }

//     print(){
//         let listedValues=""
//         if(this.isEmpty()){
//           console.log("empty list");
//         }else{
//             let  curr=this.head
//             while(curr){
//             listedValues+=`${curr.value} `
//             curr=curr.next
//             }

//         console.log(listedValues);


//         }
//     }
// }

// module.exports=LinkedList
// const list=new LinkedList()

// list.append(1)
// list.append(2)
// list.prepend(3)
// list.prepend(4)
// list.print()
// list.removeFromEnd()
// list.print()
// list.removeFromfrond()
// list.print()



// class Node{
//  constructor(value){
//     this.prev=null
//     this.value=value
//     this.next=null
//  }
// }


// class doublyLinkedList{
//     constructor(){
//         this.head=null
//         this.tail=null
//         this.size=0
//     }
//     append(value){
//     const node =new Node(value)
//         if(!this.head){
//             this.head=node
//             this.tail=node
//         }
//         else{
//             this.tail.next=node
//             node.prev=this.tail
//             this.tail=node
//         }
//     }
//     tranversFroward(){
//         let curr=this.head
//         while(curr){
//             console.log(curr.value);
//            curr= curr.next

//         }
//     }


// tranversbackward(){
// let curr=this.tail
//     while(curr){
//         console.log(curr.value);
//        curr= curr.prev
//     }
// }
// }


// const doubly =new doublyLinkedList()
// doubly.append(1)
// doubly.append(2)
// doubly.append(3)
// doubly.tranversFroward()
// doubly.tranversbackward()












