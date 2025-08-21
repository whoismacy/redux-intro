const initialStateAccount = {
  balance: 0,
  loan: 0,
  loanPurpose: "",
};

export default function accountReducer(state = initialStateAccount, action) {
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
          loan: action.load.amount,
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

export function deposit(amount, currency) {
  return { type: "account/deposit", load: amount };
}

export function withdraw(amount) {
  return { type: "account/withdraw", load: amount };
}

export function requestLoan(amount, purpose) {
  return {
    type: "account/requestLoan",
    load: { amount: amount, purpose: purpose },
  };
}

export function payLoan() {
  return { type: "account/payLoan" };
}
