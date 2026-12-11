

export default function EmiResult({emiData}){

    const { amount, interest, tenure, type, isSubmitted } = emiData||{};
    const currAmount = Number(amount);
    const currIntrest = Number(interest);
    let months = Number(tenure);
    console.log("data received",emiData)
    if(type=='years'){
        months= 12*months;
    }
    const totalIntrest = ((currAmount * currIntrest * months)/1200).toFixed(2);
    console.log(currAmount+totalIntrest)
    const emi = ((currAmount+Number(totalIntrest))/months).toFixed(2);
    
    
    return (<section className="emi-result-card">
        <div className="emi">
        <div>Monthly Emi</div> <div>{emi}</div>
        </div>        
        <div className="intrest">
        <div>Total Interest</div> <div>{totalIntrest}</div>
        </div>        
    </section>)
}