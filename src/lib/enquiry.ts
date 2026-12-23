export type Enquiry={name:string;email:string;phone:string;type:string;message:string};
const ENQUIRY_ENDPOINT='https://formsubmit.co/ajax/note2subha@gmail.com';
export async function submitEnquiry(p:Enquiry):Promise<string>{
 const response=await fetch(ENQUIRY_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:p.name,email:p.email,phone:p.phone||'Not provided',enquiry_type:p.type,message:p.message,_subject:'New portfolio enquiry — '+p.type,_template:'table',_captcha:'true'})});
 if(!response.ok)throw new Error('Enquiry delivery failed');
 const result=await response.json() as {success?:string|boolean;message?:string};
 if(result.success===false)throw new Error(result.message||'Enquiry delivery failed');
 return 'Thank you. Your enquiry has been submitted. I will get back to you shortly.';
}