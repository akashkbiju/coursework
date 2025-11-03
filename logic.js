function calculateTotal(items) { return items.reduce((a,b)=>a+b,0); }
function validateInput(input) { return input !== ''; }
function processOrder(order) { if(validateInput(order)) return calculateTotal(order.items); }
