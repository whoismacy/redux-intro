import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
  isLoading: false,
};

const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    deposit(state, action) {
      state.balance += action.payload;
      state.isLoading = false;
    },
    withdraw(state, action) {
      if (action.payload > state.balance) return;
      state.balance -= action.payload;
    },
    requestLoan: {
      prepare(amount, purpose) {
        return {
          payload: { amount, purpose },
        };
      },
      reducer(state, action) {
        if (state.loan > 0) return;
        state.loan = action.payload.amount;
        state.loanPurpose = action.payload.purpose;
        state.balance += action.payload.amount;
      },
    },
    payLoan(state) {
      state.balance -= state.loan;
      state.loan = 0;
      state.loanPurpose = "";
    },
    convertingCurrency(state) {
      state.isLoading = true;
    },
  },
});

export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };
  return async function (dispatch, getState) {
    dispatch({ type: "account/convertingCurrency" });
    const result = await fetch(
      `https://api.frankfurter.app/latest?amount=${amount}from=${currency}to=USD`
    );
    const data = await result.json();
    const converted = data.rates.USD;
    dispatch({ type: "account/deposit", payload: converted });
  };
}
export const { withdraw, requestLoan, payLoan } = accountSlice.actions;
export default accountSlice.reducer;
// const initialStateAccount = {
//   balance: 0,
//   loan: 0,
//   loanPurpose: "",
//   isLoading: false,
// };

// export default function accountReducer(state = initialStateAccount, action) {
//   switch (action.type) {
//     case "account/deposit":
//       return {
//         ...state,
//         balance: state.balance + action.load,
//         isLoading: false,
//       };
//     case "account/withdraw":
//       if (action.load > state.balance) {
//         return state;
//       }
//       return { ...state, balance: state.balance - action.load };
//     case "account/requestLoan":
//       if (state.loan > 0) return state;
//       else {
//         return {
//           ...state,
//           balance: state.balance + action.load.amount,
//           loanPurpose: action.load.purpose,
//           loan: action.load.amount,
//         };
//       }
//     case "account/payLoan":
//       return {
//         ...state,
//         loan: 0,
//         loanPurpose: "",
//         balance: state.balance - state.loan,
//       };
//     case "account/convertingCurrency":
//       return {
//         ...state,
//         isLoading: true,
//       };
//     default:
//       return state;
//   }
// }

//   if (currency === "USD") return { type: "account/deposit", load: amount };
//   return async function (dispatch, getState) {
//     dispatch({ type: "account/convertingCurrency" });
//     const result = await fetch(
//       `https://api.frankfurter.app/latest?amount=${amount}from=${currency}to=USD`
//     );
//     const data = await result.json();
//     const converted = data.rates.USD;
//     dispatch({ type: "account/deposit", load: converted });
//   };
// }

// export function withdraw(amount) {
//   return { type: "account/withdraw", load: amount };
// }

// export function requestLoan(amount, purpose) {
//   return {
//     type: "account/requestLoan",
//     load: { amount: amount, purpose: purpose },
//   };
// }

// export function payLoan() {
//   return { type: "account/payLoan" };
// }
