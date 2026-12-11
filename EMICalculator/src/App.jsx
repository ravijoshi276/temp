import { Activity, useState } from 'react';
import './App.css';
import EmiForm from './EmiForm';
import EmiResult from './EmiResult';

function App() {
  const [emiForm, setEmiForm] = useState({
    amount: "",
    interest: "",
    tenure: "",
    type: 'months',
    isSubmitted: false
  });

  const formChange = (data) => {
    setEmiForm((prev) => ({
      ...prev,
      ...data
    }));
  };

  return (
    <>
    <div className='formwrapper'>
      <h1>Emi Calculator</h1>
        <EmiForm emiForm={emiForm} formChange={formChange} />
        
        
        <Activity mode={emiForm.isSubmitted ? "visible" : "hidden"}>
          <EmiResult emiData={emiForm} />
        </Activity>
    </div>
    </>
  );
}

export default App;
