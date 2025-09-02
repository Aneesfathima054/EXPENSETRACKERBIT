


// // import React, { useState, useEffect } from 'react'
// // import Form from './Form'
// // import {v4 as uid} from 'uuid'
// // import History from './History'
// // import BalanceContainer from './BalanceContainer'


// // function Expensecontainer() {
  
// //   const[expense,setExpense] = useState([])

// //  async function addExpense(title, amount) {
// //   try {
// //     const response = await fetch("http://localhost:3333/post", {
// //       method: "POST",
// //       headers: { "Content-Type": "application/json" },
// //       body: JSON.stringify({ title, amount })
// //     });

// //     const newExpense = await response.json(); 
// //     console.log(newExpense)
// //     setExpense([...expense, newExpense]);     
// //   } catch (error) {
// //     console.log(error);
// //   }
// // }

  
  
  
// //   //get backend integration
// //   async function fetchExpense() {
// //        try {
// //       const response = await fetch("http://localhost:3333/get")
// //       const data = await response.json()
// //       console.log(data)
// //       console.log(data.expenses)
// //       setExpense(data)
// //     } catch (error) {
// //       console.log(error)
// //     }
// //   }

// //     useEffect(() => {
// //         fetchExpense();
// //     }, []);
  

// //   //---(frontend function) not backend

  
  
// //   // delete backend integration
// //  async function deleteExpense(id) {
// //   try {
// //     await fetch(`http://localhost:3333/delete/${id}`, { method: "DELETE" });
// //     setExpense(expense.filter(item => item.id !== id));  // remove from local state
// //   } catch (error) {
// //     console.log(error);
// //   }
// // }

// //   return (
// //     <div className='expense-container'>
        
// //         <BalanceContainer expense = {expense}/>

// //         <Form addExpense={addExpense}/>
        
// //         <History expense={expense} deleteExpense = {deleteExpense}/>
    
// //     </div>
// //   )
// // }

// // export default Expensecontainer

// import React, { useState } from "react";
// import BalanceContainer from "./BalanceContainer";

// export default function ExpenseContainer() {
//   const [expenses, setExpenses] = useState([]);
//   const [title, setTitle] = useState("");
//   const [amount, setAmount] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!title || !amount) return; // skip empty inputs

//     const newExpense = {
//       id: Date.now(),
//       title,
//       amount: Number(amount), // ✅ ensure it's a number
//     };

//     setExpenses([...expenses, newExpense]);

//     // clear inputs
//     setTitle("");
//     setAmount("");
//   };

//   return (
//     <div>
//       {/* Balance */}
//       <BalanceContainer expense={expenses} />

//       {/* Add Form */}
//       <form onSubmit={handleSubmit} className="add-form">
//         <h2>Add Income/Expense</h2>
//         <input
//           type="text"
//           placeholder="Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <input
//           type="number"
//           placeholder="Amount"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//         />
//         <button type="submit">Add Amount</button>
//       </form>

//       {/* History */}
//       <h2>History</h2>
//       <ul>
//         {expenses.map((item) => (
//           <li
//             key={item.id}
//             style={{
//               color: item.amount >= 0 ? "green" : "red",
//               margin: "5px 0",
//               listStyle: "none",
//             }}
//           >
//             {item.title}: {item.amount}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
import React, { useState } from "react";
import BalanceContainer from "./BalanceContainer";

export default function ExpenseContainer() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  // ✅ delete function
  const handleDelete = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  return (
    <>
    <div className="expense-container">
      {/* Balance */}
      <BalanceContainer expense={expenses} />

      {/* Add Form */}
      <form onSubmit={handleSubmit} className="add-form">
        <h2>Add Income/Expense</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add Amount</button>
      </form>

      {/* History */}
      <h2>History</h2>
      <ul>
        {expenses.map((item) => (
          <li
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              margin: "5px 0",
              padding: "5px 10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              background: "#fafafa",
              color: item.amount >= 0 ? "green" : "red",
            }}
          >
            <span>
              {item.title}: {item.amount}
            </span>
            <button
              onClick={() => handleDelete(item.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "4px",
                padding: "4px 8px",
                cursor: "pointer",
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
 </>
  );
}
