export function mockPayment(amount){
return new Promise((resolve,reject)=>{
setTimeout(()=>{
// 90% success
if(Math.random() < 0.9) resolve({status:'success', id: 'MOCK-'+Date.now()})
else reject(new Error('Payment failed (mock)'))
}, 1200)
})
}