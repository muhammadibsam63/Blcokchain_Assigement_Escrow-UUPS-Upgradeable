import nodemailer from 'nodemailer';
export async function sendEmail(to:string,subject:string,html:string){
 if(!process.env.SMTP_HOST){console.log(`[luxora email:logged] to=${to} subject="${subject}"`);return{logged:true};}
 const t=nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),auth:process.env.SMTP_USER?{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}:undefined});
 await t.sendMail({from:process.env.SMTP_FROM||'LUXORA <no-reply@luxora.example>',to,subject,html});
 return{sent:true};
}
export const orderConfirmationEmail=(name:string,orderNumber:string,total:number)=>`<div style="font-family:Georgia,serif;background:#080808;color:#F5F5F5;padding:40px"><h1 style="color:#D6AD55;letter-spacing:4px">LUXORA</h1><p>Thank you, ${name}.</p><p>Your order <b>${orderNumber}</b> is confirmed. Total: <b>$${total.toLocaleString()}</b>.</p></div>`;
