// // array tranversal
// let array=[1,2,4,5,6,7,8]

// for(let elm of array){
//     console.log(elm);

// }

// // array reverse
// let array2=[1,2,3,4,5,6,7]

// array2=array2.reverse()
// console.log(array2);

// //find maximum element in array

// let array3=[1,3,4,6,7]
// let max=Math.max(...array3)
// console.log(max);


// //

// //check palindrome

// // let str="malayalasm";

// function isPalindrome(str){
// let res=str.split("").reverse().join("")
// return res==str

// }

// console.log(isPalindrome("malayalam"));
// console.log(isPalindrome("english"));


// //Count vowels

// function countVowels(str){
//     let count=0
//     let vowels="aeiouAEIOU"
//     for(let elm  of str){
//        if( vowels.includes(elm)){
//         count++
//        }

//     }
//     return count
// }

// console.log(countVowels("asdfaAZsEIO"));



// // Count the occurrence of each character in a string.

// function occurrence(str){

//  let res=str.split("").reduce((acc,elm)=>{
//  acc[elm]=acc[elm] ? acc[elm]+1:1
//  return acc
//     },{})
// return res
// }

// console.log(occurrence("Asddsasdfas"));




// //Linear Search

// function linearSearch(arr,target){

//     for(let i=0;i<arr.length;i++){
//         if(arr[i]==target){
//             return i
//         }
//     }
//     return -1
// }

// console.log(linearSearch([1,2,3,4,5,6,7],3));

// // Find all occurrences of an element in an array:

// function linearSearchMultiple(arr,target){
//     let indices=[]
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]===target){
//             indices.push(i)
//         }
//     }
//     return indices.length>0 ? indices :-1
// }

// console.log(linearSearchMultiple([1,2,3,5,6,7,1,2,4,2],2));


// // Find the Largest Element in an Array using Linear Search
// function linearSearchLargestNumber(arr){
//     let largest=arr[0]
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>largest){
//             largest=arr[i]
//         }
//     }
//     return largest
// }

// console.log(linearSearchLargestNumber([1,2,3,5,6,7,1,2,4,2]));






// //BINARY SEARCH


// // Search for an element in a sorted array:

// function binearySearch(arr,target){
//     let left=0
//     let right=arr.length-1
//     while(left<=right){
//         let mid=Math.floor((left+right)/2)
//         if(arr[mid]==target){
//             return mid
//         }
//         if(arr[mid]>target){
//             right=mid-1
//         }
//         if(arr[mid]<target){
//             left=mid+1  
//         }

//     }
//     return -1
// }

// console.log(binearySearch([1,2,3,5,7,8],8));


// // Problem Statement: Implement a function that finds the square root of a given positive integer n using Binary Search.
// //  Return the integer part of the square root.



// function sqrt(n){
//     let left=0
//     let right=n
//     while(left<=right){
//         let mid=Math.floor((left+right)/2)
//         let sqrt=mid*mid
//         if(sqrt==n){
//             return mid
//         }
//         if(sqrt>n){
//             right=mid-1
//         }
//         if(sqrt<n){
//             left=mid+1  
//         }

//     }
//     return -1
// }

// console.log(sqrt(25));





// // recursive Binary search 


// function recursiveBinarySearch(arr,target,firstIndex=0,lastIndex=arr.length-1){
//     if(firstIndex>lastIndex){
//         return -1
//     }
//  let middleIndex=Math.floor((firstIndex+lastIndex)/2)
//  if(target==arr[middleIndex]){
//      return middleIndex
//  }

//  if(target<arr[middleIndex]){
//  return recursiveBinarySearch(arr,target,firstIndex,middleIndex-1)
//  }
//  else{
// return recursiveBinarySearch(arr,target,middleIndex+1,lastIndex)
//  }
// }

// console.log(recursiveBinarySearch([1,2,4,6,7,9],7))




// ///////////////////////////////////
// // Recursion



// function recursiveFibonacci(n){
//     if(n<2){
//         return n
//     }
//     else{
//         return recursiveFibonacci(n-1)+recursiveFibonacci(n-2)
//     }
// }
// console.log(recursiveFibonacci(5));

// //O(n^2)

// function recursiveFactorial(n){
//     if(n<2){
//         return 1
//     }
//     else{

//         return n*recursiveFactorial(n-1)
//     }
// }
// console.log(recursiveFactorial(5));



// // Find the sum of the first n natural numbers.

// function sumOfNaturalNumber(n){
//     if(n<2){
//         return n
//     }else{
//         return n+sumOfNaturalNumber(n-1)
//     }
// }

// console.log(sumOfNaturalNumber(2));






function isPalindrome(str){
    if(str.length<=1) return true
    if(str[0]!==str[str.length-1]) return false
    else{
        return isPalindrome(str.slice(1,-1))
    }
}


console.log(isPalindrome("malayalam"));



// Occurence of specific charactor

// function occurrence(string,target){

//     if(string.length==0) return true
//     let occurrence=0
//     for(let char of string){
//         if(char==target){
//             occurrence+=1
//         }
//     }
//     console.log(occurrence);

// }

// occurrence("akhiiil","i")



// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//     }
// }


// class linkedList{
//     constructor(){
//         this.head=null
//     }


//     prepend(value){
//         const node=new Node(value)
//         if(!this.head){
//            this.head=node
//         }else{
//             node.next=this.head
//             this.head=node

//         }
//     }


//     append(value){
//         const node=new Node(value)
//         if(!this.head){
//             this.head=node
//         }
//         else{
//             let prev=this.head
//             while(prev.next){
//                prev=prev.next
//             }            
//             prev.next=node

//         }

//     }
//     insert(value,index){
//         const node=new Node(value)
//         if(!this.head){
//             this.head=node
//         }
//         else{
//             let pre=this.head
//             for(let i=0;i<index-1;i++){
//                pre=pre.next
//             }
//             node.next=pre.next
//             pre.next=node


//         }
//     }
//     print(){
//         let str=""
//         let curr=this.head
//         while(curr){
//          str+=`${curr.value} `
//         curr= curr.next
//         }
//         console.log(str);

//     }

//     getSize(){
//         if(!this.head){
//             return 0
//         }
//         else{
//             let size=0
//             let curr=this.head
//             while(curr){
//                 curr=curr.next
//                 size++
//             }
//             return size
//         }
//     }
//     removeFrom(index){
//         if(!this.head){
//             return null
//         }if(index<0 || index>= this.getSize()){
//             this.head=null
//         }
//         if(index==0){
//             let removedNode=this.head
//             this.head=this.head.next
//             return  removedNode
//         }else{
//             let prev=this.head
//             for(let i=0;i<index-1;i++){
//                 prev=prev.next
//             }
//             console.log(prev);

//             let removedNode=prev.next
//             prev.next=prev.next.next
//             return  removedNode
//         }
//     }
//         removeFromValue(value){
//             if(!this.head){
//                 return null
//             }if(this.head.value==value){
//                 this.head=this.head.next
//                 return value
//             }
//             let pre=this.head
//             while(pre.next && pre.next.value!=value){
//             pre= pre.next
//             }
//             if(pre.next){
//                 pre.next=pre.next.next
//                 return value
//             }
//             return null
//         }

//         search(value){
//             if(!this.head){
//                 return -1
//             }else{
//                 let curr=this.head
//                 let i=0
//                 while(curr){
//                     if(curr.value==value){
//                         return i
//                     }
//                     i++
//                     curr=curr.next
//                 }
//                 return -1
//             }
//         }
//         reverse(){
//             if(!this.head || this.getSize==1){
//                 return this.head
//             }else{
//                 let pre=null
//                 let curr=this.head
//                 while(curr){
//                     let next=curr.next
//                     curr.next=pre
//                     pre=curr
//                     curr=next
//                     // curr=next

//                 }
//                 this.head=pre

//             }

//         }

//         removeLastOcurrenct(value){
//             if(!this.head){
//                 return null
//             }
//             else{
//                 let tem=null
//                 let curr=this.head.next
//                 let pre=this.head
//                 while(curr){
//                     if(curr.value==value){
//                         tem=pre
//                     }
//                     pre=curr
//                     curr=curr.next
//                 }
//                 if(!tem && this.head.value===value){
//                     this.head=this.head.next
//                 }
//                 if(tem){
//                 tem.next=tem.next.next
//                 }
//             }
//         }
//     }


// const list=new linkedList()
// list.prepend(2)
// list.prepend(5)
// list.prepend(4)
// list.prepend(6)
// list.prepend(3)
// list.prepend(2)
// list.append(6)
// list.insert(20,2)
// list.print()
// list.removeFrom(1)
// console.log(list.getSize());
// list.print()
// list.removeFromValue(4)
// list.print()
// console.log(list.search(6));
// list.reverse()
// list.removeLastOcurrenct(2)
// list.print()


// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//     }
// }

// class linkedList{
//     constructor(){
//         this.head=null
//         this.tail=null

//     }

//     append(value){
//         const node=new Node(value)
//         if(!this.head){
//             this.head=node
//             this.tail=node
//         }
//         else{
//             this.tail.next=node
//             this.tail=node


//         }
//     }
//     print(){
//         let curr=this.head
//         let str=""
//         while(curr){
//         str+=`${curr.value} `
//         curr=curr.next
//         }
//         console.log(str);

//     }

//     prepend(value){
//     const node=new Node(value)
//         if(!this.head){
//             this.head=node
//             this.tail=node
//         }
//         else{
//             node.next=this.head
//             this.head=node
//         }
//     }
//     getSize(){
//         if(!this.head){
//             return 0
//         }
//         else{
//             let curr=this.head
//             let i=0
//             while(curr){
//                 i++
//                 curr=curr.next
//             }
//             return i
//         }
//     }
//     removeFromEnd(){
//         if(!this.head){
//             return null
//         }
//         if(this.getSize()==1){
//             this.head=null
//             this.tail=null            
//             return this.head
//         }
//         else{

//             let curr=this.head
//             while(curr.next!=this.tail){
//                 curr=curr.next
//             }
//             curr.next=null
//             this.tail=curr
//             console.log(curr);
//             return curr

//         }

//     }
//     removeFromStart(){
//         if(!this.head){
//             return null
//         }
//         else{
//             this.head=this.head.next
//             return this.head.value
//         }
//     }


// }


// const list =new linkedList()
// list.append(1)
// list.append(2)
// list.append(4)
// list.append(5)
// // list.prepend(7)
// // list.prepend(8)
// // list.prepend(9)
// list.print()
// console.log(list.getSize());
// list.removeFromEnd()
// list.print()
// list.removeFromStart()
// list.print()


// class Node{
//     constructor(value){
//         this.prev=null
//         this.value=value
//         this.next=null
//     }
// }

// class linkedList{
//     constructor(){
//         this.head=null
//         this.tail=null
//     }

//     prepend(value){
//         const node=new Node(value)
//         if(!this.head){
//             this.head=node
//             this.tail=node
//         }else{
//            node.next=this.head
//            this.head.prev=node
//            this.head=node

//         }

//     }
//     print(){
//         if(!this.head){
//             return 0
//         }
//         else{
//             let str=""
//             let curr=this.head
//             while(curr){
//                 str+=`${curr.value} `
//                 curr=curr.next
//             }
//             console.log(str);

//         }
//     }

//     append(value){
//         const node=new Node(value)
//         if(!this.head){
//             this.head=node
//             this.tail=node
//         }
//         else{
//             this.tail.next=node
//             this.tail=node
//         }
//     }
// }


// const list=new linkedList()

// list.append(1)
// list.append(2)
// list.append(3)
// list.append(5)
// list.prepend(1)
// list.prepend(2)
// list.prepend(3)
// list.prepend(5)
// list.print()

// class Node {
//     constructor(value) {
//         this.value = value
//         this.next = null
//     }
// }

// class linkedList {
//     constructor() {
//         this.head = null
//     }

//     append(value) {
//         const node = new Node(value)
//         if (!this.head) {
//             this.head = node
//         }
//         else {
//             node.next = this.head
//             this.head = node
//         }
//     }
//     print() {
//         let str = ""
//         let curr = this.head
//         while (curr) {
//             str += `${curr.value} `
//             console.log(curr.value);

//             curr = curr.next
//         }
//     }

//     // isPalindrome() {
//     //     if (!this.head || !this.head.next) return true
//     //     else {
//     //         let slow = this.head
//     //         let fast = this.head
//     //         console.log("SD");

//     //         while (fast && fast.next) {
//     //             slow = slow.next
//     //             fast = fast.next.next

//     //         }

//     //         let first = this.head
//     //         let curr = this.head
//     //         let prev = null
//     //         while (curr.next != slow) {
//     //             let next = curr.next       //if even fast is null

//     //             curr.next = prev
//     //             prev = curr
//     //             curr = next
//     //         }
//     //         let firstHaf = curr.next
//     //         let secondHaf = slow

//     //         console.log(firstHaf.value, secondHaf.value);
//     //         while (secondHaf) {
//     //             console.log(firstHaf.value, secondHaf.value);
//     //             if (firstHaf.value != secondHaf.value) {
//     //                 console.log("not palidrome");
//     //                 return false
//     //             }
//     //             firstHaf = firstHaf.next
//     //             secondHaf = secondHaf.next
//     //         }
//     //         console.log("is palidrome");
//     //         return true





//     //     }
//     // }

//     arrayIntoLinkedList(arr){ 
//         for( let value of arr){
//         let node=new Node(value)
//         if(!this.head){
//             this.head=node
//         }
//         else{
//             node.next=this.head
//             this.head=node
//         }
//     }
//     }

//     // Write a program to remove duplicates in a sorted singly linked list

//     removeDuplicate(){
//         let curr=this.head
//         while(curr.next){
//         if(curr.value==curr.next.value){
//             console.log("value");
//             curr.next=curr.next.next
//         }else{

//             curr=curr.next
//         }
//     }
// }
// }



// const list = new linkedList()
// // list.append(1)
// // list.append(2)
// // list.append(3)
// // list.append(5)
// // list.append(3)
// // list.append(3)
// // list.append(2)
// // list.append(1)
// // list.append(7)
// // list.print()

// // list.isPalindrome()

// list.arrayIntoLinkedList([1,2,2,3,3,4,5,6,7,7,7,7,7,7,8,9,9])
// list.print()
// console.log("--------_______---------");
// list.removeDuplicate()
// list.print()




// //// Write a function to replace each alphabet in the given string with another alphabet occurring at the n-th position from each of them.


// function replaceAlphabet(str,position){
//     let result=""
//     for(let char of str){
//         if(char>="a" && char <="z"){
//         let nth=char.charCodeAt(0)+position
//         result+=String.fromCharCode(nth)
//     }
        
//     }
//     console.log(result);

// }


// replaceAlphabet("abcf ghi",1)








// function recursiveFib(n){
//     if(n<2){
//         return n
//     }else{
//         return recursiveFib(n-1)+recursiveFib(n-2)
//     }
    
// }

// console.log(recursiveFib(6))


// function linearSearch(arr,target){
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]==target){
//             return i
//         }
//     }
//  return -1
// }



// console.log(linearSearch([1,2,3,4,6,6,7,8],1))




// //bineray searych in a sorted array
// function binearySearch(arr,target){

// let firstIndex=0
// let lastIndex=arr.length-1
// while(firstIndex<=lastIndex){

//     let middleIndex=Math.floor(((firstIndex+lastIndex)/2))
    
//     if(arr[middleIndex]===target){
//         return true
//     }
//     if(arr[middleIndex]<target){       
//         firstIndex=middleIndex+1
//     }if(arr[middleIndex]>target){
//         console.log("2");
//         lastIndex=middleIndex-1
//     }
// }
// return -1

// }

// console.log(binearySearch([1,2,3,4,5,6,7,1],4))







// //remove vowels form the string


// let str="aaaiiiooouuAAAIIIOdfff"
// console.log()
// let vowels='AEIOUaeiou'
// let ans=str.split("").filter(char=>{return !vowels.includes(char)})
// console.log(ans.join(""))


// let result=""
// for(let char of str){
//     if(!vowels.includes(char)){
//     result+=char
        
//     }
// }
// console.log(result)


// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//     }
// }


// class linkedList{
//     constructor(){
//         this.head=null
//     }


//     print(){
//         let str=""
//         if(!this.head){
//             console.log("linked list is empty");   
//         }
//         else{
//             let curr=this.head
//             while(curr){
//                 str+=`${curr.value} `
//                 curr=curr.next
//             }
//         }

//         console.log(str);
        
//     }
//     prepend(value){
//         const node=new Node(value)
//         if(!this.head){
//             this.head=node
//         }
//         else{
//             node.next=this.head
//             this.head=node

//         }
//     }

//     removeMiddle(){
//         if(!this.head &&!this.head.next){
//             console.log("list is too short to remove middle");
//             return false
            
//         }
//     let fast=this.head
//     let slow=this.head
//     let prev
//     while(fast&& fast.next){
//         prev=slow
//         slow=slow.next
//         fast=fast.next.next

//     }
//     prev.next=slow.next
//     console.log(fast);
//     console.log(slow);
    
//     }

// //delete element form linked list using recursion
// removeUseRecursion(value){
//     if(!this.head){
//         return false
//     }
//     if(this.head.value==value){
//         this.head
//     }
// }





// removeElement(value){
//     if(!this.head){
//         this.head=null
//         return false
//     }
//     if(this.head.value==value){
//        this.head=this.head.next
//        return true
//     }
    
//     let curr=this.head.next
//     let pre=this.head
//     while(curr){
//         if(curr.value===value){
//             pre.next=pre.next.next
//         }
//     curr=curr.next
//     pre=pre.next
//     }
// }



// isPalidrome(){
//     if(!this.head && !this.head.next){
//         console.log("SDf");
        
//         return true
//     }else{
//         let fast=this.head
//         let slow=this.head
    
//         while(fast && fast.next){
//             slow=slow.next
//             fast=fast.next.next
//         }
// let prev=null
//         while(slow){
//             let next=slow.next
//             slow.next=prev
//             prev=slow
//         slow=next
//         }

// let left=this.head
// let right=prev
// while(right){
//     console.log(right.value);
//     console.log(left.value);
    
//   if(left.value!==right.value){
//     return false
//   }
//     left=left.next
//     right=right.next

// }
// console.log("sdf");

// return true
//     }
// }




// }

// const list=new linkedList()

// list.prepend(1)
// list.prepend(2)
// list.prepend(3)
// list.prepend(2)
// // list.prepend(7)
// list.prepend(1)
// list.print()
// // list.removeMiddle()
// // list.print()
// // list.removeElement(3)
// list.print()
// console.log(list.isPalidrome());






// function anagramCheck(firstStr,secondStr){
//     if(firstStr.length!=secondStr.length){
//         return false
//     }
//     else{
//         for(let char of firstStr){
//             if(!secondStr.includes(char)){
//             return false
//             }
//         }
//         return true
//     }
// }

// console.log(anagramCheck("eAt","Ate"))




// function recursionFlaat(arr){
// let result=[]
// for( let elem of arr){
//     if(Array.isArray(elem)){
//     result= result.concat(recursionFlaat(elem))
//     }else{

//         result.push(elem)
//     }
// }

// return result


// }


// console.log(recursionFlaat([1,2,3,4,[1,2,3,4,[4,5]]]));


// //linear search using recurtion

// function linearSearch(arr,target){
//     if(arr[0]){
//    if(arr[0]==target){
//        return true
//    }
//    arr.shift()
//    return linearSearch(arr,target)
// }else{
//    return false
// }
// }
// console.log(linearSearch([1,2,3,4,5],4))




// //bubble Sort  -normal way use do-while is eficent

// function bubbleSort(arr){
    
//     let flag=true
//     while(flag){
//         flag=false
//         for(let i=1;i<arr.length;i++){
//             console.log(arr[i]);
//             if(arr[i-1]>=arr[i]){
//             let tem=arr[i-1]
//             arr[i-1]=arr[i]
//             arr[i]=tem
//             flag=true
//         }
//     }
// }
// }


// let arr=[1,2,5,3,8,6,7]
// bubbleSort(arr)
// console.log(arr);


// //bubble Sort DO-WHILE more optimized

// function bubbleSort(arr){
//     let swaped=false
//     do{
//         swaped=false
//         for(let i=0;i<arr.length-1;i++){
//             if(arr[i]>arr[i+1]){
//                 let tem=arr[i]
//                 arr[i]=arr[i+1]
//                 arr[i+1]=tem
//                 swaped=true
//         }
//     }
// }while(swaped)
// }

// let arr=[1,2,8,4,2,3,9,6,7]
// bubbleSort(arr)
// console.log(arr);


// //insertion SORT

// function insertionSort(arr){
//     for(let i=1;i<arr.length;i++){
//         let j=i-1
//         let tem=arr[i]
//     while(j>=0 && arr[j]<tem){
//         arr[j+1]=arr[j]
//         j--;
//     }
//     arr[j+1]=tem
// }
// }
// let arr=[1,4,2,7,8,5,6,9,3]
// insertionSort(arr)
// console.log(arr);



// //SELECTION SORT

// function selectionSort(arr){

//     for(let i=0;i<arr.length;i++){
//         let tem=i
//         for(let j=i+1;j<arr.length;j++){
//            if(arr[tem]>arr[j]){
//             tem=j
//            }
//         }  

//       [arr[i],arr[tem]]=[arr[tem],arr[i]]
//     }
// }

// let arr=[1,2,4,5,3,2,9,4,2,6]
// selectionSort(arr)
// console.log(arr);


//Quick Sort

// function quickSort(arr){
//     if(arr.length<2){
//         return arr
//     }
//   let left=[]
//   let right=[]
//   let pivot=arr[arr.length-1]
// for(let i=0;i<arr.length-1;i++){
//     if(pivot>arr[i]){
//         left.push(arr[i])
//     }else{
//         right.push(arr[i])
//     }    
// }
// // console.log(left,right);
// return [...quickSort(left),pivot,...quickSort(right)]

// }
// let arr=[1,4,10,3,8,9,5,6,7]
// console.log(quickSort(arr));


//mergeSort

// function mergeSort(arr){

//     if(arr.length<=1){
//         return arr
//     }
   
//     let mid=Math.floor((arr.length)/2)

//     return merge(mergeSort(arr.slice(0,mid)),mergeSort(arr.slice(mid)))
// }

// function merge(leftArr,rightArr){
//     let i=0
//     let j=0
//     let mergedArray=[]
//    while(leftArr.length>i && rightArr.length >j){
//     if(leftArr[i]<=rightArr[j]){
//         mergedArray.push(leftArr[i])
//         i++
//     }else{
//         mergedArray.push(rightArr[j])
//         j++
//     }
//    }
//  mergedArray=mergedArray.concat(leftArr.slice(i)).concat(rightArr.slice(j))
// //    console.log(mergedArray);
//    return mergedArray
// }

// let arr=[1,4,5,7,8,4,3,9]
// console.log(mergeSort(arr));
// // console.log(arr.slice(5));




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




// // Merge two sorted arrays: Merge [1, 3, 5] and [2, 4, 6] into a single sorted array using Merge Sort.
// function merge(left ,right){
//     let i=0
//     let j=0
//     let mergeArray=[]
//     while(left.length>i && right.length>j){
//         if(left[i]<right[j]){
//             mergeArray.push(left[i])
//             i++
//         }else{
//             mergeArray.push(right[j])
//             j++
//         }

//     }
//     mergeArray=mergeArray.concat(left.slice(i)).concat(right.slice(j))
// return mergeArray
// }
// let arr1= [1, 3, 5]
//  let arr2= [2, 4, 6]

// console.log(merge(arr1,arr2));



// function quickSort(arr){
//     if(arr.length<2){
//         return arr
//     }

//     let pivot=arr[arr.length-1]
//     let leftArr=[]
//     let rightArr=[]
// for(let i=0 ;i<arr.length-1;i++){
//     if(pivot>arr[i]){
//         leftArr.push(arr[i])
//     }else{
//         rightArr.push(arr[i])
//     }

// }
// return [...quickSort(leftArr),pivot,...quickSort(rightArr)]
// }


// let arr=[1,8,3,7,9,3,4,6]
// console.log(quickSort(arr));

// // console.log(arr);




// class CircularQueue {
//     constructor(capacity) {
//         this.capacity = capacity;
//         this.items = new Array(capacity);
//         this.size = 0;
//         this.rear = -1;
//         this.front = -1;
//     }

//     isFull() {
//         return this.size === this.capacity;
//     }

//     isEmpty() {
//         return this.size === 0;
//     }

//     enqueue(element) {
//         if (this.isFull()) {
//             console.log("Queue is full. Cannot enqueue.");
//             return false;
//         }
//         this.rear = (this.rear + 1) % this.capacity;
//         this.items[this.rear] = element;
//         this.size++;
//         if (this.front === -1) {
//             this.front = this.rear;
//         }
//         return true;
//     }

//     dequeue() {
//         if (this.isEmpty()) {
//             console.log("Queue is empty. Cannot dequeue.");
//             return false;
//         }
//         const dequeuedElement = this.items[this.front];
//         this.items[this.front] = null;
//         this.front = (this.front + 1) % this.capacity;
//         this.size--;
//         if (this.size === 0) {
//             this.front = -1;
//             this.rear = -1;
//         }
//         return dequeuedElement;
//     }

//     peek() {
//         if (!this.isEmpty()) {
//             return this.items[this.front];
//         }
//         console.log("Queue is empty. Nothing to peek.");
//         return null;
//     }

//     print() {
//         if (this.isEmpty()) {
//             console.log("Queue is empty.");
//             return;
//         }
//         let str = "";
//         for (let i = 0; i < this.size; i++) {
//             str += this.items[(this.front + i) % this.capacity] + " ";
//         }
//         console.log(str.trim());
//     }
// }

// // Example Usage
// const queue = new CircularQueue(3);

// console.log(queue.isFull()); 
// queue.print(); 

// queue.enqueue(5);
// queue.enqueue(6);
// queue.enqueue(3);
// queue.print(); 

// console.log(queue.isFull()); 
// queue.enqueue(2); 

// console.log(queue.peek());

// queue.dequeue();
// queue.print(); 

// queue.enqueue(7);
// queue.print(); 



// function bubbleSort(arr){
//     let swaped
//     do{
//         swaped=false
//         for(let i=0;i<arr.length;i++){
//             if(arr[i]>arr[i+1]){
//                 let tem=arr[i]
//                 arr[i]=arr[i+1]
//                 arr[i+1]=tem
//                 swaped=true
//             }

//         }
//     }while(swaped)
// }


// let arr=[1,5,9,4,6,7,4,6]
// bubbleSort(arr)
// console.log(arr);


// function insertion(arr){
//     for(let i=1;i<arr.length;i++){
//         let j=i-1
//         let min=arr[i]
//         while(j>=0 && arr[j]>min){
//             arr[j+1]=arr[j]
//             j--
//         }
//         arr[j+1]=min
//     }
// }

// let arr1=[10,4,8,7,4,67,]

// insertion(arr1)
// console.log(arr1);



// function selectionSort(arr){
//     for(let i=0;i<arr.length;i++){
//         let lowvalue=i
        
//        for(let j=i+1;j<arr.length;j++){

//         if(arr[lowvalue]>arr[j]){
//             lowvalue=j
//         }

//     }
    
//     [arr[i],arr[lowvalue]]=[arr[lowvalue],arr[i]]
// }
//  return arr
// }


// let arr3=[1,2,5,8,4,2,4,5,4]
// selectionSort(arr3)
// console.log(arr3);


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


// let arr4=[5,6,7,3,2,1,6,4]
// console.log(quickSort(arr4));


// function mergeSort(arr){
// if(arr.length<2){
//     return arr
// }
//     let mid=Math.floor((arr.length)/2)
//   return  merge(mergeSort(arr.slice(0,mid)),mergeSort(arr.slice(mid)))
// }

// function merge(leftArr,rightArr){
//     let i=0
//     let j=0
//     let mergeArray=[]
//     while(leftArr.length>i && rightArr.length >j){
//         if(leftArr[i]<rightArr[j]){
//             mergeArray.push(leftArr[i])
//             i++
//         }else{
//             mergeArray.push(rightArr[j])
//             j++
//         }
//     }

//     mergeArray=mergeArray.concat(leftArr.slice(i)).concat(rightArr.slice(j))
//     return mergeArray
// }

// let arr5=[4,6,7,3,2,1,4,5,3]
// console.log(mergeSort(arr5));



// class stack{
//     constructor(){
//         this.items=[]
//     }

//     push(value){
//         this.items.push(value)
//     }

//     pop(){
//         this.items.pop()
//     }
//     print(){
//         console.log(this.items);
        
//     }
//     peek(){
//         return this.items[this.items.length-1]
//     }
// }


// const stack1=new stack()
// stack1.push(3)
// stack1.push(4)
// stack1.push(5)
// stack1.print()
// console.log(stack1.peek());
// stack1.pop()
// stack1.print()


// class Hashtable{
//     constructor(size){
//         this.capacity=size
//         this.table=new Array(size)
//         this.size=0
//     }

//     hash(key){
//         let total=0
//         for(let i=0;i<key.length;i++){
//         total=(total*31+key.charCodeAt(i)) 
//         }
//         // console.log();
        
//         return total % this.capacity
//     }

//     set(key,value){
//         const index=this.hash(key)
//         console.log(index);
        
//         let bucket=this.table[index]
//         if(!bucket){
//             this.table[index]=[[key,value]]
//         }
//         else{
//         let matchedKey=bucket.find(arr=>arr[0]==key)
//         if(matchedKey){
//             matchedKey[1]=value
//         }else{
//             this.table.push([key,value])
//         }
//         }
//     }

//     display(){
//         for(let i=0;i<this.table.length;i++){
//             if(this.table[i])
//             console.log(i,this.table[i]);
            
//         }
//     }
// }



// const table=new Hashtable(30)

// table.set("name","akhil")
// table.set("name","akhil")
// table.set("ojoj","akh")
// table.display()










// // > Akhil:
// class TrieNode{
//     constructor(){
//         this.children={};
//         this.isEndOfWord=false;
//     }
// }
// class Trie{
//     constructor(){
//         this.root=new TrieNode();// root is an empty node
//     }
//     insert(word){
//         let node=this.root;
//         for(let char of word){
//             if(!node.children[char]){
//                 node.children[char]=new TrieNode();
//             }
//             node=node.children[char]
//         }
//         node.isEndOfWord=true// marking the end of a word
//     }

//     search(word){
//         let node=this.root;
//         for(let char of word){
//             if(!node.children[char]){
//                 return false
//             }
//             node=node.children[char]
//         }
//         return node.isEndOfWord; // Return true if it's the end of a valid word
//     }

//     startsWith(prefix){
//         let node=this.root;
//         for(let char of prefix){
//             if(!node.children[char]){
//                 return false
//             }
//             node=node.children[char]
//         }
//         return true
//     }

//     findAllWithPrefix(prefix){
//         let node=this.root;
//         for(let char of prefix){
//             if(!node.children[char]){
//                 return []
//             }
//             node=node.children[char]
//         }

//         return this._dfs(node,prefix);
//     }
//     _dfs(node,prefix){
//         let result=[];
//         if(node.isEndOfWord){
//             result.push(prefix);
//         }
//         for(let char in node.children){
//             result=result.concat(this._dfs(node.children[char],prefix+char))
//         }
//         return result;
//     }
    // delete(word) {
    //     this._deleteHelper(this.root, word, 0);
    // }

//     _deleteHelper(node, word, index) {
//         if (index === word.length) {
//             if (node.isEndOfWord) {
//                 node.isEndOfWord = false;
//             }
//             return Object.keys(node.children).length === 0;
//         }

//         let char = word[index];
//         if (node.children[char]) {
//             let shouldDelete = this._deleteHelper(node.children[char], word, index + 1);
//             if (shouldDelete) {
//                 delete node.children[char];
//                 return Object.keys(node.children).length === 0;
//             }
//         }
//         return false;
//     }
//         // Autocomplete: Get all words starting with the given prefix
//         autocomplete(prefix) {
//             let node = this.root;
//             let result = [];
            
//             // Traverse the Trie to find the node that represents the end of the prefix
//             for (let char of prefix) {
//                 if (!node.children[char]) {
//                     return result; // No word starts with the prefix
//                 }
//                 node = node.children[char];
//             }
    
//             // Now, collect all words starting with the given prefix
//             this._collectWords(node, prefix, result);
//             return result;
//         }
    
//         // Helper function to collect words starting from a given node
//         _collectWords(node, prefix, result) {
//             if (node.isEndOfWord) {
//                 result.push(prefix); // If it's the end of a word, add it to the result
//             }
//             // Recur for all children
//             for (let [char, childNode] of Object.entries(node.children)) {
//                 this._collectWords(childNode, prefix + char, result);
//             }
//         }
    
//         // Count the number of words in the Trie
//         countWords() {
//             return this._countWordsFromNode(this.root);
//         }
//         // Helper function to count words from a node
//         _countWordsFromNode(node) {
//             let count = 0;
//             if (node.isEndOfWord) {
//                 count++;
//             }
//             // for (let childNode of node.children.values()) {
//             //     count += this._countWordsFromNode(childNode);
// // }
//             for (let childNode of Object.values(node.children)) {
//                 count += this._countWordsFromNode(childNode);
//             }
    
//             return count;
//         }
    
//         // Check if the Trie is empty
//         isEmpty() {
//             return this._countWordsFromNode(this.root) === 0;
//         }
    
//         // Find the longest common prefix of all words in the Trie
//         longestCommonPrefix() {
//             let node = this.root;
//             let prefix = '';
            
//             // while (node.children.size === 1 && !node.isEndOfWord) {
//             //     // If there is exactly one child, extend the prefix
//             //     let [char, childNode] = node.children.entries().next().value;
//             //     prefix += char;
//             //     node = childNode;
//             // }
           
//                 while (Object.keys(node.children).length === 1 && !node.isEndOfWord) {
//                     let char = Object.keys(node.children)[0]; // Get the first child
//                     let childNode = node.children[char];
//                     prefix += char;
//                     node = childNode;
//                 }
//                 return prefix;
       
//         }
    
//         // Print all words in the Trie
//         printAllWords() {
//             let result = [];
//             this._collectWords(this.root, '', result);
//             return result;
//         }
// }



// let trie = new Trie();
// trie.insert("Balloon")
// trie.insert("Ballerina")
// trie.insert("Ball")
// trie.insert("Basket")
// // trie.insert("bat")
// // trie.insert("bat");
// // trie.insert("batman");
// // trie.insert("bake");
// // console.log(trie.search("bat"));      // true
// // console.log(trie.search("batman"));  // true
// // console.log(trie.search("bake"));    // true
// // console.log(trie.search("batmanx")); // false
// // console.log(trie.startsWith("ba"));  // true
// // console.log(trie.startsWith("bax")); // false
// // trie.delete("bat");
// // console.log('...................')
// // console.log(trie.search("bat"));   
// // console.log("Words starting with 'ba':", trie.autocomplete("ba")); // ['bat', 'ball', 'batman']
// // console.log("Number of words:", trie.countWords()); // 5
// // console.log("Is Trie empty:", trie.isEmpty()); // false
// console.log("Longest common prefix:", trie.longestCommonPrefix()); // 'ba'
// console.log("All words in Trie:", trie.printAllWords());





// class Graph{
//     constructor(){
//         this.adjacencyList={}
//     }
//     addVertex(vertex){
//         if(!this.adjacencyList[vertex]){
//             this.adjacencyList[vertex]=new Set()
//         }
//     }
//     addEdge(vertex1,vertex2){
//         if(!this.adjacencyList[vertex1]){
//             this.addVertex[vertex1]
//         }
//         if(!this.adjacencyList[vertex2]){
//             this.addVertex[vertex2]
//         }
//         this.adjacencyList[vertex1].add(vertex2)
//         this.adjacencyList[vertex2].add(vertex1)
//     }
//     display(){
//         for(let vertex in this.adjacencyList){
//             console.log(vertex + '=>' + [...this.adjacencyList[vertex]])
//         }
//     }
//     hasEdge(vertex1,vertex2){
//         return (
//             this.adjacencyList[vertex1].has(vertex2) &&
//             this.adjacencyList[vertex2].has(vertex1)
//         )
//     }
//     removeEdge(vertex1,vertex2){
//         this.adjacencyList[vertex1].delete(vertex2)
//         this.adjacencyList[vertex2].delete(vertex1)
//     }
//     removeVertex(vertex){
//         if(!this.adjacencyList[vertex]){
//             return
//         }
//         for(let adjacencyVertex of  this.adjacencyList[vertex]){
//             this.removeEdge(vertex,adjacencyVertex)
//         }
//         delete this.adjacencyList[vertex]
//     }


//     bfs(startVertex) {
//         let visited = new Set();
//         let queue = [startVertex];

//         visited.add(startVertex);
        
//         while (queue.length > 0) {
//             let vertex = queue.shift();  // Dequeue a vertex
//             console.log(vertex);  // Visit the vertex
            
//             // Add all unvisited neighbors to the queue
//             for (let neighbor of this.adjacencyList[vertex]) {
//                 if (!visited.has(neighbor)) {
//                     visited.add(neighbor);
//                     queue.push(neighbor);
//                 }
//             }
//         }
//     }


//     dfs(vertex, visited = new Set()) {
//         console.log(vertex);  // Visit the vertex
//         visited.add(vertex);
//         for (let neighbor of this.adjacencyList[vertex]) {
//             if (!visited.has(neighbor)) {
//                 this.dfs(neighbor, visited);
//             }
//         }
//     }

    detectCycle() {
        let visited = new Set(); // Set to keep track of visited nodes
        let recursionStack = new Set(); // Set to track nodes in the current DFS recursion stack

        // Helper function for DFS traversal
        const dfs = (vertex) => {
            if (recursionStack.has(vertex)) {
                // If the vertex is already in recursion stack, it means we found a cycle
                return true;
            }

            if (visited.has(vertex)) {
                // If the vertex is already fully processed, skip it
                return false;
            }

            // Mark the vertex as visited and add to recursion stack
            visited.add(vertex);
            recursionStack.add(vertex);

            // Recur for all neighbors
            for (let neighbor of this.adjacencyList[vertex]) {
                if (dfs(neighbor)) {
                    return true; // Cycle detected
                }
            }

            // Remove the vertex from recursion stack
            recursionStack.delete(vertex);
            return false;
        };

        // Check each vertex in the graph for cycles
        for (let vertex in this.adjacencyList) {
            if (!visited.has(vertex)) {
                if (dfs(vertex)) {
                    return true; // Cycle detected
                }
            }
        }

        return false; // No cycle found
    }


//     detectCycle() {
//         let visited = new Set(); // Set to keep track of visited nodes

//         // Helper function for DFS traversal
//         const dfs = (vertex, parent) => {
//             visited.add(vertex); // Mark the current node as visited
// // Recur for all neighbors of the vertex
//             for (let neighbor of this.adjacencyList[vertex]) {
//                 // If the neighbor is not visited, do DFS on that neighbor
//                 if (!visited.has(neighbor)) {
//                     if (dfs(neighbor, vertex)) {
//                         return true; // Cycle detected
//                     }
//                 } 
//                 // If the neighbor is visited and is not the parent, a cycle is detected
//                 else if (neighbor !== parent) {
//                     return true; // Cycle detected
//                 }
//             }

//             return false; // No cycle found
//         };

//         // Check each vertex in the graph for cycles
//         for (let vertex in this.adjacencyList) {
//             if (!visited.has(vertex)) {
//                 // Perform DFS starting from the unvisited vertex
//                 if (dfs(vertex, null)) {
//                     return true; // Cycle detected
//                 }
//             }
//         }

//         return false; // No cycle found
//     }
// }

// const graph =new Graph()
// graph.addVertex('A')
// graph.addVertex('B')
// graph.addVertex('C')
// graph.addEdge('A','B')
// graph.addEdge('B','C')
// // graph.addEdge('A','C')
// graph.display()
// console.log(graph.hasEdge('A','C'))
// // graph.removeEdge('A','B')
// graph.display()
// // graph.removeVertex('A')
// // graph.display()
// graph.dfs('A');
// graph.bfs('A');

// console.log(graph.detectCycle())


// class TreeNode{
//     constructor(value){
//         this.value=value
//         this.left=null
//         this.right=null
//     }
// }

// class Tree{
//     constructor(){
//         this.root=null
//     }
//     insert(value){
//     const node=new TreeNode(value)
//     if(this.root==null){
//          this.root=node
//     }else{
//         this.insertHelper(this.root,node)
//     }
//     }

//     insertHelper(root,node){
//         if(node.value<root.value){
//             if(root.left==null){
//                 root.left=node
//             }else{
//                 this.insertHelper(root.left,node)
//             }
//         }else{
//             if(root.right==null){
//                 root.right=node
//             }else{
//                 this.insertHelper(root.right,node)
//             }
//         }
//     }
//     peorder(root){
//         if(root){
//         console.log(root.value);
//         this.peorder(root.left)
//         this.peorder(root.right)
//     }
// }

//     leveOrder(root){
//         let queue=[root]
//         while(queue.length>0){
//             let node=queue.shift()
//             console.log(node.value);
//             if(node.left){
//                 queue.push(node.left)
//             }
//             if(node.right){
//                 queue.push(node.right)
//             }
            
//         }

//     }

//     min(root){
//         if(!root.left){
//             return root.value
//         }else{
//            return this.min(root.left)
//         }
//     }
    
//     max(root){
//         if(!root.right){
//             return root.value
//         }
//         else{
//          return this.max(root.right)
//         }
//     }


//     isBST(root,min=-Infinity,max=Infinity){   
//         if(!root){
//             return true
//         }
        
//         if(root.value<=min || root.value>=max){
//             return false
//         }

//         return (this.isBST(root.left,min,root.value) &&
//         this.isBST(root.right,root.value,max))

        
//     }

//     search(root,value){
//         if(root==null){
//             return false
//         }
//         if(root.value===value){
//             return true
//         }
//         else{
//             // console.log(root.value,value);
//             if(root.value>value){
//                 return   this.search(root.left,value)
//             }else{
//        return this.search(root.right,value)
//       }
//     }
//     }

//     deleteNode(root,value){
//         if(root==null){
//             return null
//         }
//         if(value<root.value){
            
//             root.left=this.deleteNode(root.left,value)
//         }else if(value>root.value){
//             root.right=this.deleteNode(root.right,value)
//         }
//         else{
//             if(!root.left && !root.right){
//                 return null
//             }
//             if(!root.left){
//                 return root.right
//             }
//             if(!root.right){
//                 return root.left
//             }
            
//             //if node have both left and right node
//             //find in_order succecer
//             let minValue=this.min(root.right)
            
//             console.log(root.value);
//             root.value=minValue
//             console.log(root.value);

//             root.right=this.deleteNode(root.right,minValue)
//         }
//         return root
//     }
// }

// const tree=new Tree()
// tree.insert(5)
// tree.insert(3)
// tree.insert(6)
// tree.insert(2)
// tree.insert(1)
// tree.insert(10)
// tree.peorder(tree.root)
// console.log(tree.isBST(tree.root));
// console.log(tree.search(tree.root,3));
// tree.leveOrder(tree.root)
// console.log(tree.min(tree.root));

// console.log(tree.max(tree.root));
// tree.deleteNode(tree.root,6)
// console.log("________________________");

// tree.leveOrder(tree.root)


// class MinHeap{
//     constructor(){
//         this.heap=[]
//     }

//     getParentIndex(i){
//         return Math.floor((i-1)/2)
//     }
//     getleftChildIndex(i){
//         return(2*i+1)
//     }

//     getrightChildIndex(i){
//         return(2*i+2)
//     }

//     insert(value){
//         this.heap.push(value)
//         this.heapifyUp()
//     }

//     heapifyUp(){
//         let index=this.heap.length-1
//         while(this.getParentIndex(index)>=0 && this.heap[this.getParentIndex(index)]>this.heap[index]){
//                 this.swap(this.getParentIndex(index),index)
//                 index=this.getParentIndex(index)

//         }
//     }

//     swap(i,j){
//         [this.heap[i],this.heap[j]]=[this.heap[j],this.heap[i]]
//     }
//     display(){
//         console.log(this.heap);
        
//     }
//     remove(){
//         if(this.heap.length===0) return null
//         if(this.heap.length===1) return this.heap.pop()
//     let min=this.heap.pop()
//     this.heap[0]=min
//     this.heapfyDown()
//     return min
//     }
//     heapfyDown(){
//         let index=0
//         while(this.getleftChildIndex(index)<this.heap.length){
//             let minimumIndex=this.getleftChildIndex(index)
//             if(this.getrightChildIndex(index)<this.heap.length && this.heap[this.getrightChildIndex(index)]<this.heap[this.getleftChildIndex(index)]){
//                 minimumIndex=this.getrightChildIndex(index)
//             }
//             if(this.heap[index]<this.heap[minimumIndex]){
//                 break;
//             }
//             this.swap(index,minimumIndex)
//             index=minimumIndex
//         }
//     }
// }

// const heap= new MinHeap()
// heap.insert(1)
// heap.insert(3)
// heap.insert(6)
// heap.insert(8)
// heap.insert(2)
// heap.insert(4)

// heap.display()
// heap.remove()
// // heap.remove()
// heap.remove()
// heap.display()


// class heapSort{
//     constructor(){
//         this.heap=[]
//     }
//     swap(arr,i,j){
//         [arr[i],arr[j]]=[arr[j],arr[i]]
//     }
//     heapify(arr,n,i){
//         let largest=i
//         let left=2*i+1
//         let right=2*i+2
//         if(left<n && arr[left]>arr[largest]){
//             largest=left
//         }
//         if(right<n && arr[right]>arr[largest]){
//             largest=right
//         }
//         if(largest!=i){
//             this.swap(arr,largest,i)
//             this.heapify(arr,n,largest)
//         }
//     }
//     sort(arr){
//         //build heapmax
//         let n=arr.length
//         for(let i=n/2;i>=0;i--){
//             this.heapify(arr,n,i)
//         }
//         //sort
//         for(let i=n-1;i>0;i--){
//             this.swap(arr,0,i)
//             this.heapify(arr,i,0)
//         }
//     }
// }


class TrieNode{
 constructor(){
    this.children={}
    this.isEnd=false
 }
}

class Trei{
    constructor(){
        this.root=new TrieNode()
    }

    insert(word){
        let node=this.root
        for(let i=0;i<word.length;i++){
            let char=word[i]
            if(!node.children[char]){
                node.children[char]=new TrieNode()
            }
            node=node.children[char]
        }
        node.isEnd=true
    }

    search(word){
        let node=this.root
        for(let char of word){
            if(!node.children[char]){
                return false
            }
        node=node.children[char]
        }
        return node.isEnd
    }

    startWithprefix(prefix){
        let node=this.root
        for(let char of prefix){
            if(!node.children[char]){
                return false
            }
         node=node.children[char]
        }
        return true
    }

    findAllnodeWithPrefix(prefix){
        let node= this.root
        for(let char of prefix){
            if(!node.children[char]){
                return []
            }
            node=node.children[char]
        }
    return    this.dfs(node,prefix)
    }
    dfs(node,prefix){
        let result=[]
    if(node.isEnd){
        result.push(prefix)
    }
        for(let key in node.children){
            result=result.concat(this.dfs(node.children[key],prefix+key))
        }

        return result
    }

    coundWord(){
     return   this.coundWordHelper(this.root)
    }
    coundWordHelper(node){
        let count=0
        if(node.isEnd){
            count++
        }
        for(let childNode of Object.values(node.children)){
          count+=this.coundWordHelper(childNode)
        }
        return count
    }

    delete(word){
        this.deleteHelper(this.root,word,0)
    }
    deleteHelper(node,word,index){
       if(index===word.length){
        if(node.isEnd){
            node.isEnd=false
        }
        return Object.keys(node.children).length===0        
       }
       let char=word[index]
       if(node.children[char]){
        let shouldDelete=this.deleteHelper(node.children[char],word,index+1)
        if(shouldDelete){
            delete node.children[char]
            return Object.keys(node.children).length==0
        }
       }
    }

    printNode(){
        function travers(node,prefix){
  
        if(node.isEnd){
            console.log(prefix);
        }
  
            for(let char in node.children){
 travers(node.children[char],prefix+char)
            }
 
    }

    travers(this.root,"")
}
}


const trei=new Trei()
trei.insert("english")
trei.insert("englakkkk")
trei.insert("engla")
console.log(trei.findAllnodeWithPrefix("en"));
console.log(trei.coundWord());
trei.delete("english")
trei.printNode()

//     _deleteHelper(node, word, index) {
//         if (index === word.length) {
//             if (node.isEndOfWord) {
//                 node.isEndOfWord = false;
//             }
//             return Object.keys(node.children).length === 0;
//         }

//         let char = word[index];
//         if (node.children[char]) {
//             let shouldDelete = this._deleteHelper(node.children[char], word, index + 1);
//             if (shouldDelete) {
//                 delete node.children[char];
//                 return Object.keys(node.children).length === 0;
//             }
//         }
//         return false;
//     }


class Graph{
    constructor(){
        this.adjecentList={}
    }

    addVertex(vertex){
        if(!this.adjecentList[vertex]){
            this.adjecentList[vertex]=new Set()
        }
    }
    addEdges(vertex1,vertex2){
        if(!this.adjecentList[vertex1]){
            this.adjecentList[vertex1]
        }
        if(!this.adjecentList[vertex2]){
            this.adjecentList[vertex2]
        }
        this.adjecentList[vertex1].add(vertex2)
        this.adjecentList[vertex2].add(vertex1)
    }
    display(){
        for(let key in this.adjecentList){
            console.log(key+">>>>>"+[...this.adjecentList[key]]);
            
        }
    }
    hasEdges(vertex1,vertex2){
        return (this.adjecentList[vertex1].has(vertex2) && this.adjecentList[vertex2].has(vertex1))
    }

    removeEdges(vertex1,vertex2){
        this.adjecentList[vertex1].delete(vertex2)
        this.adjecentList[vertex2].delete(vertex1)
    }

    removeVertex(vertex){
        if(!this.adjecentList){
            return 
        }
        for(let key of this.adjecentList[vertex]){
            this.removeEdges(vertex,key)
        }
        delete this.adjecentList[vertex]
    }

    bsf(vertex){
        let queue=[]
        let visited=new Set()
        queue.push(vertex)
        visited.add(vertex)
        while(queue.length>0){
            let vertex=queue.shift()
            console.log(vertex);
        for(let values of this.adjecentList[vertex]){
            if(!visited.has(values)){
                queue.push(values)
                visited.add(values)
            }
        }
        }
    }

    dfs(vertex,visited=new Set()){
        console.log(vertex);
        visited.add(vertex)
        for(let key of this.adjecentList[vertex]){
            if(!visited.has(key)){
                visited.add(key)
                this.dfs(key,visited)
            }
        }
    }
}


const graph=new Graph()
graph.addVertex("A")
graph.addVertex("B")
graph.addVertex("C")
graph.addEdges("A","B")
graph.addEdges("B","C")
console.log(graph.hasEdges("A","B"));
graph.display()
// graph.removeEdges("A","B")
graph.removeVertex("A")
graph.display()
graph.bsf("B")



class Tree{
    constructor(value){
        this.value=value
        this.left=null
        this.right=null
    }

  
}

class tree{
    constructor(){
        this.root=null
    }

    insert(value){
        let node=new Tree(value)
        if(this.root==null){
            this.root=node
        }else{

            this.insertHelper(this.root,node)
        }
    }
    insertHelper(root,node){
 
        if(root.value<node.value){
            if(root.left==null){
                root.left=node
            }else{
                this.insertHelper(root.left,node)

            }
        }
         else{
            if(root.right==null){
                root.right=node
            }else{
                
                return this.insertHelper(root.right,node)
            }
        }
    }

    iaBST(root,min=-Infinity,max=Infinity){
        if(!root){
            return true
        }
        if(root.value>=max || root.value<=min){
            return false
        }
        return( this.iaBST(root.left,min,root.value) && this.iaBST(root.right,root.value,max))
    }

    search(root,value){
        console.log(value);
        
        if(root==null) return false
        if(root.value===value){
            return true
        }
        else{
        if(value<this.root.value){
        return    this.search(root.left,value)
        }else{
            return   this.search(root.right,value)

        }
    }
    }

    preorder(root){
        if(root){
        console.log(root.value);
          this.preorder(root.left)
        this.preorder(root.right)
        }
    
    }
     treeHeight(node) {
        if (!node) return -1;  // Height of an empty tree is -1.
        const leftHeight = this.treeHeight(node.left);
        const rightHeight =this.treeHeight(node.right);
        return Math.max(leftHeight, rightHeight) + 1;
    }
    

    
}



const objtree=new tree()

objtree.insert(1)
objtree.insert(5)
objtree.insert(7)
objtree.insert(10)
objtree.insert(5)
objtree.insert(5)
objtree.insert(5)
console.log(objtree.iaBST());
console.log(objtree.search(objtree.root,10));
objtree.preorder(objtree.root)
console.log("tree height",objtree.treeHeight(objtree.root));


