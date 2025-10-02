
// class TreeNode{
//     constructor(value){
//        this.value=value 
//        this.left=null
//        this.right=null
//     }
// }

// class BinaryTree{
//     constructor(){
//         this.root=null
//     }

//     isEmpty(){
//         return this.root==null
//     }

//     insert(value){
//         const node=new TreeNode(value)
//         if(this.isEmpty()){
//         this.root=node
//         }
//         else{
//             this.insertNode(this.root,node)
//         }
//     }

//     insertNode(root,node){
//      if(root.value==root.value) return   //to remove the same value
//         if(node.value<root.value){c
//            if(root.left==null){
//             root.left=node
//            }else{
//             this.insertNode(root.left,node)
//            }
//         }else{
//             if(root.right==null){
//                 root.right=node
//             }
//             else{
//                 this.insertNode(root.right,node)
//             }
//         }
//     }
 
// isBST(root,min=-Infinity,max=Infinity){   
//     if(!root){`
//         return true
//     }
    
//     if(root.value<=min || root.value>=max){
//         return false
//     }

//     return (this.isBST(root.left,min,root.value) &&
//     this.isBST(root.right,root.value,max))

// }

//     search(root,value){      
//         if(root==null) return false
//         if(root.value==value){
//             return true
//         }else{
//             if(this.root.value>value){
//               return  this.search(root.left,value)
//             }else{
//                return this.search(root.right,value)
//             }
//         }
//     }

//     preorder(root){
//         if(root){
//             console.log(root.value);
//             this.preorder(root.left)
//             this.preorder(root.right)
//         }
//     }

//     inorder(root){
//         if(root){
//         this.inorder(root.left)
//         console.log(root.value);
//         this.inorder(root.right)
        
//         }
//     }
//     postorder(root){
//         if(root){
//             this.postorder(root.left)
//             this.postorder(root.right)
//             console.log(root.value);
            
//         }
//     }

//     levelorder(){
//      const queue=[]
//      queue.push(this.root)
//      while(queue.length){
//         let curr=queue.shift()
//         console.log(curr.value); 
//         if(curr.left){
//             queue.push(curr.left)
//         }
//         if(curr.right){  
//             queue.push(curr.right)
//         }
//      }
//     }

//     min(root){
//         if(!root.left){
//             return root.value
//         }else{
//             return this.min(root.left)
//         }
//     }
//     max(root){
//         if(!root.right){
//             return root.value
//         }else{
//             return this.max(root.right)
//         }
//     }

//     delete(value){
//         this.root=this.deleteNode(this.root,value)
//     }

//     deleteNode(root,value){
//         if(root==null){
//             return null
//         }
//         if(value<root.value){
//             root.left=this.deleteNode(root.left,value)
//             console.log(root.left+"sdfa");
            
//         }else if(value>root.value){
//             root.right=this.deleteNode(root.right,value)
//             console.log(root.right+"sdfa");
//         }else{
//             if(!root.left && !root.right){
//                 return null
//             }
//             if(!root.left){
//                 return root.right
//             }
//             if(!root.right){
//                 return root.left 
//             }
//             root.value=this.min(root.right)
//             root.right=this.deleteNode(root.right,root.value)
//         }
//         return root
//     }


//         isbalanced()
//         countNode()
//         height()
//         ClosestVAlue()
//         valueBST()
//         indentical()    // two tree
// }



// const bst=new BinaryTree()
// console.log(bst.isEmpty());

// bst.insert(10)
// bst.insert(15)
// bst.insert(7)
// bst.insert(8)
// bst.insert(3)
// bst.insert(5)
// bst.insert(2)
// bst.insert(16)
// bst.insert(20)
// bst.insert(18)
// console.log(bst.isEmpty());
// console.log(bst.search(bst.root,5));
// bst.preorder(bst.root) 
// console.log("----------------------------");

// bst.inorder(bst.root)

// console.log("----------------------------");

// bst.postorder(bst.root)

// console.log("----------------------------");
// bst.levelorder()
// console.log("----------------------------");
// console.log(bst.min(bst.root));
// console.log("----------------------------");
// console.log(bst.max(bst.root));
// console.log("----------------------------");
// bst.delete(15)
// // bst.inorder(bst.root)
// bst.levelorder()


// class minHeap{
//     constructor(){
//         this.heap=[]
//     }
//     // get the index of the parent and left and right child
//     getParentIndex(i){
//         return Math.floor((i-1)/2)
//     }
//     getLeftChildIndex(i){
//         return (2*i+1)
//     }
//     getRightIndex(i){
//         return (2*i+2)
//     }

//     swap(i,j){
//         [this.heap[i],this.heap[j]]=[this.heap[j],this.heap[i]]
//     }

//     insert(value){
//         this.heap.push(value)
//         this.heapifyUp()
//     }
//     heapifyUp(){

//         let index=this.heap.length-1

//         while(this.getParentIndex(index) >=0 && this.heap[this.getParentIndex(index)] >this.heap[index]){
//             this.swap(this.getParentIndex(index),index)
//             index=this.getParentIndex(index)
//         }
//     }
    
//     removeMin(){
//         if(this.heap.length===0)  return null
//         if(this.heap.length===1) return this.heap.pop()
//         let min=this.heap[0]
//             this.heap[0]=this.heap.pop()
//             this.heapifyDown()
//         return min
        
//     }
//     heapifyDown(){
//         let index=0
//         while(this.getLeftChildIndex(index)<this.heap.length){
//             let smallerIndex=this.getLeftChildIndex(index)
//             if(this.getRightIndex(index)<this.heap.length  && this.heap[this.getRightIndex(index)]<this.heap[this.getLeftChildIndex(index)]){
//                 smallerIndex=this.getRightIndex(index)
//             }
//             if(this.heap[index]<this.heap[smallerIndex]){
//                 break;
//             }
//             this.swap(index,smallerIndex)
//             index=smallerIndex  
//         }
//     }
//     display(){
//         console.log(this.heap);
//     }
// }


// const minheap= new minHeap()
// // minheap.insert(10)
// // minheap.insert(4)
// // minheap.insert(5)
// // minheap.insert(11)
// // minheap.insert(1)
// minheap.insert(4)
// minheap.insert(10)
// minheap.insert(5)
// minheap.insert(11)
// minheap.insert(1)

// minheap.display()
// minheap.removeMin()
// // minheap.removeMin()
// minheap.display()


// class maxHeap{
//     constructor(){
//         this.heap=[]
//     }

//     getParentIndex(i){
//         return Math.floor((i-1)/2)
//     }
//     getLeftChildIndex(i){
//         return (2*i+1)
//     }
//     getRightChildIndex(i){
//         return ((2*i+2))
//     }
//     insert(value){
//         this.heap.push(value)
//         this.heapifyUp()
//     }
//     swap(i,j){
//         [this.heap[i],this.heap[j]]=[this.heap[j],this.heap[i]]
//     }
//     heapifyUp(){  
//         let index=this.heap.length-1
//         while(this.getParentIndex(index)>=0 && this.heap[this.getParentIndex(index)]<this.heap[index]){
//             console.log(index);
//             if(this.heap[this.getParentIndex(index)]<this.heap[index]){
//                 this.swap(this.getParentIndex(index),index)
//                 index=this.getParentIndex(index)
//             }
//         }
//     }

//     display(){
//         console.log(this.heap);
        
//     }

//     removeMax(){
//         let max=this.heap[0]
//         this.heap[0]=this.heap.pop()
//         this.heapifyDown()
//         return max
//     }
//     heapifyDown(){
//         let index=0
//         while(this.getLeftChildIndex(index)<this.heap.length){
//            let largetIndex=this.getLeftChildIndex(index)
//             if(this.getRightChildIndex(index)<this.heap.length && this.heap[this.getRightChildIndex(index)]<this.getLeftChildIndex(index)){
//                 largetIndex=this.getLeftChildIndex(index)
//             }
//             if(this.heap[index]>this.heap[largetIndex]){
//                 break;
//             }
//             this.swap(index,largetIndex)
//             index=largetIndex
//         }   
//     }

// }


// const maxheap=new  maxHeap()
// maxheap.insert(21)
// maxheap.insert(3)
// maxheap.insert(10)
// maxheap.insert(20)
// maxheap.display()
// maxheap.removeMax()
// maxheap.display()




// //max heapSort
// class heapSort{
//     constructor(){
//         this.heap=[]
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
//             this.swap(arr,i,largest)
//             this.heapify(arr,n,largest)
//         }
//     }


//     //build a max heap
//     sort(arr){
//         let n=arr.length
//         for(let i=Math.floor(n/2)-1; i>=0;i--){
//             this.heapify(arr,n,i)
//         }


//        //sorting
//         for(let i=n-1;i>0;i--){     //n-1 every time length decrease unsorted array
//             this.swap(arr,0,i);     //swap first and last (unsorted)
//             this.heapify(arr,i,0)   //heapify from index 0 to i 
//         }
//         return arr
//     }

//     swap(arr,i,j){
//         [arr[i],arr[j]]=[arr[j],arr[i]]
//     }

// }

// const heapsort=new heapSort()
// let arr=[1,2,5,8,9,3,4,10,50,4,22]
// console.log(heapsort.sort(arr));


//auto complete

class TrieNode{
    constructor(){
        this.children={}
        this.isEndOfWord=false
    }
}

class Trie{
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
            node=node.children[char]    //next node it in that keys value
        }
     node.isEndOfWord=true
    }

    search(word){
        let node=this.root
        for(let i=0;i<word.length;i++){
            let char=word[i]
            if(!node.children[char]){
                return false
            }
            node=node.children[char]    //next node it in that keys value
        }
        return node.isEndOfWord
    }


    startWith(prefix){
        let node=this.root
        for(let i=0;i<prefix.length;i++){
            let char=prefix[i]
            if(!node.children[char]){
                return false
            }
            node=node.children[char]
        }
        return true
    }

    findAllWithPrefix(prefix){      // AUTO COMPLETE
        let node=this.root
        for(let char of prefix){
            if(!node.children[char]){
                return []
            }
            node=node.children[char]
        }
        return this.dfs(node,prefix)
    } 
    
    dfs(node,prefix){
        let result=[]
        if(node.isEndOfWord){
            result.push(prefix)
        }
        for(let char in node.children){
         result=result.concat(this.dfs(node.children[char],prefix+char))
        }
        return result
    }

    countWord(){
        return this.countWordHelper(this.root)
    }
    countWordHelper(node){
        let count=0
        if(node.isEndOfWord){
            count++
        }
        // console.log(Object.values(node.children));
        for(let childNode of Object.values(node.children)){
         count+=this.countWordHelper(childNode)
        }
       
        return count
    }

    isEmpty(){
        return  this.countWord()===0
    }

    longestCommonPrefix(){
        let node=this.root
        let longprefix=""
        
        while(Object.keys(node.children).length===1 && !node.isEndOfWord){
            console.log(Object.keys(node.children));
            let char=Object.keys(node.children)
            node=node.children[char]
            longprefix+=char
        }
        return longprefix        
    }

    printAllNode(){                                                   //its DFS
        
        function  travers(node,prefix){
            
            if(node.isEndOfWord){
                console.log(prefix);
            }
            for(let char in node.children){                
                travers(node.children[char],prefix+char)
                
            }
        }
        travers(this.root,"")
    }
    
    

}


const trie=new Trie()
trie.insert("english")
trie.insert("england")
trie.insert("englan")
console.log(trie.search("english"));    //true
console.log(trie.search("engli"));      //false
console.log(trie.search("engli"));      //false
console.log(trie.startWith("engli"));   //true
console.log(trie.findAllWithPrefix("eng"));
console.log(trie.countWord());
console.log(trie.isEmpty());
console.log(trie.longestCommonPrefix());
trie.printAllNode()
// PRINT ALL NODES
  


//shortest path in unweighted graph

class Graph{
    constructor(){
        this.adjacentyList={}
    }
    addVertix(vertex){
        if(!this.adjacentyList[vertex]){
            this.adjacentyList[vertex]=new Set()
        }
    }

    addEdge(vertex1,vertex2){
        if(!this.adjacentyList[vertex1]){
            this.adjacentyList[vertex1]
        }
        if(!this.adjacentyList[vertex2]){
            this.adjacentyList[vertex2]
        }
        this.adjacentyList[vertex1].add(vertex2)
        this.adjacentyList[vertex2].add(vertex1)
    }
    display(){
        for(let key in this.adjacentyList){
            
            console.log(key+ "=>" +[...this.adjacentyList[key]]);
        }

    }
    hasEdge(vertex1,vertex2){
    return (this.adjacentyList[vertex1].has(vertex2) && this.adjacentyList[vertex2].has(vertex1))
    }

    removeEdge(vertex1,vertex2){
        this.adjacentyList[vertex1].delete(vertex2)
        this.adjacentyList[vertex2].delete(vertex1)
    }
    
    removeVertex(vertex){
        if(!this.adjacentyList[vertex]){
            return
        }
        for( let adjacencyVertix of this.adjacentyList[vertex]){
            this.removeEdge(vertex,adjacencyVertix)            
        }                                                                     
        delete this.adjacentyList[vertex]
    }
        
    bfs(startVertex){
        let queue=[startVertex]
        let visited=new Set()
        visited.add(startVertex)
        while(queue.length>0){
            let vertex=queue.shift()
            console.log(vertex);
            for(let adjacentVertex of this.adjacentyList[vertex]){  
           
                if(!visited.has(adjacentVertex)){
                    queue.push(adjacentVertex)
                    visited.add(adjacentVertex)
                }
            }
        }
    }

    dfs(vertex,visited=new Set()){
        console.log(vertex);
    visited.add(vertex)
    for(let adjacencyVertex of this.adjacentyList[vertex]){    
        if(!visited.has(adjacencyVertex)){
            this.dfs(adjacencyVertex,visited)
        }
    }
        
    }


    detectCycle() {
        const visited = new Set();

        const dfs = (vertex, parent) => {
            visited.add(vertex);

            for (let neighbor of this.adjacencyList[vertex]) {
                if (!visited.has(neighbor)) {
                    if (dfs(neighbor, vertex)) return true;
                } else if (neighbor !== parent) {
                    // visited neighbor which is not parent -> cycle
                    return true;
                }
            }

            return false;
        };

        for (let vertex in this.adjacencyList) {
            if (!visited.has(vertex)) {
                if (dfs(vertex, null)) return true;
            }
        }

        return false;
    }

    

     
    shortestPath(start,end){
        
        const visited=new Set()
        let queue=[[start,0]]
        visited.add(visited)
        
        while(queue.length){
            const [vertex,distance]=queue.shift()
            for(let neighbour of this.children[vertex]){
                if(!visited.has(neighbour)){
                    visited.add(neighbour)
                    if(neighbour==end) return distance+1
                    queue.push([neighbour,distance+1])
                }
            }
        }
        
        return -1
        
    }
    
}

const graph=new Graph()
graph.addVertix("A")
graph.addVertix("B")
graph.addVertix("C")
graph.addEdge("A","B")
graph.addEdge("B","C")
// graph.addEdge("B","")
graph.display()
console.log(graph.hasEdge("A","B"));
console.log(graph.hasEdge("A","C"));   
// graph.removeEdge("A","B")
// graph.display()
// graph.removeVertex("B")
// graph.bfs("A")
graph.dfs("B")


















// // GRApfh
// // Dfs BFS
// //cycle detect


// // ////////////////trie
// // insert
// // search
// //start with prefix
// // find all with pefix (auto complection)
// //dfs
// //delete
// // collectWords
// // count words   ------------------
// //isEmpty()
// //longest comment prefix ----------------
// //print all words 





// heapifyUp() {
//     let index = this.heap.length - 1;
//     while (index > 0) {
//         const parentIndex = this.getParentIndex(index);
//         if (this.heap[index] < this.heap[parentIndex]) {
//             [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
//             index = parentIndex;
//         } else {
//             break;
//         }
//     }
// }



// function treeHeight(node) {
//     if (!node) return -1;  // Height of an empty tree is -1.
//     const leftHeight = treeHeight(node.left);
//     const rightHeight = treeHeight(node.right);
//     return Math.max(leftHeight, rightHeight) + 1;
// }

// console.log("Height of BST:", treeHeight(bst.root)); // Output depends on insertion

//depth
//total node of Bst