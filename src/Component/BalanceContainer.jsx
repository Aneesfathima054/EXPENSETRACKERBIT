// import React from 'react'
// import CurrentItem from './Currentitem';

// function BalanceContainer(props) {

//     let income = 0;
//     let expenses = 0;

//     props.expense.forEach((item) => {
//         if (item.amount > 0) {
//             income += parseInt(item.amount);
//         }
//         else {
//             expenses += parseInt(item.amount);
//         }

//     });

//     console.log(income, expenses)


//     return (
//         <div className='balance-container'>
//         <CurrentItem title = "Income" amount = {income}  type="income" />   
//         <CurrentItem title = "Expenses" amount = {expenses}  type="expense"/>
//         <CurrentItem title = "Balance"  amount = {income + expenses}  type="balance"/>
//         </div>
//     )
// }

// export default BalanceContainer

import React from "react";
import CurrentItem from "./Currentitem";

function BalanceContainer({ expense }) {
  let income = 0;
  let expenses = 0;

  expense.forEach((item) => {
    const amt = Number(item.amount);
    if (isNaN(amt)) return; // skip bad values
    if (amt > 0) {
      income += amt;
    } else {
      expenses += amt;
    }
  });

  return (
    <div className="balance-container" style={{ display: "flex", gap: "20px", justifyContent: "center", marginBottom: "20px" }}>
      <CurrentItem title="Income" amount={income} type="income" />
      <CurrentItem title="Expenses" amount={expenses} type="expense" />
      <CurrentItem title="Balance" amount={income + expenses} type="balance" />
    </div>
  );
}

export default BalanceContainer;
