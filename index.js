const groceries=[{name:"cornflakes" , price:2500 },
                {name:"popcorn" ,price:1500  },
                {name: "milk",price:1000 },
                {name:"egg" , price:500 }
                
];
let list = document.getElementById("groceryList");
function grosList(){
    list.innerHTML=""
    groceries.forEach((item,index)=>{
        let li = document.createElement("li");
        li.textContent = item.name + " " +  "N"  + item.price;
         let del = document.createElement("button");
         del.innerText = "delete"
        
        del.onclick= ()=>{
            groceries.splice(index,1);
            grosList()

        }
        li.appendChild(del);
        list.appendChild(li);
    }
        
    
    
    )

     let button = document.getElementById("addItem");
     button.onclick=()=>{
        let price = document.getElementById("price").value;
        let name = document.getElementById("name").value;
        if(price && name){
            groceries.push({name:name ,price:Number(price)})
            grosList()
            document.getElementById("price").value = ""
            document.getElementById("name").value = ""
        }
     }



     let total = document.getElementById("total");
     total.onclick=()=>{
        let sum = 0;
        groceries.forEach(item=> sum += item.price)
        document.getElementById("sum").innerText = "total amount is" +" "+ sum;
     }
}
grosList()


   