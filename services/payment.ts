/** Payment layer. Default: sandbox provider that authorises test cards and
 *  returns a payment id so orders complete end-to-end without real keys.
 *  To go live, set PAYMENT_PROVIDER=stripe and STRIPE_SECRET_KEY and implement
 *  the Stripe branch (PaymentIntent) behind this same interface. */
export interface ChargeInput{amount:number;currency:string;cardNumber:string;email:string}
export async function chargeCard(input:ChargeInput):Promise<{id:string;status:'paid'|'failed'}>{
 const provider=process.env.PAYMENT_PROVIDER||'sandbox';
 if(provider==='stripe'&&process.env.STRIPE_SECRET_KEY){
   // Real gateway plugs in here; until keys + stripe SDK are added we fail loudly rather than fake a charge.
   throw new Error('Stripe provider selected but not yet wired: add the stripe SDK and create a PaymentIntent in services/payment.ts');
 }
 const digits=input.cardNumber.replace(/\D/g,'');
 if(digits.length<15||digits.endsWith('0002')) return{id:`sandbox_declined_${Date.now()}`,status:'failed'}; // 4000...0002 = test decline
 return{id:`sandbox_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,status:'paid'};
}
