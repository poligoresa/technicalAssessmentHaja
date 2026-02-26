export const computeInterest = (principal: number, rate: number, duration: 'Weekly'| 'Monthly'| 'Yearly'):number => {
    const  anualRate = rate/  100;;
    let interest = 0;
    if (duration === 'Weekly') {
        interest = principal * anualRate * (1/52);
    } else if (duration === 'Monthly') {
        interest = principal * anualRate * (1/12);
    }else if (duration === 'Yearly') {
        interest = principal * anualRate;
    }
    return parseFloat(interest.toFixed(2));

}