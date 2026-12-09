'use client';
import {create} from 'zustand';
import {persist} from 'zustand/middleware';
export const useShop=create(persist((set)=>({items:[],favorites:[],notes:'',add:item=>set(state=>({items:state.items.some(x=>x.key===item.key)?state.items.map(x=>x.key===item.key?{...x,quantity:x.quantity+item.quantity}:x):[...state.items,item]})),remove:key=>set(state=>({items:state.items.filter(x=>x.key!==key)})),quantity:(key,q)=>set(state=>({items:state.items.map(x=>x.key===key?{...x,quantity:Number.isSafeInteger(q)&&q>0?q:x.quantity}:x)})),clear:()=>set({items:[],notes:''}),toggle:id=>set(state=>({favorites:state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id]})),setNotes:notes=>set({notes})}),{name:'chic-shop-v1',skipHydration:true}));
