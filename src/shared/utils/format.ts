export const attendanceKey=(jobId:string,date:string,workerId:string)=>`${jobId}|${date}|${workerId}`
const localNow=new Date()
export const today=new Date(localNow.getTime()-localNow.getTimezoneOffset()*60000).toISOString().slice(0,10)
export const money=(amount:number)=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0}).format(amount)
export const dateLabel=(value:string)=>value?new Intl.DateTimeFormat('tr-TR',{day:'numeric',month:'long',year:'numeric'}).format(new Date(`${value}T12:00:00`)):'Tarih bekleniyor'
