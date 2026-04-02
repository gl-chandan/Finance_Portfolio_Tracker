import React,{useState,useEffect} from "react";
import axios from "axios";

function App(){

const API="https://finance-portfolio-tracker.onrender.com";

const [name,setName]=useState("");
const [price,setPrice]=useState("");
const [quantity,setQuantity]=useState("");
const [currentPrice,setCurrentPrice]=useState("");

const [stocks,setStocks]=useState([]);
const [summary,setSummary]=useState({});

/* load data */

const loadPortfolio=async()=>{
const res=await axios.get(API+"/portfolio");
setStocks(res.data);
};

const loadSummary=async()=>{
const res=await axios.get(API+"/summary");
setSummary(res.data);
};

useEffect(()=>{
loadPortfolio();
loadSummary();
},[]);

/* add stock */

const addStock=async()=>{

if(!name||!price||!quantity||!currentPrice){
alert("Enter all fields");
return;
}

await axios.post(API+"/addStock",{
name,price,quantity,currentPrice
});

setName("");
setPrice("");
setQuantity("");
setCurrentPrice("");

loadPortfolio();
loadSummary();
};

/* delete */

const deleteStock=async(id)=>{
await axios.delete(API+"/deleteStock/"+id);
loadPortfolio();
loadSummary();
};

return(

<div style={styles.page}>

<h1 style={styles.title}>📊 AI Finance Portfolio Tracker</h1>

{/* Dashboard Cards */}

<div style={styles.cardContainer}>

<div style={{...styles.card,background:"#4caf50"}}>
<h3>Total Investment</h3>
<h2>₹ {summary.investment || 0}</h2>
</div>

<div style={{...styles.card,background:"#2196f3"}}>
<h3>Portfolio Value</h3>
<h2>₹ {summary.value || 0}</h2>
</div>

<div style={{
...styles.card,
background: summary.profit >= 0 ? "#ff9800" : "#f44336"
}}>
<h3>Profit / Loss</h3>
<h2>₹ {summary.profit || 0}</h2>
</div>

</div>

{/* Form */}

<div style={styles.formBox}>

<h2>Add Stock</h2>

<div style={styles.formRow}>

<input
style={styles.input}
placeholder="Stock Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
style={styles.input}
type="number"
placeholder="Buy Price"
value={price}
onChange={(e)=>setPrice(e.target.value)}
/>

<input
style={styles.input}
type="number"
placeholder="Quantity"
value={quantity}
onChange={(e)=>setQuantity(e.target.value)}
/>

<input
style={styles.input}
type="number"
placeholder="Current Price"
value={currentPrice}
onChange={(e)=>setCurrentPrice(e.target.value)}
/>

<button style={styles.addBtn} onClick={addStock}>
Add
</button>

</div>

</div>

{/* Table */}

<div style={styles.tableBox}>

<h2>Portfolio</h2>

<table style={styles.table}>

<thead>
<tr>
<th>Name</th>
<th>Buy</th>
<th>Current</th>
<th>Qty</th>
<th>Investment</th>
<th>Value</th>
<th>Profit</th>
<th>Risk</th>
<th>AI Suggestion</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{stocks.map(stock=>(

<tr key={stock.id}>

<td>{stock.name}</td>
<td>{stock.buyPrice}</td>
<td>{stock.currentPrice}</td>
<td>{stock.quantity}</td>
<td>{stock.investment}</td>
<td>{stock.value}</td>

<td style={{
color: stock.profit >= 0 ? "green" : "red",
fontWeight:"bold"
}}>
{stock.profit}
</td>

<td>{stock.risk}</td>
<td>{stock.suggestion}</td>

<td>
<button
style={styles.deleteBtn}
onClick={()=>deleteStock(stock.id)}
>
Delete
</button>
</td>

</tr>

))}

</tbody>

</table>

</div>

</div>
);
}

/* Styles */

const styles={

page:{
padding:"30px",
fontFamily:"Segoe UI",
background:"#f5f7fa",
minHeight:"100vh"
},

title:{
textAlign:"center",
marginBottom:"30px"
},

cardContainer:{
display:"flex",
gap:"20px",
justifyContent:"center",
marginBottom:"30px",
flexWrap:"wrap"
},

card:{
color:"white",
padding:"20px",
borderRadius:"12px",
width:"220px",
textAlign:"center",
boxShadow:"0 4px 12px rgba(0,0,0,0.2)"
},

formBox:{
background:"white",
padding:"20px",
borderRadius:"12px",
marginBottom:"30px",
boxShadow:"0 2px 10px rgba(0,0,0,0.1)"
},

formRow:{
display:"flex",
gap:"10px",
flexWrap:"wrap"
},

input:{
padding:"10px",
borderRadius:"8px",
border:"1px solid #ccc",
flex:"1",
minWidth:"150px"
},

addBtn:{
background:"#673ab7",
color:"white",
border:"none",
padding:"10px 20px",
borderRadius:"8px",
cursor:"pointer"
},

tableBox:{
background:"white",
padding:"20px",
borderRadius:"12px",
boxShadow:"0 2px 10px rgba(0,0,0,0.1)"
},

table:{
width:"100%",
borderCollapse:"collapse"
},

deleteBtn:{
background:"#e53935",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"6px",
cursor:"pointer"
}

};

export default App;