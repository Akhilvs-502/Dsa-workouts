class TreeNode{
    constructor(){
        this.value=this.value
        this.left=null
        this.right=null
    }

}

class Tree{
    constructor(){
        this.root=null
    }

    insert(value){
        let node=new TreeNode(value)
        if(!this.root){
            this.root=node
        }
        else{
           this.inserHelper(this.root,node)
        }
    }

    inserHelper(root,node){
        if(root.value>node.value){
            if(root.left==null){
                root.left=node
            }else{
                this.inserHelper(root.left,node)
            }
        }else{
            if(root.right==null){
                root.right=node
            }else{
                this.inserHelper(root.right,node)
            }
        }
    }

    
    isBst(root,min=-Infinity,max=Infinity){
        if(!root){
            return true
        }
        if(root.value<=min || root.value>=max){
            return false
        }
        return (this.isBst(root.left,min,root.value) && this.isBst(root.right,root.value,max))
    }
}

const tree=new Tree()
tree.insert(1)
tree.insert(2)
tree.insert(5)
tree.insert(7)
console.log(tree.isBst(tree.root));
