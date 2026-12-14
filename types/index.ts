export type Role='customer'|'admin';
export interface ProductDTO{_id:string;name:string;slug:string;description:string;price:number;compareAtPrice?:number;category:string;images:string[];stock:number;rating:number;reviewsCount:number;featured:boolean;brand:string;createdAt?:string}
export interface CartItem{productId:string;name:string;slug:string;price:number;image:string;quantity:number;stock:number}
export interface OrderItem{product:string;name:string;image:string;price:number;quantity:number}
export interface OrderDTO{_id:string;orderNumber:string;user?:string|null;customerName:string;email:string;items:OrderItem[];subtotal:number;shipping:number;tax:number;total:number;status:string;paymentStatus:string;paymentMethod:string;shippingAddress:{line1:string;city:string;country:string;postalCode?:string};createdAt:string}
export interface UserDTO{_id:string;name:string;email:string;role:Role;wishlist:string[];addresses:{label:string;line1:string;city:string;country:string}[]}
export const formatPrice=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:n%1?2:0}).format(n);
