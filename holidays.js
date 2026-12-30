'use strict';
// All dates are evaluated in Asia/Shanghai, including Japanese celebrations.
// Lunar months are calculated with the browser's Chinese calendar, rejecting leap months.
const lunarFmt=new Intl.DateTimeFormat('en-US-u-ca-chinese',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric'});
const pad2=n=>String(n).padStart(2,'0');
function lunarParts(date){const p=Object.fromEntries(lunarFmt.formatToParts(date).map(x=>[x.type,x.value]));return {month:/^\d+$/.test(p.month)?Number(p.month):0,day:Number(p.day)};}
const lunarEvents={
 '1-1':['springfestival','春节','新春快乐，和小笨狗一起迎接新一年！'],
 '1-15':['lanternfestival','元宵节','一起吃汤圆，赏花灯～'],
 '5-5':['dragonboat','端午节','粽子来啦，端午安康！'],
 '7-7':['qixi','中国七夕','愿你抬头就能看到心中的星星。'],
 '9-9':['chongyang','重阳节','登高看看秋天的风景吧。']
};
// Hong Kong Observatory published conversion tables, 2026–2030. These override
// ICU calendar discrepancies (e.g. some builds report 2027-02-07 for lunar 1/1).
const lunarDates={
 2026:['02-16','02-17','03-03','06-19','08-19','09-25','10-18'],
 2027:['02-05','02-06','02-20','06-09','08-08','09-15','10-08'],
 2028:['01-25','01-26','02-09','05-28','08-26','10-03','10-26'],
 2029:['02-12','02-13','02-27','06-16','08-16','09-22','10-16'],
 2030:['02-02','02-03','02-17','06-05','08-06','09-12','10-05']
};
const solarDates={2026:[5,22,3],2027:[5,22,3],2028:[4,21,3],2029:[4,21,2],2030:[5,22,3]};
function extraHoliday(now,cn,h){
 const mo=cn.getUTCMonth()+1,d=cn.getUTCDate(),y=cn.getUTCFullYear(),key=pad2(mo)+'-'+pad2(d),lp=lunarParts(now),next=lunarParts(new Date(+now+86400000));
 // The day before lunar new year may be lunar December 29 or 30.
 const dates=lunarDates[y],idx=dates?dates.indexOf(key):-1;
 if(dates?idx===0:next.month===1&&next.day===1)return ['chuxi','除夕','年夜饭准备好啦，一起守岁！'];
 if(dates?idx===5:lp.month===8&&lp.day===15)return h<15?['midautumn','中秋节','月饼分你一半，团团圆圆～']:['tsukimi','十五夜 · お月見','今晚一起看看月亮和兔子吧。'];
 const mapped=dates?([null,'1-1','1-15','5-5','7-7',null,'9-9'][idx]):lp.month+'-'+lp.day;
 if(lunarEvents[mapped])return lunarEvents[mapped];
 // Solar terms use HKO published 2026–2030 dates; Setsubun 2026–27 verified, later dates estimates. No false fixed solar date beyond this range.
 const sd=solarDates[y];if(sd&&mo===4&&d===sd[0])return ['qingming','清明','春风轻轻吹，出去踏青吧。'];
 if(sd&&mo===12&&d===sd[1])return ['dongzhi','冬至','冬至啦，热腾腾的饺子来啦！'];
 if(sd&&mo===2&&d===sd[2])return ['setsubun','節分','鬼は外、福は内！'];
 if(mo===1&&d>=8&&d<=14&&cn.getUTCDay()===1)return ['comingofage','成人の日','新的旅程，愿一切顺利！'];
 if(key==='03-14')return ['whiteday','白色情人节','回赠你一盒甜甜的小心意。'];
 if(mo===8&&d>=13&&d<=16)return ['obon','お盆','夏日提灯，温柔地想念。'];
 if(key==='10-01')return ['nationalday','国庆节','祝你假期愉快！'];
 if(key==='11-15')return ['shichigosan','七五三','愿每一岁都平安快乐。'];
 return null;
}
function seasonalHoliday(cn){
 const mo=cn.getUTCMonth()+1,d=cn.getUTCDate();
 if((mo===3&&d>=25)||(mo===4&&d<=7))return ['hanami','春日花見','樱花开了，去野餐吧！'];
 if(mo===11&&d>=20&&d<=30)return ['momiji','秋日紅葉','捡到一片漂亮的枫叶！'];
 return null;
}
