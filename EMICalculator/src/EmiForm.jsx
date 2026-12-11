import { useState } from "react";

export default function EmiForm({ emiForm, formChange }) {
  const [formData, setFormData] = useState({
    type: "months",
    ...emiForm,
  });
  const [error, setError] = useState({
    amount: true,
    interest: true,
    tenure: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value.trim() };
    setFormData(updated);
    
  };

  const isPositiveNumber = (value) => {
    return /^\d+(\.\d+)?$/.test(value) && Number(value) > 0;
  };

  const validateAmount = (amt) => {
    if (!isPositiveNumber(amt)) return "Amount must be a positive number";
    if (Number(amt) < 10000) return "Amount must be at least 10,000";
    return "valid";
  };

  const validateTenure = (tenure, type = "months") => {
    if (!isPositiveNumber(tenure)) return "Tenure must be positive";
    const t = Number(tenure);

    if (type === "months") {
      if (Number.isInteger(t) && t >= 1 && t <= 360) return "valid";
      return "Tenure must be a whole number between 1 and 360 months";
    }
    if (type === "years") {
      if (t >= 1 && t <= 30) return "valid";
      return "Tenure must be between 1 and 30 years";
    }
    return "Invalid tenure type";
  };

  const validateInterest = (interest) => {
    if (!isPositiveNumber(interest)) return "Interest must be a positive number";
    const r = Number(interest);
    if (r <= 100) return "valid";
    return "Interest must be between 0 and 100";
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const value = e.target.value.trim();
    let result = "valid";

    if (name === "amount") {
      result = validateAmount(value);
    } else if (name === "interest") {
      result = validateInterest(value);
    } else if (name === "tenure") {
      result = validateTenure(value, formData.type);
    } else if (name === "type") {
      result = validateTenure(formData.tenure, value);
    }

    const fieldToUpdate = name === "type" ? "tenure" : name;
    setError((prev) => ({
      ...prev,
      [fieldToUpdate]: result === "valid" ? false : result,
    }));
  };
  const handleReset = ()=>{
    setFormData({amount:"",intrest:"",tenure:"",type:"months"})
    setError({
          amount: true,
    interest: true,
    tenure: true,
  })
  }
  const handleSubmit =(e)=>{
    e.preventDefault();
    formChange({...formData,isSubmitted:true});
  }
  console.log(Object.values(error),Object.values(error).every(val=>!val))
  const isDisabled = error && Object.values(error).every(val=>!val)?false:true
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="amount">Amount</label>
        <input
          onChange={handleChange}
          onBlur={handleBlur}
          id="amount"
          type="text"
          value={formData.amount || ""}
          name="amount"
          aria-invalid={error.amount!==false && error.amount !== true}
          aria-describedby={error.amount}
        />
        {error.amount && <div className="error">{error.amount}</div>}
      </div>

      <div>
        <label htmlFor="interest">Interest (%)</label>
        <input
          onChange={handleChange}
          onBlur={handleBlur}
          id="interest"
          type="text"
          value={formData.interest || ""}
          name="interest"
          aria-invalid={error.interest!==false && error.interest!==true}
          aria-describedby={error.interest}
        />
        {error.interest && <div className="error">{error.interest}</div>}
      </div>

      <div>
        <label htmlFor="tenure">Tenure</label>
        <input
          onChange={handleChange}
          onBlur={handleBlur}
          id="tenure"
          type="text"
          value={formData.tenure || ""}
          aria-invalid= {error.tenure!==false && error.tenure !== true}
          aria-describedby={error.tenure}
          name="tenure"
        />
        <div className="wrapper">
          <select
          onChange={handleChange}
          onBlur={handleBlur}
          value={formData.type}
          name="type"
        >
          <option value="years">Years</option>
          <option value="months">Months</option>
        </select>
        </div>
        {error.tenure && <div className="error">{error.tenure}</div>}
      </div>
      <div className="btn-group">
        <button type="button" onClick={handleReset}>reset</button>
        <button type="submit" disabled={isDisabled} className="submit">Calculate</button>
      </div>
    </form>
  );
}
