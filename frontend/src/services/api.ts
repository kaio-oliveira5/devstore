/** Central API client and typed endpoint functions. */
import type {Category, Product, Order} from '../types';
const API=(import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/$/,'');
async function request<T>(path:string, options:RequestInit={}):Promise<T>{
 const response=await fetch(`${API}${path}`,{headers:{'Content-Type':'application/json',...(options.headers||{})},...options});
 const payload=await response.json().catch(()=>({detail:'Resposta inválida do servidor.'}));
 if(!response.ok) throw new Error(payload.detail || Object.values(payload).flat().join(' ') || `HTTP ${response.status}`);
 return payload as T;
}
export const api={
 products:(search='')=>request<Product[]>(`/products/${search?`?search=${encodeURIComponent(search)}`:''}`),
 product:(id:number)=>request<Product>(`/products/${id}/`),
 categories:()=>request<Category[]>('/categories/'),
 createOrder:(body:{customer_name:string;customer_email:string;items:{product_id:number;quantity:number}[]})=>request<{order:Order;payment:unknown}>('/orders/create/',{method:'POST',body:JSON.stringify(body)}),
 order:(id:number)=>request<Order>(`/orders/${id}/`),
 ordersByEmail:(email:string)=>request<Order[]>(`/orders/?email=${encodeURIComponent(email)}`),
 refreshPayment:(id:number)=>request<{order:Order;payment:unknown}>(`/payments/${id}/refresh/`,{method:'POST'}),
};
