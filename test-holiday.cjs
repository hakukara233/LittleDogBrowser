const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path'),dir=__dirname;
const holidaySource=fs.readFileSync(path.join(dir,'holidays.js'),'utf8');
const srcs={
 desktop:fs.readFileSync(path.join(dir,'clock.js'),'utf8'),
 mobile:fs.readFileSync(path.join(dir,'index.html'),'utf8'),
 offline:fs.readFileSync(path.join(dir,'LittleDogBrowser-Via.html'),'utf8')
};
const cases=[
 ['2026-12-31T23:59:59+08:00','newyearseve','newyearseve'],
 ['2027-01-01T00:00:00+08:00','newyear','newyear'],
 ['2027-01-01T06:59:00+08:00','newyear','newyear'],
 ['2027-01-01T08:59:59+08:00','newyear','newyear'],
 ['2027-01-01T09:00:00+08:00','newyear','newyear'],
 ['2027-01-01T20:59:59+08:00','newyear','newyear'],
 ['2027-01-01T21:00:00+08:00','newyear','newyear'],
 ['2027-01-01T23:59:59+08:00','newyear','newyear'],
 ['2027-01-02T00:00:00+08:00',null,'sleep'],
 ['2027-01-02T07:00:00+08:00',null,'brushing'],
 ['2027-01-02T14:30:00+08:00',null,'working'],
 ['2027-01-02T19:48:00+08:00',null,'teaTime'],
 ['2027-01-02T22:00:00+08:00',null,'evening'],
 ['2027-02-06T00:00:00+08:00','springfestival','springfestival'],
 ['2027-02-06T23:59:59+08:00','springfestival','springfestival'],
 ['2027-03-26T00:00:00+08:00','hanami','hanami'],
 ['2027-03-26T23:59:59+08:00','hanami','hanami'],
 ['2027-09-15T00:00:00+08:00','midautumn','midautumn'],
 ['2027-09-15T15:00:00+08:00','tsukimi','tsukimi'],
 ['2027-12-25T00:00:00+08:00','christmas','christmas'],
 ['2027-12-25T23:59:59+08:00','christmas','christmas'],
 ['2027-12-26T00:00:00+08:00',null,'sleep'],
];
for(const [name,source] of Object.entries(srcs)){
 const begin=source.lastIndexOf("'use strict';const $=id=>document.getElementById(id);",source.indexOf('const [dailyMode,greet]')); assert(begin>=0,name);
 const end=source.indexOf('tick();setInterval(tick,1000);',begin);assert(end>begin);
 let clock=source.slice(begin,end);let current=0,theme,fx;
 class FakeDate extends Date{constructor(...args){super(...(args.length?args:[current]))}static now(){return current}}
 const elements={};const get=id=>elements[id]??=( {classList:{remove(){}},setAttribute(){},removeAttribute(){}} );
 const EmaAssets=new Proxy({}, {get:(_x,k)=>'fake:'+k});
 const context=vm.createContext({Date:FakeDate,Intl,URLSearchParams,location:{search:''},document:{getElementById:get},EmaAssets,clearTimeout(){},setFestivalTheme:k=>theme=k,setFestivalEffects:k=>fx=k,console});
 vm.runInContext(holidaySource+'\n'+clock,context);
 for(const [when,expectTheme,expectMode] of cases){
  current=Date.parse(when);vm.runInContext('tick()',context);
  assert.equal(theme,expectTheme,name+' '+when+' theme');assert.equal(fx,expectTheme,name+' '+when+' effects');assert.equal(vm.runInContext('currentArt',context),expectMode,name+' '+when+' artwork');
 }
 console.log(name+': '+cases.length+' UTC+8 boundary cases PASS');
}
