const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let portfolio = [];

/* AI risk prediction */

function calculateRisk(price){

    if(price > 700)
        return "High Risk";

    if(price > 300)
        return "Medium Risk";

    return "Low Risk";
}

/* AI recommendation */

function recommendation(price){

    if(price < 200)
        return "Strong Buy";

    if(price < 500)
        return "Hold";

    return "Speculative";
}

/* Add stock */

app.post("/addStock",(req,res)=>{

    const {name,price,quantity,currentPrice} = req.body;

    const investment = price * quantity;

    const stock = {

        id: Date.now(),
        name,
        buyPrice: price,
        quantity,
        currentPrice,
        investment,
        value: currentPrice * quantity,
        profit: (currentPrice - price) * quantity,
        risk: calculateRisk(price),
        suggestion: recommendation(price)
    };

    portfolio.push(stock);

    res.json(stock);
});

/* Get portfolio */

app.get("/portfolio",(req,res)=>{
    res.json(portfolio);
});

/* Delete stock */

app.delete("/deleteStock/:id",(req,res)=>{

    const id = parseInt(req.params.id);

    portfolio = portfolio.filter(stock => stock.id !== id);

    res.json({message:"Stock deleted"});
});

/* Portfolio summary */

app.get("/summary",(req,res)=>{

    let investment = 0;
    let value = 0;

    portfolio.forEach(stock =>{

        investment += stock.investment;
        value += stock.value;

    });

    const profit = value - investment;

    res.json({

        investment,
        value,
        profit

    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
  console.log("Server running on port " + PORT);
});