export function quote([g,k,h,n,w,e,m,r,t,l,b,f,p]){
 if(arguments[0].length!==13||!arguments[0].every(x=>Number.isFinite(x)&&x>=0&&x<=1e7)||!Number.isInteger(n)||!n||r>=100||p+f>=100) throw RangeError()
 const runs=n/(1-r/100), costs=[g*k/1000*runs,h*w/1000*e*runs,h*m*runs,t*l/60,b]
 const cost=costs.reduce((a,b)=>a+b),total=Math.ceil(cost*10000/(100-p-f)-1e-7)/100
 if(!cost||total>1e12)throw RangeError()
 return {costs,cost,total,unit:total/n,fee:total*f/100,gain:total*(1-f/100)-cost}
}
