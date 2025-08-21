import { createStore } from "redux";

const initialState = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case "account/deposit":
      return { ...state, balance: state.balance + action.load };
    case "account/withdraw":
      return { ...state, balance: state.balance - action.load };
    case "account/requestLoan":
      if (state.loan > 0) return state;
      else {
        return {
          ...state,
          balance: state.balance + action.load.amount,
          loanPurpose: action.load.purpose,
        };
      }
    case "account/payLoan":
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
        balance: state.balance - state.loan,
      };
    default:
      return state;
  }
}

const store = createStore(reducer);
store.dispatch({ type: "account/deposit", load: 5000 });
console.log("Hello Redux");
console.log(store.getState());
store.dispatch({ type: "account/withdraw", load: 2000 });
console.log(store.getState());
store.dispatch({
  type: "account/requestLoan",
  load: { amount: 20_000, purpose: "Buy a refurbished PlayStation." },
});
console.log(store.getState());
store.dispatch({ type: "account/payLoan" });
console.log(store.getState());
